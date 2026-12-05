import "server-only";

import { cache } from "react";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { createServiceSupabaseClient } from "@/lib/supabase/service";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import type { Book, DictionaryEntry, Lesson, Quiz, QuizQuestion } from "@/lib/content/types";
import { books as localBooks } from "@/data/books";
import { lessons as localLessons } from "@/data/lessons";
import { quizzes as localQuizzes } from "@/data/quizzes";
import { dictionary as localDictionary } from "@/data/dictionary";
import { getLocalBooks } from "@/lib/library/store";

type Row = Record<string, unknown>;

function localized(row: Row, base: string): { uz: string; ru: string; en: string } {
  return {
    uz: String(row[`${base}_uz`] ?? ""),
    ru: String(row[`${base}_ru`] ?? ""),
    en: String(row[`${base}_en`] ?? ""),
  };
}

function mapBook(row: Row): Book {
  return {
    id: String(row.id),
    slug: String(row.slug),
    grade: Number(row.grade) as Book["grade"],
    categoryId: String(row.category_id),
    title: localized(row, "title"),
    description: localized(row, "description"),
    author: (row.author as string | null) ?? null,
    publisher: (row.publisher as string | null) ?? null,
    publicationYear: row.publication_year ? Number(row.publication_year) : null,
    isbn: (row.isbn as string | null) ?? null,
    languages: (row.languages as Book["languages"] | null) ?? ["uz"],
    pdfPath: (row.pdf_path as string | null) ?? null,
    status: (row.status as Book["status"]) ?? "awaiting_metadata",
    featured: Boolean(row.featured),
    palette: String(row.palette ?? "emerald"),
    createdAt: String(row.created_at ?? new Date().toISOString()),
  };
}

type StoredLessonContent = {
  sections?: Lesson["sections"];
  keyTerms?: Lesson["keyTerms"];
  facts?: string[];
};

function mapLesson(row: Row): Lesson {
  const content = {
    uz: (row.content_uz as StoredLessonContent | null) ?? {},
    ru: (row.content_ru as StoredLessonContent | null) ?? {},
    en: (row.content_en as StoredLessonContent | null) ?? {},
  };

  return {
    slug: String(row.slug),
    grade: Number(row.grade) as Lesson["grade"],
    order: Number(row.order_index ?? 0),
    title: localized(row, "title"),
    summary: localized(row, "summary"),
    sections: content.uz.sections ?? [],
    keyTerms: content.uz.keyTerms ?? [],
    facts: {
      uz: content.uz.facts ?? [],
      ru: content.ru.facts ?? [],
      en: content.en.facts ?? [],
    },
    durationMinutes: Number(row.duration_minutes ?? 8),
    quiz: [],
  };
}

function mapQuestion(row: Row): QuizQuestion {
  return {
    id: String(row.position),
    prompt: localized(row, "prompt"),
    options: {
      uz: (row.options_uz as string[]) ?? [],
      ru: (row.options_ru as string[]) ?? [],
      en: (row.options_en as string[]) ?? [],
    },
    correctIndex: Number(row.correct_index ?? 0),
    explanation: localized(row, "explanation"),
  };
}

