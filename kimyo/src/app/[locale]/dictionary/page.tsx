import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookA, Search } from "lucide-react";
import { EmptyState } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { languageLabel } from "@/i18n/language-label";
import { isLocale, locales } from "@/i18n/config";
import { getDictionary as getGlossary } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.dictionary.title, description: dict.dictionary.subtitle };
}

function single(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

export default async function DictionaryPage({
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

  const entries = await getGlossary();
  const q = single(query.q).trim().toLowerCase();
  const letter = single(query.letter).toUpperCase().slice(0, 1);

  const filtered = entries
    .filter((entry) => {
      if (letter && entry.letter !== letter) return false;
      if (!q) return true;
      return locales.some(
        (option) =>
          entry.term[option].toLowerCase().includes(q) || entry.definition[option].toLowerCase().includes(q),
      );
    })
    .sort((a, b) => a.letter.localeCompare(b.letter) || a.term.en.localeCompare(b.term.en));

  const letters = Array.from(new Set(entries.map((entry) => entry.letter))).sort();

  function href(next: { q?: string; letter?: string }) {
    const search = new URLSearchParams();
    const nextQuery = next.q ?? q;
    const nextLetter = next.letter ?? letter;
    if (nextQuery) search.set("q", nextQuery);
    if (nextLetter) search.set("letter", nextLetter);
    const suffix = search.toString();
    return `/${locale}/dictionary${suffix ? `?${suffix}` : ""}`;
  }

  return (
    <>
      <PageHero eyebrow={dict.nav.dictionary} title={dict.dictionary.title} text={dict.dictionary.subtitle}>
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11.5px] font-medium text-muted">
          <BookA className="h-3.5 w-3.5" />
          {dict.dictionary.languageNote}
        </p>
      </PageHero>

      <section className="container-page py-10">
        <form method="get" action={`/${locale}/dictionary`} className="surface-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
          {letter ? <input type="hidden" name="letter" value={letter} /> : null}
          <label className="relative flex-1">
            <span className="sr-only">{dict.common.search}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder={dict.dictionary.searchPlaceholder}
              className="h-[46px] w-full rounded-2xl border border-line bg-surface pl-11 pr-4 text-sm text-ink placeholder:text-muted/70 focus:border-brand/50 focus:outline-none focus:ring-4 focus:ring-brand/10"
            />
          </label>
          <Button type="submit" size="md">
            <Search className="h-4 w-4" />
            {dict.common.search}
          </Button>
        </form>

        <div className="mt-6 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{dict.dictionary.alphabetical}</span>
          <Link
            href={href({ letter: "" })}
            className={cn(
              "grid h-8 min-w-8 place-items-center rounded-lg px-2 text-[12px] font-semibold transition",
              !letter ? "bg-brand text-brand-ink" : "bg-elevated text-muted hover:text-ink",
            )}
          >
            {dict.dictionary.allLetters}
          </Link>
          {letters.map((item) => (
            <Link
              key={item}
              href={href({ letter: item })}
              className={cn(
                "grid h-8 w-8 place-items-center rounded-lg text-[12px] font-semibold transition",
                letter === item ? "bg-brand text-brand-ink" : "bg-elevated text-muted hover:text-ink",
              )}
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
          <p className="text-[12.5px] text-muted">
            {dict.dictionary.showing} <span className="font-semibold text-ink">{filtered.length}</span> {dict.dictionary.terms}
            {q ? (
              <>
                {" "}
                · {dict.dictionary.resultFor} <span className="font-semibold text-brand">“{q}”</span>
              </>
            ) : null}
          </p>
          {q || letter ? (
            <Link href={`/${locale}/dictionary`} className="text-[12px] font-semibold text-muted hover:text-ink">
              {dict.library.clearFilters}
            </Link>
          ) : null}
        </div>

        <div className="mt-6">
          {filtered.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {filtered.map((entry) => (
                <article key={entry.id} className="surface-card p-5">
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-soft font-display text-sm font-bold text-brand">
                      {entry.letter}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-[15px] font-semibold text-ink">{pick(entry.term, locale)}</h2>
                        <span className="rounded-full bg-elevated px-2 py-0.5 text-[10.5px] font-semibold text-muted">
                          {pick(entry.topic, locale)}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{pick(entry.definition, locale)}</p>
                      <details className="group mt-2.5">
                        <summary className="cursor-pointer list-none text-[11.5px] font-semibold text-brand">
                          {dict.library.allLanguages} +
                        </summary>
                        <dl className="mt-2 space-y-2 rounded-xl bg-canvas/70 p-3">
                          {locales.map((option: Locale) => (
                            <div key={option}>
                              <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                                {languageLabel(dict, option)} · {entry.term[option]}
                              </dt>
                              <dd className="mt-0.5 text-[12px] leading-relaxed text-ink/80">{entry.definition[option]}</dd>
                            </div>
                          ))}
                        </dl>
                      </details>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookA className="h-5 w-5" />}
              title={dict.dictionary.noResults}
              text={dict.dictionary.noResultsHint}
              action={
                <Link href={`/${locale}/dictionary`} className="text-[12.5px] font-semibold text-brand">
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
