import "server-only";

import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getSession } from "@/lib/auth/session";
import { getLocalStudentData } from "@/lib/auth/local/store";
import { getBooks, getLessons, getQuizzes } from "@/lib/content/repository";
import type {
  DashboardData,
  DashboardNotification,
  DashboardReadingItem,
} from "@/lib/student/types";

const getLocalData = cache(async () => {
  const session = await getSession();
  if (!session.user) return null;
  return getLocalStudentData(session.user.id);
});

export const getBookmarkSlugs = cache(async (): Promise<string[]> => {
  if (!isSupabaseConfigured()) {
    const data = await getLocalData();
    return data ? data.bookmarks.map((row) => row.slug) : [];
  }

  const session = await getSession();
  if (!session.user) return [];
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("bookmarks")
    .select("book_slug")
    .eq("user_id", session.user.id);

  return (data ?? []).map((row) => row.book_slug as string);
});

export const getBookmarkList = cache(async (): Promise<{ slug: string; createdAt: string }[]> => {
  if (!isSupabaseConfigured()) {
    const data = await getLocalData();
    if (!data) return [];
    return [...data.bookmarks]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((row) => ({ slug: row.slug, createdAt: row.createdAt }));
  }

  const session = await getSession();
  if (!session.user) return [];
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("bookmarks")
    .select("book_slug, created_at")
    .eq("user_id", session.user.id)
    .order("created_at", { ascending: false });

  return (data ?? []).map((row) => ({ slug: row.book_slug as string, createdAt: String(row.created_at) }));
});

export const getBookUserState = cache(
  async (bookSlug: string): Promise<{ bookmarked: boolean; progress: number }> => {
    if (!isSupabaseConfigured()) {
      const data = await getLocalData();
      if (!data) return { bookmarked: false, progress: 0 };
      return {
        bookmarked: data.bookmarks.some((row) => row.slug === bookSlug),
        progress: data.reading[bookSlug]?.percent ?? 0,
      };
    }

    const session = await getSession();
    if (!session.user) return { bookmarked: false, progress: 0 };
    const supabase = await createServerSupabaseClient();
    if (!supabase) return { bookmarked: false, progress: 0 };

    const [bookmarkRes, progressRes] = await Promise.all([
      supabase
        .from("bookmarks")
        .select("book_slug")
        .eq("user_id", session.user.id)
        .eq("book_slug", bookSlug)
        .maybeSingle(),
      supabase
        .from("reading_progress")
        .select("progress_percent")
        .eq("user_id", session.user.id)
        .eq("book_slug", bookSlug)
        .maybeSingle(),
    ]);

    return {
      bookmarked: Boolean(bookmarkRes.data),
      progress: Number(progressRes.data?.progress_percent ?? 0),
    };
  },
);

export const getLessonUserState = cache(
  async (lessonSlug: string): Promise<{ completed: boolean }> => {
    if (!isSupabaseConfigured()) {
      const data = await getLocalData();
      return { completed: data?.lessons[lessonSlug]?.status === "completed" };
    }

    const session = await getSession();
    if (!session.user) return { completed: false };
    const supabase = await createServerSupabaseClient();
    if (!supabase) return { completed: false };

    const { data } = await supabase
      .from("lesson_progress")
      .select("status")
      .eq("user_id", session.user.id)
      .eq("lesson_slug", lessonSlug)
      .maybeSingle();

    return { completed: data?.status === "completed" };
  },
);

export const getQuizHistory = cache(async (quizSlug: string) => {
  if (!isSupabaseConfigured()) {
    const data = await getLocalData();
    if (!data) return [];
    return data.attempts
      .filter((row) => row.quizSlug === quizSlug)
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 5)
      .map((row) => ({
        id: row.id,
        score: row.score,
        total: row.total,
        createdAt: row.createdAt,
      }));
  }

  const session = await getSession();
  if (!session.user) return [];
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];

  const { data } = await supabase
    .from("quiz_attempts")
    .select("id, score, total, created_at")
    .eq("user_id", session.user.id)
    .eq("quiz_slug", quizSlug)
    .order("created_at", { ascending: false })
    .limit(5);

  return (data ?? []).map((row) => ({
    id: row.id as string,
    score: Number(row.score),
    total: Number(row.total),
    createdAt: String(row.created_at),
  }));
});