async function loadFromDatabase() {
  if (!isSupabaseConfigured()) return null;

  const supabase = await createServerSupabaseClient();
  const service = createServiceSupabaseClient();
  // Quiz rows carry answer keys, so they are readable only with the service role.
  if (!supabase || !service) return null;

  const [bookRes, lessonRes, quizRes, dictionaryRes, questionRes] = await Promise.all([
    supabase.from("books").select("*").eq("published", true).order("created_at", { ascending: true }),
    supabase.from("lessons").select("*").eq("published", true).order("grade").order("order_index"),
    supabase.from("quizzes").select("*").eq("published", true),
    supabase.from("biology_dictionary").select("*").eq("published", true).order("letter"),
    service.from("quiz_questions").select("*").order("position"),
  ]);

  if (bookRes.error || lessonRes.error || quizRes.error || dictionaryRes.error || questionRes.error) {
    return null;
  }

  const bookRows = (bookRes.data ?? []) as Row[];
  const lessonRows = (lessonRes.data ?? []) as Row[];
  const quizRows = (quizRes.data ?? []) as Row[];
  const questionRows = (questionRes.data ?? []) as Row[];
  const dictionaryRows = (dictionaryRes.data ?? []) as Row[];

  if (!bookRows.length || !lessonRows.length || !quizRows.length || !dictionaryRows.length) {
    return null;
  }

  const questionsByQuiz = new Map<string, QuizQuestion[]>();
  for (const row of questionRows) {
    const slug = String(row.quiz_slug);
    const list = questionsByQuiz.get(slug) ?? [];
    list.push(mapQuestion(row));
    questionsByQuiz.set(slug, list);
  }

  const quizzes: Quiz[] = quizRows
    .map((row) => ({
      slug: String(row.slug),
      title: localized(row, "title"),
      description: localized(row, "description"),
      grade: row.grade ? (Number(row.grade) as Quiz["grade"]) : null,
      lessonSlug: (row.lesson_slug as string | null) ?? null,
      durationMinutes: row.duration_minutes ? Number(row.duration_minutes) : null,
      passPercent: Number(row.pass_percent ?? 60),
      questions: questionsByQuiz.get(String(row.slug)) ?? [],
    }))
    .filter((quiz) => quiz.questions.length > 0);

  return {
    books: bookRows.map(mapBook),
    lessons: lessonRows.map(mapLesson),
    quizzes,
    dictionary: dictionaryRows.map((row) => ({
      id: String(row.id),
      term: localized(row, "term"),
      definition: localized(row, "definition"),
      topic: localized(row, "topic"),
      letter: String(row.letter ?? "").slice(0, 1).toUpperCase(),
    })) satisfies DictionaryEntry[],
  };
}

const loadContent = cache(async () => {
  try {
    const fromDb = await loadFromDatabase();
    if (fromDb) return fromDb;
  } catch {
    // Preview mode: fall back to bundled content.
  }
  const bundle = {
    books: localBooks,
    lessons: localLessons,
    quizzes: localQuizzes,
    dictionary: localDictionary,
  };
  if (!isSupabaseConfigured()) {
    const added = await getLocalBooks().catch(() => []);
    if (added.length) {
      return { ...bundle, books: [...added, ...bundle.books] };
    }
  }
  return bundle;
});

export const getBooks = cache(async (): Promise<Book[]> => (await loadContent()).books);

export const getBookBySlug = cache(async (slug: string): Promise<Book | undefined> =>
  (await getBooks()).find((book) => book.slug === slug),
);

export const getLessons = cache(async (): Promise<Lesson[]> => (await loadContent()).lessons);

export const getLessonBySlug = cache(async (slug: string): Promise<Lesson | undefined> =>
  (await getLessons()).find((lesson) => lesson.slug === slug),
);

export const getQuizzes = cache(async (): Promise<Quiz[]> => (await loadContent()).quizzes);

export const getQuizBySlug = cache(async (slug: string): Promise<Quiz | undefined> =>
  (await getQuizzes()).find((quiz) => quiz.slug === slug),
);

export const getDictionary = cache(async (): Promise<DictionaryEntry[]> => (await loadContent()).dictionary);

export const getGradeTests = cache(async (grade?: number): Promise<Quiz[]> => {
  const all = await getQuizzes();
  return all.filter((quiz) => quiz.lessonSlug === null && (!grade || quiz.grade === grade));
});

export const getPracticeQuizzes = cache(async (grade?: number): Promise<Quiz[]> => {
  const all = await getQuizzes();
  return all.filter((quiz) => quiz.lessonSlug !== null && (!grade || quiz.grade === grade));
});

export const getBooksForGrade = cache(async (grade: number): Promise<Book[]> =>
  (await getBooks()).filter((book) => book.grade === grade),
);

export const getLessonsForGrade = cache(async (grade: number): Promise<Lesson[]> =>
  (await getLessons())
    .filter((lesson) => lesson.grade === grade)
    .sort((a, b) => a.order - b.order),
);
