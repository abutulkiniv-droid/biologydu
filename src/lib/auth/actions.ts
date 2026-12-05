"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { isSupabaseConfigured, siteUrl } from "@/lib/supabase/env";
import { getSession } from "@/lib/auth/session";
import { clearLocalSession, setLocalSession } from "@/lib/auth/local/session";
import { logEvent } from "@/lib/auth/local/journal";
import {
  appendContactMessage,
  createLocalUser,
  findLocalUserByEmail,
  markLocalLogin,
  updateLocalUser,
  verifyLocalCredentials,
} from "@/lib/auth/local/store";
import { locales, isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import type { Locale } from "@/i18n/types";
import type { GradeNumber } from "@/lib/content/types";
import type { ActionState } from "@/lib/auth/types";

function readLocale(value: FormDataEntryValue | null, fallback: Locale = "uz"): Locale {
  const raw = String(value ?? "");
  return isLocale(raw) ? raw : fallback;
}

function safeNext(value: FormDataEntryValue | null, locale: Locale): string {
  const raw = String(value ?? "");
  if (raw.startsWith("/") && !raw.startsWith("//") && !raw.startsWith("/api")) {
    return raw;
  }
  return `/${locale}/dashboard`;
}

function mapAuthError(message: string, locale: Locale): string {
  const errors = getDictionary(locale).auth.errors;
  const normalized = message.toLowerCase();

  if (normalized.includes("invalid login credentials")) return errors.invalidCredentials;
  if (normalized.includes("email not confirmed")) return errors.emailNotConfirmed;
  if (normalized.includes("already registered") || normalized.includes("already exists")) return errors.userExists;
  if (normalized.includes("rate limit") || normalized.includes("too many")) return errors.rateLimited;
  if (normalized.includes("password")) return errors.weakPassword;
  if (normalized.includes("email")) return errors.invalidEmail;
  return errors.generic;
}

const registerSchema = z
  .object({
    fullName: z.string().trim().min(2).max(120),
    email: z.string().trim().email().max(254),
    password: z.string().min(8).max(72),
    confirmPassword: z.string().min(8).max(72),
    grade: z.coerce.number().int().min(5).max(11),
    locale: z.enum(locales as [Locale, ...Locale[]]),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "mismatch",
  });

export async function registerAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  const parsed = registerSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
    grade: formData.get("grade"),
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      if (issue.message === "mismatch") fieldErrors.confirmPassword = dict.auth.errors.mismatch;
      else if (field === "fullName") fieldErrors.fullName = dict.auth.errors.nameRequired;
      else if (field === "grade") fieldErrors.grade = dict.auth.errors.gradeRequired;
      else if (field === "email") fieldErrors.email = dict.auth.errors.invalidEmail;
      else if (field === "password") fieldErrors.password = dict.auth.errors.weakPassword;
    }
    return { status: "error", message: dict.auth.errors.generic, fieldErrors };
  }

  if (!isSupabaseConfigured()) {
    try {
      const user = await createLocalUser({
        fullName: parsed.data.fullName,
        email: parsed.data.email,
        password: parsed.data.password,
        grade: parsed.data.grade as GradeNumber,
        preferredLocale: parsed.data.locale,
      });
      await setLocalSession(user.id);
      await logEvent({ type: "register", email: user.email, userId: user.id });
    } catch (error) {
      if (error instanceof Error && error.message === "EMAIL_TAKEN") {
        return { status: "error", message: dict.auth.errors.userExists, fieldErrors: { email: dict.auth.errors.userExists } };
      }
      return { status: "error", message: dict.auth.errors.generic };
    }
    revalidatePath(`/${locale}`, "layout");
    redirect(`/${locale}/dashboard`);
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.auth.errors.notConfigured };

  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      emailRedirectTo: `${siteUrl}/auth/callback?next=/${locale}/dashboard`,
      data: {
        full_name: parsed.data.fullName,
        grade: parsed.data.grade,
        preferred_locale: parsed.data.locale,
      },
    },
  });

  if (error) {
    return { status: "error", message: mapAuthError(error.message, locale) };
  }

  if (!data.session) {
    return { status: "success", step: "verify", email: parsed.data.email };
  }

  revalidatePath(`/${locale}`, "layout");
  redirect(`/${locale}/dashboard`);
}

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(72),
});

