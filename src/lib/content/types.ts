import type { Locale, Localized } from "@/i18n/types";

export type GradeNumber = 5 | 6 | 7 | 8 | 9 | 10 | 11;

export type BookStatus = "verified" | "awaiting_metadata" | "awaiting_pdf" | "translation_incomplete";

export interface Book {
  id: string;
  slug: string;
  grade: GradeNumber;
  categoryId: string;
  title: Localized;
  description: Localized;
  author: string | null;
  publisher: string | null;
  publicationYear: number | null;
  isbn: string | null;
  languages: Locale[];
  pdfPath: string | null;
  status: BookStatus;
  featured: boolean;
  palette: string;
  createdAt: string;
}

export interface BookCategory {
  id: string;
  grade: GradeNumber;
  name: Localized;
}

export interface GradeInfo {
  grade: GradeNumber;
  name: Localized;
  focus: Localized;
}

export interface LessonSection {
  heading: Localized;
  paragraphs: Localized<string[]>;
}

export interface KeyTerm {
  term: Localized;
  definition: Localized;
}

export interface QuizQuestion {
  id: string;
  prompt: Localized;
  options: Localized<string[]>;
  correctIndex: number;
  explanation: Localized;
}

export interface Lesson {
  slug: string;
  grade: GradeNumber;
  order: number;
  title: Localized;
  summary: Localized;
  sections: LessonSection[];
  keyTerms: KeyTerm[];
  facts: Localized<string[]>;
  durationMinutes: number;
  quiz: QuizQuestion[];
}

export interface Quiz {
  slug: string;
  title: Localized;
  description: Localized;
  grade: GradeNumber | null;
  lessonSlug: string | null;
  durationMinutes: number | null;
  passPercent: number;
  questions: QuizQuestion[];
}

export interface DictionaryEntry {
  id: string;
  term: Localized;
  definition: Localized;
  topic: Localized;
  letter: string;
}

export function pick(value: Localized, locale: Locale): string {
  return value[locale] ?? value.uz;
}

export function pickList(value: Localized<string[]>, locale: Locale): string[] {
  return value[locale] ?? value.uz;
}
