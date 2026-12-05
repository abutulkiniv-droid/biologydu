import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookOpen, BookA, NotebookPen, SearchX } from "lucide-react";
import { BookCard } from "@/components/content/book-card";
import { LessonCard } from "@/components/content/lesson-card";
import { SearchBox } from "@/components/search/search-box";
import { Badge } from "@/components/ui/badge";
import { EmptyState, SectionHeading } from "@/components/ui/card";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary, interpolate } from "@/i18n/get-dictionary";
import { isLocale, locales } from "@/i18n/config";
import { getBooks, getDictionary as getGlossary, getLessons } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";

type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.search.title, description: dict.search.subtitle };
}

export default async function SearchPage({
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

  const q = (typeof query.q === "string" ? query.q : "").trim();
  const needle = q.toLowerCase();
  const active = needle.length >= 2;

  const [books, lessons, glossary] = await Promise.all([getBooks(), getLessons(), getGlossary()]);

  const bookResults = active
    ? books
        .filter((book) =>
          locales.some((option) =>
            `${book.title[option]} ${book.description[option]} ${book.author ?? ""}`.toLowerCase().includes(needle),
          ),
        )
        .slice(0, 8)
    : [];
  const lessonResults = active
    ? lessons
        .filter((lesson) =>
          locales.some((option) => `${lesson.title[option]} ${lesson.summary[option]}`.toLowerCase().includes(needle)),
        )
        .slice(0, 8)
    : [];
  const dictionaryResults = active
    ? glossary
        .filter((entry) =>
          locales.some(
            (option) => entry.term[option].toLowerCase().includes(needle) || entry.definition[option].toLowerCase().includes(needle),
          ),
        )
        .slice(0, 8)
    : [];

  const total = bookResults.length + lessonResults.length + dictionaryResults.length;

  return (
    <>
      <PageHero eyebrow={dict.common.search} title={dict.search.title} text={dict.search.subtitle}>
        <SearchBox
          locale={locale}
          initialQuery={q}
          labels={{
            placeholder: dict.search.placeholder,
            recent: dict.search.recent,
            clear: dict.search.clearHistory,
            search: dict.common.search,
            example: dict.search.example,
          }}
        />
      </PageHero>

      <section className="container-page py-10">
        {!active ? (
          <EmptyState
            icon={<SearchX className="h-5 w-5" />}
            title={dict.search.minChars}
            text={dict.search.noResultsHint}
          />
        ) : total === 0 ? (
          <EmptyState
            icon={<SearchX className="h-5 w-5" />}
            title={dict.search.noResults}
            text={dict.search.noResultsHint}
          />
        ) : (
          <div className="flex flex-col gap-12">
            <p className="text-[12.5px] text-muted">
              {interpolate(dict.search.resultsCount, { count: String(total) })} ·{" "}
              <span className="font-semibold text-ink">“{q}”</span>
            </p>

            {bookResults.length ? (
              <div>
                <SectionHeading
                  eyebrow={dict.search.books}
                  title={`${dict.search.books} (${bookResults.length})`}
                  action={
                    <Link href={`/${locale}/library?q=${encodeURIComponent(q)}`} className="text-[12.5px] font-semibold text-brand">
                      {dict.common.viewAll}
                    </Link>
                  }
                />
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                  {bookResults.map((book) => (
                    <BookCard key={book.slug} book={book} locale={locale} dict={dict} />
                  ))}
                </div>
              </div>
            ) : null}

            {lessonResults.length ? (
              <div>
                <SectionHeading
                  eyebrow={dict.search.lessons}
                  title={`${dict.search.lessons} (${lessonResults.length})`}
                  action={
                    <Link href={`/${locale}/lessons?q=${encodeURIComponent(q)}`} className="text-[12.5px] font-semibold text-brand">
                      {dict.common.viewAll}
                    </Link>
                  }
                />
                <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {lessonResults.map((lesson) => (
                    <LessonCard key={lesson.slug} lesson={lesson} locale={locale} dict={dict} />
                  ))}
                </div>
              </div>
            ) : null}

            {dictionaryResults.length ? (
              <div>
                <SectionHeading
                  eyebrow={dict.search.dictionary}
                  title={`${dict.search.dictionary} (${dictionaryResults.length})`}
                  action={
                    <Link href={`/${locale}/dictionary?q=${encodeURIComponent(q)}`} className="text-[12.5px] font-semibold text-brand">
                      {dict.common.viewAll}
                    </Link>
                  }
                />
                <div className="mt-5 grid gap-3 md:grid-cols-2">
                  {dictionaryResults.map((entry) => (
                    <Link
                      key={entry.id}
                      href={`/${locale}/dictionary?q=${encodeURIComponent(entry.term[locale])}`}
                      className="surface-card flex items-start gap-3 p-4 transition hover:border-brand/30"
                    >
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-soft font-display text-[13px] font-bold text-brand">
                        {entry.letter}
                      </span>
                      <div className="min-w-0">
                        <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                          {pick(entry.term, locale)}
                          <Badge tone="outline">{pick(entry.topic, locale)}</Badge>
                        </p>
                        <p className="mt-1 line-clamp-2 text-[12px] text-muted">{pick(entry.definition, locale)}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </div>
        )}

        <div className="mt-12 grid gap-3 sm:grid-cols-3">
          {[
            { href: `/${locale}/library`, icon: BookOpen, label: dict.library.title },
            { href: `/${locale}/lessons`, icon: NotebookPen, label: dict.lessons.title },
            { href: `/${locale}/dictionary`, icon: BookA, label: dict.dictionary.title },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3 text-[12.5px] font-semibold text-ink/80 transition hover:border-brand/40 hover:text-brand"
            >
              <item.icon className="h-4 w-4 text-brand" />
              {item.label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
