import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, Filter, Info, RotateCcw, Search } from "lucide-react";
import { BookCard } from "@/components/content/book-card";
import { EmptyState } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { Select, fieldStyles } from "@/components/ui/form";
import { getDictionary } from "@/i18n/get-dictionary";
import { languageLabel } from "@/i18n/language-label";
import { isLocale } from "@/i18n/config";
import { getBooks } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import { bookCategories, grades } from "@/data/grades";
import { locales } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.library.title, description: dict.library.subtitle };
}

function single(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

export default async function LibraryPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<SearchParams>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const query = await searchParams;
  const dict = getDictionary(locale);

  const allBooks = await getBooks();
  const q = single(query.q).trim().toLowerCase();
  const grade = single(query.grade);
  const category = single(query.category);
  const language = single(query.language);
  const status = single(query.status);
  const sort = single(query.sort) || "newest";

  let filtered = allBooks.filter((book) => {
    if (grade && book.grade !== Number(grade)) return false;
    if (category && book.categoryId !== category) return false;
    if (language && !book.languages.includes(language as Locale)) return false;
    if (status && book.status !== status) return false;
    if (q) {
      const haystack = [
        pick(book.title, locale),
        pick(book.description, locale),
        book.title.uz,
        book.title.ru,
        book.title.en,
        book.author ?? "",
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  filtered = [...filtered].sort((a, b) => {
    if (sort === "grade") return a.grade - b.grade;
    if (sort === "title") return pick(a.title, locale).localeCompare(pick(b.title, locale), locale);
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const hasFilters = Boolean(q || grade || category || language || status);
  const activeGrade = grade ? grades.find((item) => item.grade === Number(grade)) : undefined;

  return (
    <>
      <PageHero eyebrow={dict.nav.library} title={dict.library.title} text={dict.library.subtitle}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-soft px-3.5 py-1.5 text-[12px] font-semibold text-brand">
            <BookOpen className="h-3.5 w-3.5" />
            {allBooks.length} {dict.library.totalBooks}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12px] font-medium text-muted">
            <Info className="h-3.5 w-3.5" />
            {dict.library.plannedNote}
          </span>
        </div>
      </PageHero>

      <section className="container-page py-10">
        <form method="get" action={`/${locale}/library`} className="surface-card p-4 sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <label className="relative flex-1">
              <span className="sr-only">{dict.common.search}</span>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder={dict.library.searchPlaceholder}
                className={cn(fieldStyles, "pl-11")}
              />
            </label>
            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 text-[12px] font-semibold text-muted">
                <Filter className="h-3.5 w-3.5" />
                {dict.library.sort}
              </label>
              <Select name="sort" defaultValue={sort} className="h-[46px] w-auto min-w-[170px] py-0">
                <option value="newest">{dict.library.sortNewest}</option>
                <option value="grade">{dict.library.sortGrade}</option>
                <option value="title">{dict.library.sortTitle}</option>
              </Select>
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label htmlFor="grade-filter" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                {dict.library.grade}
              </label>
              <Select id="grade-filter" name="grade" defaultValue={grade} className="h-11 py-0">
                <option value="">{dict.library.allGrades}</option>
                {grades.map((item) => (
                  <option key={item.grade} value={item.grade}>
                    {pick(item.name, locale)}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="category-filter" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                {dict.library.category}
              </label>
              <Select id="category-filter" name="category" defaultValue={category} className="h-11 py-0">
                <option value="">{dict.common.all}</option>
                {grades.map((gradeItem) => (
                  <optgroup key={gradeItem.grade} label={pick(gradeItem.name, locale)}>
                    {bookCategories
                      .filter((item) => item.grade === gradeItem.grade)
                      .map((item) => (
                        <option key={item.id} value={item.id}>
                          {pick(item.name, locale)}
                        </option>
                      ))}
                  </optgroup>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="language-filter" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                {dict.library.availability}
              </label>
              <Select id="language-filter" name="language" defaultValue={language} className="h-11 py-0">
                <option value="">{dict.library.allLanguages}</option>
                {locales.map((option) => (
                  <option key={option} value={option}>
                    {languageLabel(dict, option)}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <label htmlFor="status-filter" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
                {dict.library.status}
              </label>
              <Select id="status-filter" name="status" defaultValue={status} className="h-11 py-0">
                <option value="">{dict.common.all}</option>
                <option value="verified">{dict.status.verified}</option>
                <option value="awaiting_metadata">{dict.status.awaiting_metadata}</option>
                <option value="awaiting_pdf">{dict.status.awaiting_pdf}</option>
                <option value="translation_incomplete">{dict.status.translation_incomplete}</option>
              </Select>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3.5">
            <p className="text-[12px] text-muted">
              {dict.library.showing} <span className="font-semibold text-ink">{filtered.length}</span> / {allBooks.length}{" "}
              {dict.library.entries}
              {activeGrade ? <span className="text-brand"> · {pick(activeGrade.name, locale)}</span> : null}
            </p>
            <div className="flex items-center gap-2">
              {hasFilters ? (
                <Link
                  href={`/${locale}/library`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold text-muted transition hover:text-ink"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  {dict.library.clearFilters}
                </Link>
              ) : null}
              <Button type="submit" size="sm">
                <Filter className="h-3.5 w-3.5" />
                {dict.common.search}
              </Button>
            </div>
          </div>
        </form>

        <div className="mt-8">
          {filtered.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((book) => (
                <BookCard key={book.slug} book={book} locale={locale} dict={dict} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookOpen className="h-5 w-5" />}
              title={dict.library.noResults}
              text={dict.library.noResultsHint}
              action={
                <Link href={`/${locale}/library`} className="text-[12.5px] font-semibold text-brand">
                  {dict.library.clearFilters}
                </Link>
              }
            />
          )}
        </div>
      </section>
    </>
  );
}
