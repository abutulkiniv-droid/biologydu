import "server-only";

import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getLocalUserId } from "@/lib/auth/local/session";
import { findLocalUserById } from "@/lib/auth/local/store";
import type { GradeNumber } from "@/lib/content/types";
import type { Locale } from "@/i18n/types";

export interface StudentProfile {
  id: string;
  fullName: string;
  email: string;
  grade: GradeNumber | null;
  preferredLocale: Locale;
  notifyLessons: boolean;
  notifyQuizzes: boolean;
  notifyNews: boolean;
  createdAt: string | null;
}

export interface SessionUser {
  id: string;
  email?: string | null;
  created_at?: string | null;
  user_metadata?: Record<string, unknown>;
}

export interface SessionContext {
  configured: boolean;
  user: SessionUser | null;
  profile: StudentProfile | null;
}

function fallbackProfile(user: User): StudentProfile {
  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const gradeValue = Number(meta.grade);
  const grade =
    Number.isInteger(gradeValue) && gradeValue >= 5 && gradeValue <= 11
      ? (gradeValue as GradeNumber)
      : null;
  const localeValue = String(meta.preferred_locale ?? "uz");
  const preferredLocale: Locale =
    localeValue === "ru" || localeValue === "en" || localeValue === "uz" ? localeValue : "uz";

  return {
    id: user.id,
    fullName: String(meta.full_name ?? ""),
    email: user.email ?? "",
    grade,
    preferredLocale,
    notifyLessons: true,
    notifyQuizzes: true,
    notifyNews: false,
    createdAt: user.created_at ?? null,
  };
}

async function getLocalSession(): Promise<SessionContext> {
  const userId = await getLocalUserId();
  if (!userId) return { configured: true, user: null, profile: null };

  const record = await findLocalUserById(userId);
  if (!record) return { configured: true, user: null, profile: null };

  return {
    configured: true,
    user: {
      id: record.id,
      email: record.email,
      created_at: record.createdAt,
      user_metadata: {
        full_name: record.fullName,
        grade: record.grade,
        preferred_locale: record.preferredLocale,
      },
    },
    profile: {
      id: record.id,
      fullName: record.fullName,
      email: record.email,
      grade: record.grade,
      preferredLocale: record.preferredLocale,
      notifyLessons: record.notifyLessons,
      notifyQuizzes: record.notifyQuizzes,
      notifyNews: record.notifyNews,
      createdAt: record.createdAt,
    },
  };
}

export const getSession = cache(async (): Promise<SessionContext> => {
  if (!isSupabaseConfigured()) {
    return getLocalSession();
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { configured: false, user: null, profile: null };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { configured: true, user: null, profile: null };

  const { data: profileRow } = await supabase
    .from("profiles")
    .select("id, full_name, email, grade, preferred_locale, notify_lessons, notify_quizzes, notify_news, created_at")
    .eq("id", user.id)
    .maybeSingle();

  if (!profileRow) {
    return { configured: true, user, profile: fallbackProfile(user) };
  }

  return {
    configured: true,
    user,
    profile: {
      id: profileRow.id,
      fullName: profileRow.full_name ?? "",
      email: profileRow.email || user.email || "",
      grade: (profileRow.grade as GradeNumber | null) ?? null,
      preferredLocale: (profileRow.preferred_locale as Locale) ?? "uz",
      notifyLessons: Boolean(profileRow.notify_lessons),
      notifyQuizzes: Boolean(profileRow.notify_quizzes),
      notifyNews: Boolean(profileRow.notify_news),
      createdAt: profileRow.created_at ?? null,
    },
  };
});