export async function loginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { status: "error", message: dict.auth.errors.invalidCredentials };
  }

  if (!isSupabaseConfigured()) {
    const candidate = await findLocalUserByEmail(parsed.data.email);
    if (candidate?.blocked) {
      await logEvent({ type: "login_fail", email: candidate.email, userId: candidate.id });
      return { status: "error", message: dict.auth.errors.blocked };
    }
    const user = await verifyLocalCredentials(parsed.data.email, parsed.data.password);
    if (!user) {
      await logEvent({ type: "login_fail", email: parsed.data.email.toLowerCase() });
      return { status: "error", message: dict.auth.errors.invalidCredentials };
    }
    await setLocalSession(user.id);
    await markLocalLogin(user.id);
    await logEvent({ type: "login_ok", email: user.email, userId: user.id });
    const destination = safeNext(formData.get("next"), locale);
    revalidatePath(`/${locale}`, "layout");
    redirect(destination);
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.auth.errors.notConfigured };

  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return { status: "error", message: mapAuthError(error.message, locale) };
  }

  const destination = safeNext(formData.get("next"), locale);
  revalidatePath(`/${locale}`, "layout");
  redirect(destination);
}

export async function logoutAction(formData: FormData): Promise<void> {
  const locale = readLocale(formData.get("locale"));
  const session = await getSession();
  if (session.user) {
    await logEvent({ type: "logout", email: session.user.email ?? "", userId: session.user.id });
  }
  await clearLocalSession();
  const supabase = await createServerSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
  revalidatePath(`/${locale}`, "layout");
  redirect(`/${locale}`);
}

const emailSchema = z.object({
  email: z.string().trim().email().max(254),
});

