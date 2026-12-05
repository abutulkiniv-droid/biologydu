/**
 * Seeds the public educational content from the bundled data modules.
 *
 * Requires NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
 * Run after applying supabase/migrations:  npm run seed:content
 *
 * The service role key is used only in this local/CI script — never in the web app.
 * Existing books are left untouched so verified metadata is never overwritten.
 */
import { createClient } from "@supabase/supabase-js";
import { books } from "../src/data/books";
import { bookCategories, grades } from "../src/data/grades";
import { lessons } from "../src/data/lessons";
import { quizzes } from "../src/data/quizzes";
import { dictionary } from "../src/data/dictionary";

function loadEnv() {
  for (const file of [".env.local", ".env"]) {
    try {
      (process as unknown as { loadEnvFile?: (path: string) => void }).loadEnvFile?.(file);
    } catch {
      // File missing — try the next one.
    }
  }
}

async function main() {
  loadEnv();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    console.error(
      "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY.\n" +
        "Copy .env.example to .env.local, fill in the values, then run again.",
    );
    process.exit(1);
  }

  const supabase = createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  console.log("Seeding grades…");
  const { error: gradesError } = await supabase.from("grades").upsert(
    grades.map((grade) => ({
      grade: grade.grade,
      name_uz: grade.name.uz,
      name_ru: grade.name.ru,
      name_en: grade.name.en,
      focus_uz: grade.focus.uz,
      focus_ru: grade.focus.ru,
      focus_en: grade.focus.en,
    })),
    { onConflict: "grade" },
  );
  if (gradesError) throw gradesError;

  console.log("Seeding book categories…");
  const { error: categoriesError } = await supabase.from("book_categories").upsert(
    bookCategories.map((category, index) => ({
      id: category.id,
      grade: category.grade,
      name_uz: category.name.uz,
      name_ru: category.name.ru,
      name_en: category.name.en,
      position: index,
    })),
    { onConflict: "id" },
  );
  if (categoriesError) throw categoriesError;

  console.log("Seeding books…");
  const { data: existingBooks, error: existingBooksError } = await supabase.from("books").select("slug");
  if (existingBooksError) throw existingBooksError;
  const existingSlugs = new Set((existingBooks ?? []).map((row) => row.slug as string));
  const newBooks = books.filter((book) => !existingSlugs.has(book.slug));
  if (newBooks.length) {
    const { error } = await supabase.from("books").insert(
      newBooks.map((book) => ({
        slug: book.slug,
        grade: book.grade,
        category_id: book.categoryId,
        title_uz: book.title.uz,
        title_ru: book.title.ru,
        title_en: book.title.en,
        description_uz: book.description.uz,
        description_ru: book.description.ru,
        description_en: book.description.en,
        author: book.author,
        publisher: book.publisher,
        publication_year: book.publicationYear,
        isbn: book.isbn,
        languages: book.languages,
        pdf_path: book.pdfPath,
        status: book.status,
        featured: book.featured,
        palette: book.palette,
        published: true,
        created_at: book.createdAt,
      })),
    );
    if (error) throw error;
  }
  console.log(`  ${newBooks.length} inserted, ${books.length - newBooks.length} already present.`);

  console.log("Seeding lessons…");
  const { error: lessonsError } = await supabase.from("lessons").upsert(
    lessons.map((lesson) => ({
      slug: lesson.slug,
      grade: lesson.grade,
      order_index: lesson.order,
      title_uz: lesson.title.uz,
      title_ru: lesson.title.ru,
      title_en: lesson.title.en,
      summary_uz: lesson.summary.uz,
      summary_ru: lesson.summary.ru,
      summary_en: lesson.summary.en,
      content_uz: { sections: lesson.sections, keyTerms: lesson.keyTerms, facts: lesson.facts.uz },
      content_ru: { sections: lesson.sections, keyTerms: lesson.keyTerms, facts: lesson.facts.ru },
      content_en: { sections: lesson.sections, keyTerms: lesson.keyTerms, facts: lesson.facts.en },
      duration_minutes: lesson.durationMinutes,
      published: true,
    })),
    { onConflict: "slug" },
  );
  if (lessonsError) throw lessonsError;

  console.log("Seeding quizzes…");
  const { error: quizzesError } = await supabase.from("quizzes").upsert(
    quizzes.map((quiz) => ({
      slug: quiz.slug,
      grade: quiz.grade,
      lesson_slug: quiz.lessonSlug,
      title_uz: quiz.title.uz,
      title_ru: quiz.title.ru,
      title_en: quiz.title.en,
      description_uz: quiz.description.uz,
      description_ru: quiz.description.ru,
      description_en: quiz.description.en,
      duration_minutes: quiz.durationMinutes,
      pass_percent: quiz.passPercent,
      published: true,
    })),
    { onConflict: "slug" },
  );
  if (quizzesError) throw quizzesError;

  console.log("Seeding quiz questions…");
  const quizSlugs = quizzes.map((quiz) => quiz.slug);
  const { error: clearError } = await supabase.from("quiz_questions").delete().in("quiz_slug", quizSlugs);
  if (clearError) throw clearError;

  const questionRows = quizzes.flatMap((quiz) =>
    quiz.questions.map((question, position) => ({
      quiz_slug: quiz.slug,
      position,
      prompt_uz: question.prompt.uz,
      prompt_ru: question.prompt.ru,
      prompt_en: question.prompt.en,
      options_uz: question.options.uz,
      options_ru: question.options.ru,
      options_en: question.options.en,
      correct_index: question.correctIndex,
      explanation_uz: question.explanation.uz,
      explanation_ru: question.explanation.ru,
      explanation_en: question.explanation.en,
    })),
  );
  if (questionRows.length) {
    const { error } = await supabase.from("quiz_questions").insert(questionRows);
    if (error) throw error;
  }

  console.log("Seeding dictionary…");
  const { data: existingTerms, error: existingTermsError } = await supabase
    .from("biology_dictionary")
    .select("id");
  if (existingTermsError) throw existingTermsError;
  const existingIds = new Set((existingTerms ?? []).map((row) => row.id as string));
  const newTerms = dictionary.filter((entry) => !existingIds.has(entry.id));
  if (newTerms.length) {
    const { error } = await supabase.from("biology_dictionary").insert(
      newTerms.map((entry) => ({
        id: entry.id,
        term_uz: entry.term.uz,
        term_ru: entry.term.ru,
        term_en: entry.term.en,
        definition_uz: entry.definition.uz,
        definition_ru: entry.definition.ru,
        definition_en: entry.definition.en,
        topic_uz: entry.topic.uz,
        topic_ru: entry.topic.ru,
        topic_en: entry.topic.en,
        letter: entry.letter,
        published: true,
      })),
    );
    if (error) throw error;
  }
  console.log(`  ${newTerms.length} inserted, ${dictionary.length - newTerms.length} already present.`);

  console.log(
    `\nDone. ${books.length} books, ${lessons.length} lessons, ${quizzes.length} quizzes, ` +
      `${questionRows.length} questions, ${dictionary.length} dictionary terms.`,
  );
}

main().catch((error) => {
  console.error("\nSeeding failed:", error instanceof Error ? error.message : error);
  process.exit(1);
});
