"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import type { GradeNumber } from "@/lib/content/types";
import type { ActionState } from "@/lib/auth/types";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { getBookBySlug } from "@/lib/content/repository";
import { addLocalBook, deleteLocalBook } from "@/lib/library/store";
import {
  clearOwnerSession,
  isOwner,
  isOwnerConfigured,
  setOwnerSession,
  verifyOwnerPassword,
} from "@/lib/owner/auth";

function readLocale(value: FormDataEntryValue | null): Locale {
  const raw = String(value ?? "");
  return isLocale(raw) ? raw : "uz";
}

const MAX_PDF_BYTES = 20 * 1024 * 1024;

export async function ownerLoginAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  if (!isOwnerConfigured()) {
    return { status: "error", message: dict.owner.notConfigured };
  }

  const password = String(formData.get("password") ?? "");
  if (!password || !verifyOwnerPassword(password)) {
    return { status: "error", message: dict.owner.wrongPassword };
  }

  await setOwnerSession();
  revalidatePath(`/${locale}/owner`);
  redirect(`/${locale}/owner`);
}

export async function ownerLogoutAction(formData: FormData): Promise<void> {
  const locale = readLocale(formData.get("locale"));
  await clearOwnerSession();
  revalidatePath(`/${locale}/owner`);
  redirect(`/${locale}/owner`);
}

const bookSchema = z.object({
  grade: z.coerce.number().int().min(5).max(11),
  titleUz: z.string().trim().min(2).max(200),
  titleRu: z.string().trim().max(200),
  titleEn: z.string().trim().max(200),
  descriptionUz: z.string().trim().min(10).max(2000),
  descriptionRu: z.string().trim().max(2000),
  descriptionEn: z.string().trim().max(2000),
  author: z.string().trim().max(200),
});

export async function addBookAction(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const locale = readLocale(formData.get("locale"));
  const dict = getDictionary(locale);

  if (!(await isOwner())) {
    return { status: "error", message: dict.owner.sessionExpired };
  }
  if (isSupabaseConfigured()) {
    return { status: "error", message: dict.owner.localOnly };
  }

  const parsed = bookSchema.safeParse({
    grade: formData.get("grade"),
    titleUz: formData.get("titleUz"),
    titleRu: formData.get("titleRu"),
    titleEn: formData.get("titleEn"),
    descriptionUz: formData.get("descriptionUz"),
    descriptionRu: formData.get("descriptionRu"),
    descriptionEn: formData.get("descriptionEn"),
    author: formData.get("author"),
  });
  if (!parsed.success) {
    return { status: "error", message: dict.owner.errors.required };
  }

  const file = formData.get("pdf");
  if (!(file instanceof File) || file.size === 0) {
    return { status: "error", message: dict.owner.errors.pdfRequired };
  }
  if (file.size > MAX_PDF_BYTES) {
    return { status: "error", message: dict.owner.errors.pdfTooLarge };
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const header = String.fromCharCode(...bytes.slice(0, 5));
  if (header !== "%PDF-") {
    return { status: "error", message: dict.owner.errors.pdfInvalid };
  }

  const languages = Array.from(new Set(formData.getAll("languages").map(String))).filter(isLocale);

  try {
    const result = await addLocalBook(
      {
        grade: parsed.data.grade as GradeNumber,
        titleUz: parsed.data.titleUz,
        titleRu: parsed.data.titleRu,
        titleEn: parsed.data.titleEn,
        descriptionUz: parsed.data.descriptionUz,
        descriptionRu: parsed.data.descriptionRu,
        descriptionEn: parsed.data.descriptionEn,
        author: parsed.data.author,
        languages: languages.length ? languages : ["uz"],
        pdf: bytes,
      },
      async (slug) => Boolean(await getBookBySlug(slug)),
    );

    if (!result.ok) {
      return { status: "error", message: dict.owner.errors.unknown };
    }
  } catch {
    return { status: "error", message: dict.owner.errors.unknown };
  }

  revalidatePath(`/${locale}`, "layout");
  revalidatePath(`/${locale}/owner`);
  return { status: "success", message: dict.owner.added };
}

export async function deleteBookAction(formData: FormData): Promise<void> {
  const locale = readLocale(formData.get("locale"));
  if (!(await isOwner())) redirect(`/${locale}/owner`);

  const slug = String(formData.get("slug") ?? "");
  if (!slug) redirect(`/${locale}/owner`);

  await deleteLocalBook(slug);
  revalidatePath(`/${locale}`, "layout");
  revalidatePath(`/${locale}/owner`);
  redirect(`/${locale}/owner?deleted=1`);
}