export async function forgotPasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  if (!isSupabaseConfigured()) {
    return { status: "error", message: dict.auth.errors.resetUnsupported };
  }

  const parsed = emailSchema.safeParse({ email: formData.get("email") });
  if (!parsed.success) {
    return { status: "error", message: dict.auth.errors.invalidEmail };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.auth.errors.notConfigured };

  await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${siteUrl}/auth/callback?next=/${locale}/reset-password`,
  });

  return { status: "success", message: dict.auth.resetSent };
}

const passwordSchema = z.object({
  password: z.string().min(8).max(72),
  confirmPassword: z.string().min(8).max(72),
});

export async function resetPasswordAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  if (!isSupabaseConfigured()) {
    return { status: "error", message: dict.auth.errors.resetUnsupported };
  }

  const parsed = passwordSchema.safeParse({
    password: formData.get("password"),
    confirmPassword: formData.get("confirmPassword"),
  });

  if (!parsed.success) {
    return { status: "error", message: dict.auth.errors.weakPassword };
  }
  if (parsed.data.password !== parsed.data.confirmPassword) {
    return { status: "error", message: dict.auth.errors.mismatch };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.auth.errors.notConfigured };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "error", message: dict.auth.errors.sessionExpired };
  }

  const { error } = await supabase.auth.updateUser({ password: parsed.data.password });
  if (error) {
    return { status: "error", message: mapAuthError(error.message, locale) };
  }

  return { status: "success", step: "done", message: dict.auth.passwordUpdated };
}

const profileSchema = z.object({
  fullName: z.string().trim().min(2).max(120),
  grade: z.coerce.number().int().min(5).max(11),
  locale: z.enum(locales as [Locale, ...Locale[]]),
});

export async function updateProfileAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  const parsed = profileSchema.safeParse({
    fullName: formData.get("fullName"),
    grade: formData.get("grade"),
    locale: formData.get("locale"),
  });

  if (!parsed.success) {
    return { status: "error", message: dict.profile.updateError };
  }

  if (!isSupabaseConfigured()) {
    const session = await getSession();
    if (!session.user) {
      return { status: "error", message: dict.auth.errors.sessionExpired };
    }
    const updated = await updateLocalUser(session.user.id, {
      fullName: parsed.data.fullName,
      grade: parsed.data.grade as GradeNumber,
      preferredLocale: parsed.data.locale,
    });
    if (!updated) {
      return { status: "error", message: dict.profile.updateError };
    }
    await logEvent({ type: "profile_update", email: session.user.email ?? "", userId: session.user.id });
    revalidatePath(`/${locale}`, "layout");
    return { status: "success", message: dict.profile.updateSuccess };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.auth.errors.notConfigured };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "error", message: dict.auth.errors.sessionExpired };
  }

  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      full_name: parsed.data.fullName,
      email: user.email ?? "",
      grade: parsed.data.grade,
      preferred_locale: parsed.data.locale,
    },
    { onConflict: "id" },
  );

  if (error) {
    return { status: "error", message: dict.profile.updateError };
  }

  await supabase.auth.updateUser({
    data: { full_name: parsed.data.fullName, grade: parsed.data.grade, preferred_locale: parsed.data.locale },
  });

  revalidatePath(`/${locale}`, "layout");
  return { status: "success", message: dict.profile.updateSuccess };
}

const settingsSchema = z.object({
  notifyLessons: z.boolean(),
  notifyQuizzes: z.boolean(),
  notifyNews: z.boolean(),
});

export async function updateSettingsAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  const parsed = settingsSchema.safeParse({
    notifyLessons: formData.get("notifyLessons") === "on",
    notifyQuizzes: formData.get("notifyQuizzes") === "on",
    notifyNews: formData.get("notifyNews") === "on",
  });

  if (!parsed.success) {
    return { status: "error", message: dict.auth.errors.generic };
  }

  if (!isSupabaseConfigured()) {
    const session = await getSession();
    if (!session.user) {
      return { status: "error", message: dict.auth.errors.sessionExpired };
    }
    const updated = await updateLocalUser(session.user.id, {
      notifyLessons: parsed.data.notifyLessons,
      notifyQuizzes: parsed.data.notifyQuizzes,
      notifyNews: parsed.data.notifyNews,
    });
    if (!updated) {
      return { status: "error", message: dict.auth.errors.generic };
    }
    await logEvent({ type: "settings_update", email: session.user.email ?? "", userId: session.user.id });
    revalidatePath(`/${locale}/settings`);
    return { status: "success", message: dict.settings.saved };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.auth.errors.notConfigured };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { status: "error", message: dict.auth.errors.sessionExpired };
  }

  const { error } = await supabase.from("profiles").upsert(
    {
      id: user.id,
      email: user.email ?? "",
      notify_lessons: parsed.data.notifyLessons,
      notify_quizzes: parsed.data.notifyQuizzes,
      notify_news: parsed.data.notifyNews,
    },
    { onConflict: "id" },
  );

  if (error) {
    return { status: "error", message: dict.auth.errors.generic };
  }

  revalidatePath(`/${locale}/settings`);
  return { status: "success", message: dict.settings.saved };
}

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(4000),
});

export async function contactAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  const parsed = contactSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return { status: "error", message: dict.contact.error };
  }

  if (!isSupabaseConfigured()) {
    await appendContactMessage({
      name: parsed.data.name,
      email: parsed.data.email,
      message: parsed.data.message,
      locale,
    });
    await logEvent({
      type: "contact",
      email: parsed.data.email,
      detail: parsed.data.message.slice(0, 90),
    });
    return { status: "success", message: dict.contact.success };
  }

  const supabase = await createServerSupabaseClient();
  if (!supabase) return { status: "error", message: dict.setup.contactNote };

  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    message: parsed.data.message,
    locale,
  });

  if (error) {
    return { status: "error", message: dict.contact.error };
  }

  return { status: "success", message: dict.contact.success };
}