export const getDashboardData = cache(async (): Promise<DashboardData | null> => {
  const session = await getSession();
  if (!session.user) return null;

  const [books, lessons, quizzes] = await Promise.all([getBooks(), getLessons(), getQuizzes()]);
  const bookMap = new Map(books.map((book) => [book.slug, book]));
  const lessonMap = new Map(lessons.map((lesson) => [lesson.slug, lesson]));
  const quizMap = new Map(quizzes.map((quiz) => [quiz.slug, quiz]));

  let bookmarkEntries: { slug: string; createdAt: string }[];
  let completedLessons: number;
  let lessonRows: { slug: string; status: "in_progress" | "completed"; updatedAt: string }[];
  let readingEntries: { slug: string; percent: number; updatedAt: string }[];
  let attemptEntries: { id: string; quizSlug: string; score: number; total: number; createdAt: string }[];
  let notifications: DashboardNotification[];

  if (!isSupabaseConfigured()) {
    const local = await getLocalData();
    if (!local) return null;

    bookmarkEntries = [...local.bookmarks].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    lessonRows = Object.entries(local.lessons)
      .map(([slug, row]) => ({ slug, status: row.status, updatedAt: row.updatedAt }))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    completedLessons = lessonRows.filter((row) => row.status === "completed").length;
    readingEntries = Object.entries(local.reading)
      .map(([slug, row]) => ({ slug, percent: row.percent, updatedAt: row.updatedAt }))
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    attemptEntries = [...local.attempts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    notifications = [...local.notifications]
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 6)
      .map((row) => ({
        id: row.id,
        title: row.title,
        body: row.body,
        link: row.link,
        read: Boolean(row.readAt),
        createdAt: row.createdAt,
      }));
  } else {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return null;

    const [bookmarkRes, lessonProgressRes, readingRes, attemptsRes, notificationRes] = await Promise.all([
      supabase
        .from("bookmarks")
        .select("book_slug, created_at")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("lesson_progress")
        .select("lesson_slug, status, updated_at")
        .eq("user_id", session.user.id)
        .order("updated_at", { ascending: false }),
      supabase
        .from("reading_progress")
        .select("book_slug, progress_percent, updated_at")
        .eq("user_id", session.user.id)
        .order("updated_at", { ascending: false }),
      supabase
        .from("quiz_attempts")
        .select("id, quiz_slug, score, total, created_at")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false }),
      supabase
        .from("notifications")
        .select("id, title_uz, title_ru, title_en, body_uz, body_ru, body_en, link, read_at, created_at")
        .eq("user_id", session.user.id)
        .order("created_at", { ascending: false })
        .limit(6),
    ]);

    bookmarkEntries = (bookmarkRes.data ?? []).map((row) => ({
      slug: String(row.book_slug),
      createdAt: String(row.created_at),
    }));
    lessonRows = (lessonProgressRes.data ?? []).map((row) => ({
      slug: String(row.lesson_slug),
      status: row.status as "in_progress" | "completed",
      updatedAt: String(row.updated_at),
    }));
    completedLessons = lessonRows.filter((row) => row.status === "completed").length;
    readingEntries = (readingRes.data ?? []).map((row) => ({
      slug: String(row.book_slug),
      percent: Number(row.progress_percent),
      updatedAt: String(row.updated_at),
    }));
    attemptEntries = (attemptsRes.data ?? []).map((row) => ({
      id: String(row.id),
      quizSlug: String(row.quiz_slug),
      score: Number(row.score),
      total: Number(row.total),
      createdAt: String(row.created_at),
    }));
    notifications = (notificationRes.data ?? []).map((row) => ({
      id: String(row.id),
      title: { uz: String(row.title_uz), ru: String(row.title_ru), en: String(row.title_en) },
      body: { uz: String(row.body_uz), ru: String(row.body_ru), en: String(row.body_en) },
      link: (row.link as string | null) ?? null,
      read: Boolean(row.read_at),
      createdAt: String(row.created_at),
    }));
  }

  const bookmarks = bookmarkEntries
    .map((row) => {
      const book = bookMap.get(row.slug);
      if (!book) return null;
      return {
        slug: book.slug,
        title: book.title,
        grade: book.grade,
        status: book.status,
        palette: book.palette,
        createdAt: row.createdAt,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const lessonProgress = lessonRows
    .map((row) => {
      const lesson = lessonMap.get(row.slug);
      if (!lesson) return null;
      return {
        slug: lesson.slug,
        title: lesson.title,
        grade: lesson.grade,
        status: row.status,
        updatedAt: row.updatedAt,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const reading: DashboardReadingItem[] = readingEntries
    .map((row) => {
      const book = bookMap.get(row.slug);
      if (!book) return null;
      return {
        slug: book.slug,
        title: book.title,
        grade: book.grade,
        percent: row.percent,
        updatedAt: row.updatedAt,
      };
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const attempts = attemptEntries.slice(0, 8).map((row) => {
    const quiz = quizMap.get(row.quizSlug);
    return {
      id: row.id,
      quizSlug: row.quizSlug,
      quizTitle: quiz?.title ?? { uz: row.quizSlug, ru: row.quizSlug, en: row.quizSlug },
      score: row.score,
      total: row.total,
      createdAt: row.createdAt,
    };
  });

  const averageScore = attemptEntries.length
    ? Math.round(
        attemptEntries.reduce((sum, row) => sum + (row.score / Math.max(1, row.total)) * 100, 0) /
          attemptEntries.length,
      )
    : null;

  const gradeLessons = session.profile?.grade
    ? lessons.filter((lesson) => lesson.grade === session.profile?.grade)
    : lessons;

  return {
    completedLessons,
    totalGradeLessons: gradeLessons.length,
    quizAttempts: attemptEntries.length,
    averageScore,
    bookmarks: bookmarks.slice(0, 6),
    bookmarkCount: bookmarks.length,
    lessonProgress: lessonProgress.slice(0, 6),
    reading: reading.slice(0, 6),
    attempts,
    notifications,
    milestones: {
      firstLesson: completedLessons >= 1,
      firstQuiz: attemptEntries.length >= 1,
      fiveBookmarks: bookmarks.length >= 5,
    },
  };
});
