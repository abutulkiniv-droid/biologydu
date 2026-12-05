import "server-only";

import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

import type { Book, GradeNumber } from "@/lib/content/types";
import type { Locale } from "@/i18n/types";
import { getCategoriesForGrade } from "@/data/grades";

const dataDir = process.env.BIOLOGY_DATA_DIR?.trim() || path.join(process.cwd(), ".data");
const libraryDir = path.join(dataDir, "library");
const pdfDir = path.join(libraryDir, "pdfs");
const booksFile = path.join(libraryDir, "books.json");

const palettes = ["emerald", "forest", "moss", "jade", "pine", "fern"];

export interface LocalBookRecord {
  slug: string;
  grade: GradeNumber;
  categoryId: string;
  title: { uz: string; ru: string; en: string };
  description: { uz: string; ru: string; en: string };
  author: string | null;
  languages: Locale[];
  pdfFile: string;
  palette: string;
  createdAt: string;
}

export interface LocalBookInput {
  grade: GradeNumber;
  titleUz: string;
  titleRu: string;
  titleEn: string;
  descriptionUz: string;
  descriptionRu: string;
  descriptionEn: string;
  author: string;
  languages: Locale[];
  pdf: Uint8Array;
}

let queue: Promise<unknown> = Promise.resolve();

function serial<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

async function readRecords(): Promise<LocalBookRecord[]> {
  try {
    const parsed = JSON.parse(await readFile(booksFile, "utf8")) as unknown;
    return Array.isArray(parsed) ? (parsed as LocalBookRecord[]) : [];
  } catch {
    return [];
  }
}

async function writeRecords(records: LocalBookRecord[]): Promise<void> {
  await mkdir(libraryDir, { recursive: true });
  const tmp = `${booksFile}.${process.pid}.${randomUUID()}.tmp`;
  await writeFile(tmp, JSON.stringify(records, null, 2), "utf8");
  await rename(tmp, booksFile);
}

const translit: Record<string, string> = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z", и: "i",
  й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r", с: "s", т: "t",
  у: "u", ф: "f", х: "h", ц: "ts", ч: "ch", ш: "sh", щ: "sh", ъ: "", ы: "i", ь: "",
  э: "e", ю: "yu", я: "ya", ў: "o", қ: "q", ғ: "g", ҳ: "h",
};

export function slugify(value: string): string {
  const ascii = value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split("")
    .map((char) => translit[char] ?? char)
    .join("");
  return ascii
    .replace(/['‘’`]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}

function pickPalette(seed: number): string {
  return palettes[seed % palettes.length];
}

function toBook(record: LocalBookRecord): Book {
  return {
    id: record.slug,
    slug: record.slug,
    grade: record.grade,
    categoryId: record.categoryId,
    title: record.title,
    description: record.description,
    author: record.author,
    publisher: null,
    publicationYear: null,
    isbn: null,
    languages: record.languages,
    pdfPath: `local:${record.pdfFile}`,
    status: "verified",
    featured: false,
    palette: record.palette,
    createdAt: record.createdAt,
  };
}

export async function getLocalBooks(): Promise<Book[]> {
  const records = await readRecords();
  return [...records].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).map(toBook);
}

export async function getLocalBookBySlug(slug: string): Promise<Book | undefined> {
  const records = await readRecords();
  const record = records.find((item) => item.slug === slug);
  return record ? toBook(record) : undefined;
}

export async function addLocalBook(
  input: LocalBookInput,
  isTaken: (slug: string) => Promise<boolean> | boolean,
): Promise<{ ok: true; slug: string } | { ok: false; reason: "slugTaken" }> {
  return serial(async () => {
    const records = await readRecords();

    const base = slugify(input.titleEn || input.titleUz) || `kitob-${Date.now()}`;
    let slug = base;
    let suffix = 2;
    // Keep trying a free slug against bundled books and already added books.
    while ((await isTaken(slug)) || records.some((item) => item.slug === slug)) {
      slug = `${base}-${suffix}`;
      suffix += 1;
      if (suffix > 200) return { ok: false, reason: "slugTaken" };
    }

    const category = getCategoriesForGrade(input.grade)[0];
    const createdAt = new Date().toISOString();
    const record: LocalBookRecord = {
      slug,
      grade: input.grade,
      categoryId: category ? category.id : `g${input.grade}-general`,
      title: {
        uz: input.titleUz.trim(),
        ru: input.titleRu.trim() || input.titleUz.trim(),
        en: input.titleEn.trim() || input.titleUz.trim(),
      },
      description: {
        uz: input.descriptionUz.trim(),
        ru: input.descriptionRu.trim() || input.descriptionUz.trim(),
        en: input.descriptionEn.trim() || input.descriptionUz.trim(),
      },
      author: input.author.trim() || null,
      languages: input.languages.length ? input.languages : ["uz"],
      pdfFile: `${slug}.pdf`,
      palette: pickPalette(records.length),
      createdAt,
    };

    await mkdir(pdfDir, { recursive: true });
    await writeFile(path.join(pdfDir, record.pdfFile), input.pdf);

    try {
      await writeRecords([record, ...records]);
    } catch (error) {
      await unlink(path.join(pdfDir, record.pdfFile)).catch(() => undefined);
      throw error;
    }

    return { ok: true, slug };
  });
}

export async function deleteLocalBook(slug: string): Promise<boolean> {
  return serial(async () => {
    const records = await readRecords();
    const record = records.find((item) => item.slug === slug);
    if (!record) return false;
    await writeRecords(records.filter((item) => item.slug !== slug));
    await unlink(path.join(pdfDir, path.basename(record.pdfFile))).catch(() => undefined);
    return true;
  });
}

export async function readLocalPdf(pdfPath: string): Promise<Uint8Array | null> {
  if (!pdfPath.startsWith("local:")) return null;
  const fileName = path.basename(pdfPath.slice("local:".length));
  if (!fileName) return null;
  try {
    return new Uint8Array(await readFile(path.join(pdfDir, fileName)));
  } catch {
    return null;
  }
}
