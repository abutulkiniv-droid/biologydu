"use server";

import { revalidatePath } from "next/cache";
import { randomUUID } from "node:crypto";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSession } from "@/lib/auth/session";
import { logEvent } from "@/lib/auth/local/journal";
import {
  getLocalStudentData,
  updateLocalStudentData,
} from "@/lib/auth/local/store";
import { getBookBySlug, getLessonBySlug, getQuizBySlug } from "@/lib/content/repository";
import type { QuizSubmitResult, SimpleActionResult } from "@/lib/student/types";
import { isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/types";

const slugSchema = z.string().min(1).max(160).regex(/^[a-z0-9-]+$/);

function readLocale(value: string): Locale {
  return isLocale(value) ? value : "uz";
}

export async function toggleBookmarkAction(
  bookSlug: string,
  localeInput: string,
): Promise<SimpleActionResult> {
  const locale = readLocale(localeInput);
  const parsed = slugSchema.safeParse(bookSlug);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const book = await getBookBySlug(parsed.data);
  if (!book) return { ok: false, error: "notFound" };

  const session = await getSession();
  if (!session.configured || !session.user) return { ok: false, error: "auth" };

  if (!isSupabaseConfigured()) {
    let saved = false;
    await updateLocalStudentData(session.user.id, (data) => {
      const exists = data.bookmarks.some((row) => row.slug === parsed.data);
      saved = !exists;
      return {
        ...data,
        bookmarks: exists
          ? data.bookmarks.filter((row) => row.slug !== parsed.data)
          : [{ slug: parsed.data, createdAt: new Date().toISOString() }, ...data.bookmarks],
      };
    });
    await logEvent({
      type: saved ? "bookmark_add" : "bookmark_remove",
      email: session.user.email ?? "",
      userId: session.user.id,
      detail: parsed.data,
    });
    revalidatePath(`/${locale}`, "layout");
    return { ok: true, saved };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { ok: false, error: "auth" };

  const { data: existing } = await supabase
    .from("bookmarks")
    .select("book_slug")
    .eq("user_id", session.user.id)
    .eq("book_slug", parsed.data)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("bookmarks")
      .delete()
      .eq("user_id", session.user.id)
      .eq("book_slug", parsed.data);
    if (error) return { ok: false, error: "unknown" };
    revalidatePath(`/${locale}`, "layout");
    return { ok: true, saved: false };
  }

  const { error } = await supabase.from("bookmarks").insert({
    user_id: session.user.id,
    book_slug: parsed.data,
  });
  if (error) return { ok: false, error: "unknown" };

  revalidatePath(`/${locale}`, "layout");
  return { ok: true, saved: true };
}

export async function saveReadingProgressAction(
  bookSlug: string,
  percent: number,
  localeInput: string,
): Promise<SimpleActionResult> {
  const locale = readLocale(localeInput);
  const parsedSlug = slugSchema.safeParse(bookSlug);
  const parsedPercent = z.coerce.number().int().min(0).max(100).safeParse(percent);
  if (!parsedSlug.success || !parsedPercent.success) return { ok: false, error: "invalid" };

  const book = await getBookBySlug(parsedSlug.data);
  if (!book) return { ok: false, error: "notFound" };

  const session = await getSession();
  if (!session.configured || !session.user) return { ok: false, error: "auth" };

  if (!isSupabaseConfigured()) {
    await updateLocalStudentData(session.user.id, (data) => ({
      ...data,
      reading: {
        ...data.reading,
        [parsedSlug.data]: { percent: parsedPercent.data, updatedAt: new Date().toISOString() },
      },
    }));
    revalidatePath(`/${locale}/library/${parsedSlug.data}`);
    revalidatePath(`/${locale}/dashboard`);
    return { ok: true };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { ok: false, error: "auth" };

  const { error } = await supabase.from("reading_progress").upsert(
    {
      user_id: session.user.id,
      book_slug: parsedSlug.data,
      progress_percent: parsedPercent.data,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id,book_slug" },
  );

  if (error) return { ok: false, error: "unknown" };

  revalidatePath(`/${locale}/library/${parsedSlug.data}`);
  revalidatePath(`/${locale}/dashboard`);
  return { ok: true };
}

export async function setLessonProgressAction(
  lessonSlug: string,
  completed: boolean,
  localeInput: string,
): Promise<SimpleActionResult> {
  const locale = readLocale(localeInput);
  const parsed = slugSchema.safeParse(lessonSlug);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const lesson = await getLessonBySlug(parsed.data);
  if (!lesson) return { ok: false, error: "notFound" };

  const session = await getSession();
  if (!session.configured || !session.user) return { ok: false, error: "auth" };

  if (!isSupabaseConfigured()) {
    const now = new Date().toISOString();
    await updateLocalStudentData(session.user.id, (data) => ({
      ...data,
      lessons: {
        ...data.lessons,
        [parsed.data]: { status: completed ? "completed" : "in_progress", updatedAt: now },
      },
    }));
    await logEvent({
      type: completed ? "lesson_completed" : "lesson_started",
      email: session.user.email ?? "",
      userId: session.user.id,
      detail: parsed.data,
    });
    revalidatePath(`/${locale}/lessons/${parsed.data}`);
    revalidatePath(`/${locale}/dashboard`);
    return { ok: true, saved: completed };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { ok: false, error: "auth" };

  const now = new Date().toISOString();
  const { error } = await supabase.from("lesson_progress").upsert(
    {
      user_id: session.user.id,
      lesson_slug: parsed.data,
      status: completed ? "completed" : "in_progress",
      completed_at: completed ? now : null,
      updated_at: now,
    },
    { onConflict: "user_id,lesson_slug" },
  );

  if (error) return { ok: false, error: "unknown" };

  revalidatePath(`/${locale}/lessons/${parsed.data}`);
  revalidatePath(`/${locale}/dashboard`);
  return { ok: true, saved: completed };
}

export async function submitQuizAttemptAction(
  quizSlug: string,
  answers: number[],
  localeInput: string,
): Promise<QuizSubmitResult> {
  const locale = readLocale(localeInput);
  const parsedSlug = slugSchema.safeParse(quizSlug);
  const parsedAnswers = z.array(z.number().int().min(0).max(9)).max(100).safeParse(answers);
  if (!parsedSlug.success || !parsedAnswers.success) return { ok: false, error: "invalid" };

  const quiz = await getQuizBySlug(parsedSlug.data);
  if (!quiz) return { ok: false, error: "notFound" };
  if (parsedAnswers.data.length !== quiz.questions.length) return { ok: false, error: "invalid" };

  const score = quiz.questions.reduce(
    (sum, question, index) => sum + (question.correctIndex === parsedAnswers.data[index] ? 1 : 0),
    0,
  );

  const results = quiz.questions.map((question) => ({
    id: question.id,
    correctIndex: question.correctIndex,
    explanation: question.explanation,
  }));

  let saved = false;
  if (!isSupabaseConfigured()) {
    const session = await getSession();
    if (session.user) {
      await updateLocalStudentData(session.user.id, (data) => ({
        ...data,
        attempts: [
          {
            id: randomUUID(),
            quizSlug: quiz.slug,
            score,
            total: quiz.questions.length,
            answers: parsedAnswers.data,
            createdAt: new Date().toISOString(),
          },
          ...data.attempts,
        ],
      }));
      saved = true;
      await logEvent({
        type: "quiz_attempt",
        email: session.user.email ?? "",
        userId: session.user.id,
        detail: `${quiz.slug}: ${score}/${quiz.questions.length}`,
      });
      revalidatePath(`/${locale}/tests/${quiz.slug}`);
      revalidatePath(`/${locale}/dashboard`);
    }
  } else {
    const session = await getSession();
    if (session.user) {
      const supabase = await createServerSupabaseClient();
      if (supabase) {
        const { error } = await supabase.from("quiz_attempts").insert({
          user_id: session.user.id,
          quiz_slug: quiz.slug,
          score,
          total: quiz.questions.length,
          answers: parsedAnswers.data,
        });
        saved = !error;
        if (saved) {
          revalidatePath(`/${locale}/tests/${quiz.slug}`);
          revalidatePath(`/${locale}/dashboard`);
        }
      }
    }
  }

  return { ok: true, score, total: quiz.questions.length, saved, results };
}

export async function markNotificationsReadAction(localeInput: string): Promise<SimpleActionResult> {
  const locale = readLocale(localeInput);
  const session = await getSession();
  if (!session.configured || !session.user) return { ok: false, error: "auth" };

  if (!isSupabaseConfigured()) {
    const now = new Date().toISOString();
    await updateLocalStudentData(session.user.id, (data) => ({
      ...data,
      notifications: data.notifications.map((row) =>
        row.readAt ? row : { ...row, readAt: now },
      ),
    }));
    revalidatePath(`/${locale}/dashboard`);
    return { ok: true };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { ok: false, error: "auth" };

  const { error } = await supabase
    .from("notifications")
    .update({ read_at: new Date().toISOString() })
    .eq("user_id", session.user.id)
    .is("read_at", null);

  if (error) return { ok: false, error: "unknown" };

  revalidatePath(`/${locale}/dashboard`);
  return { ok: true };
}
