import type { Book, BookStatus, GradeNumber } from "@/lib/content/types";
import { bookCategories, getCategory, gradeBookPlan, gradeNumbers } from "@/data/grades";

const palettes = ["emerald", "forest", "moss", "jade", "pine", "fern"];

function statusFor(index: number): BookStatus {
  const slot = index % 10;
  if (slot < 6) return "awaiting_metadata";
  if (slot < 8) return "awaiting_pdf";
  return "translation_incomplete";
}

function languageAvailability(status: BookStatus): Book["languages"] {
  if (status === "awaiting_pdf") return ["uz", "ru", "en"];
  return ["uz"];
}

function buildBooks(): Book[] {
  const result: Book[] = [];
  let globalIndex = 0;

  for (const grade of gradeNumbers) {
    const plan = gradeBookPlan[grade] ?? 10;
    const categories = bookCategories.filter((item) => item.grade === grade);
    const perCategoryCount = new Map<string, number>();
    const startDate = new Date(Date.UTC(2026, 7, 1));

    for (let i = 0; i < plan; i += 1) {
      const categoryRecord = categories[i % categories.length];
      const category = getCategory(categoryRecord.id)!;
      const moduleNumber = (perCategoryCount.get(category.id) ?? 0) + 1;
      perCategoryCount.set(category.id, moduleNumber);

      const status = statusFor(globalIndex);
      const slug = `g${grade}-${category.id.replace(`g${grade}-`, "")}-${String(moduleNumber).padStart(2, "0")}`;
      const createdAt = new Date(startDate.getTime() + globalIndex * 86_400_000).toISOString();

      const title = {
        uz: `${grade}-sinf kimyo · ${category.name.uz} — ${moduleNumber}-modul`,
        ru: `Химия, ${grade} класс · ${category.name.ru} — модуль ${moduleNumber}`,
        en: `Grade ${grade} chemistry · ${category.name.en} — module ${moduleNumber}`,
      };

      const description = {
        uz: `${category.name.uz} yo‘nalishidagi rejadagi o‘quv moduli (${grade}-sinf). Tasdiqlangan bibliografik ma’lumotlar va PDF hujjat qo‘shilgach, yozuv to‘liq o‘qiladigan bo‘ladi.`,
        ru: `Планируемый учебный модуль по направлению «${category.name.ru}» (${grade} класс). Запись станет доступной для чтения после добавления проверенных библиографических данных и PDF.`,
        en: `A planned study module in ${category.name.en} for grade ${grade}. The entry becomes fully readable once verified bibliographic data and the PDF are added.`,
      };

      result.push({
        id: slug,
        slug,
        grade,
        categoryId: category.id,
        title,
        description,
        author: null,
        publisher: null,
        publicationYear: null,
        isbn: null,
        languages: languageAvailability(status),
        pdfPath: null,
        status,
        featured: i === 0,
        palette: palettes[globalIndex % palettes.length],
        createdAt,
      });

      globalIndex += 1;
    }
  }

  return result;
}

export const books: Book[] = buildBooks();

export function getBookBySlug(slug: string): Book | undefined {
  return books.find((book) => book.slug === slug);
}

export function getBooksForGrade(grade: number): Book[] {
  return books.filter((book) => book.grade === grade);
}

export function getFeaturedBooks(): Book[] {
  return books.filter((book) => book.featured);
}

export const libraryStats = {
  total: books.length,
  grades: new Set(books.map((book) => book.grade as GradeNumber)).size,
  byGrade: gradeBookPlan,
};
