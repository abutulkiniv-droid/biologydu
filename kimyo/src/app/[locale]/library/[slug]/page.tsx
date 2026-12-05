import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, FileX2, Info, Languages, ShieldCheck, UserRound } from "lucide-react";
import { BookCard } from "@/components/content/book-card";
import { BookCover } from "@/components/content/book-cover";
import { BookReader } from "@/components/student/book-reader";
import { BookmarkButton } from "@/components/student/bookmark-button";
import { ReadingProgressControl } from "@/components/student/reading-progress";
import { Badge, statusTone } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { languageLabel } from "@/i18n/language-label";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import { getBookBySlug, getBooks } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import { getBookUserState } from "@/lib/student/queries";
import { getCategory, getGradeInfo } from "@/data/grades";
import type { Locale } from "@/i18n/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale = (isLocale(locale) ? locale : "uz") as Locale;
  const book = await getBookBySlug(slug);
  if (!book) return {};
  return {
    title: pick(book.title, activeLocale),
    description: pick(book.description, activeLocale),
  };
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const book = await getBookBySlug(slug);
  if (!book) notFound();

  const [session, state, allBooks] = await Promise.all([getSession(), getBookUserState(book.slug), getBooks()]);
  const category = getCategory(book.categoryId);
  const gradeInfo = getGradeInfo(book.grade);
  const related = allBooks.filter((item) => item.grade === book.grade && item.slug !== book.slug).slice(0, 4);

  const metadataRows = [
    { label: dict.book.author, value: book.author },
    { label: dict.book.publisher, value: book.publisher },
    { label: dict.book.year, value: book.publicationYear ? String(book.publicationYear) : null },
    { label: dict.book.isbn, value: book.isbn },
    {
      label: dict.book.grade,
      value: gradeInfo ? pick(gradeInfo.name, locale) : `${book.grade}`,
    },
    { label: dict.book.category, value: category ? pick(category.name, locale) : null },
    { label: dict.book.languages, value: book.languages.map((language) => languageLabel(dict, language)).join(", ") },
    { label: dict.book.status, value: dict.status[book.status] },
  ];

  return (
    <>
      <PageHero eyebrow={dict.book.section} title={pick(book.title, locale)} text={pick(book.description, locale)}>
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="brand">{gradeInfo ? pick(gradeInfo.name, locale) : `${dict.book.grade} ${book.grade}`}</Badge>
          {category ? <Badge tone="outline">{pick(category.name, locale)}</Badge> : null}
          <Badge tone={statusTone(book.status)}>{dict.status[book.status]}</Badge>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
            <Languages className="h-3.5 w-3.5" />
            {book.languages.map((language) => languageLabel(dict, language)).join(" · ")}
          </span>
        </div>
      </PageHero>

      <section className="container-page py-10">
        <Link
          href={`/${locale}/library`}
          className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition hover:text-brand"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.library.backToLibrary}
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[minmax(0,320px)_1fr]">
          <div className="lg:sticky lg:top-24 lg:self-start">
            <BookCover book={book} locale={locale} className="shadow-lift" />

            <div className="mt-5 flex flex-col gap-3">
              <BookmarkButton
                bookSlug={book.slug}
                initialSaved={state.bookmarked}
                locale={locale}
                labels={{
                  add: dict.library.addBookmark,
                  remove: dict.library.removeBookmark,
                  saved: dict.library.bookmarkSaved,
                  removed: dict.library.bookmarkRemoved,
                  signIn: dict.common.signInRequired,
                }}
              />

              {book.pdfPath ? (
                <BookReader
                  bookSlug={book.slug}
                  labels={{
                    open: dict.book.openReader,
                    title: dict.book.readerTitle,
                    close: dict.book.closeReader,
                    fallback: dict.book.readerFallback,
                    download: dict.book.downloadPdf,
                  }}
                />
              ) : (
                <div className="rounded-2xl border border-dashed border-amber-500/40 bg-amber-500/[0.07] p-4">
                  <p className="flex items-center gap-2 text-[13px] font-semibold text-amber-700 dark:text-amber-300">
                    <FileX2 className="h-4 w-4" />
                    {dict.library.pdfUnavailable}
                  </p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{dict.library.pdfUnavailableHint}</p>
                </div>
              )}

              {session.user ? (
                <div>
                  <ReadingProgressControl
                    bookSlug={book.slug}
                    locale={locale}
                    initial={state.progress}
                    labels={{
                      title: dict.book.readingProgress,
                      update: dict.book.updateProgress,
                      saved: dict.book.progressSaved,
                      signIn: dict.common.signInRequired,
                    }}
                  />
                  <p className="mt-2 text-[11px] leading-relaxed text-muted">{dict.book.readingHint}</p>
                </div>
              ) : (
                <div className="rounded-2xl border border-line bg-canvas/60 p-4">
                  <p className="text-[12.5px] font-semibold text-ink">{dict.common.signInRequired}</p>
                  <p className="mt-1 text-[12px] leading-relaxed text-muted">{dict.common.signInRequiredText}</p>
                  <div className="mt-3 flex gap-2">
                    <ButtonLink href={`/${locale}/login?next=/${locale}/library/${book.slug}`} size="sm" variant="secondary">
                      {dict.nav.login}
                    </ButtonLink>
                    <ButtonLink href={`/${locale}/register`} size="sm">
                      {dict.nav.register}
                    </ButtonLink>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="min-w-0">
            <div className="surface-card p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-ink">{dict.book.about}</h2>
              <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{pick(book.description, locale)}</p>

              {book.status !== "verified" || !book.pdfPath ? (
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-dashed border-brand/30 bg-brand-soft/50 p-4">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-ink">{dict.library.plannedNote}</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted">{dict.book.plannedNotice}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 flex items-center gap-2 text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <ShieldCheck className="h-4 w-4" />
                  {dict.book.pdfReady}
                </div>
              )}

              <h3 className="mt-8 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{dict.book.details}</h3>
              <dl className="mt-3 grid gap-x-6 gap-y-4 sm:grid-cols-2">
                {metadataRows.map((row) => (
                  <div key={row.label} className="border-b border-line/70 pb-3">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{row.label}</dt>
                    <dd className="mt-1 text-[13.5px] font-medium text-ink">{row.value || dict.common.toBeAnnounced}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
                  <UserRound className="h-3.5 w-3.5" />
                  {dict.book.author}: {book.author ?? dict.common.toBeAnnounced}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
                  <BookOpen className="h-3.5 w-3.5" />
                  {dict.book.section}
                </span>
              </div>
            </div>

            <div className="mt-10">
              <div className="flex items-end justify-between gap-3">
                <h2 className="text-xl font-semibold text-ink">{dict.book.relatedBooks}</h2>
                <Link href={`/${locale}/grades/${book.grade}`} className="text-[12.5px] font-semibold text-brand">
                  {dict.grades.open}
                </Link>
              </div>
              {related.length ? (
                <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {related.map((item) => (
                    <BookCard key={item.slug} book={item} locale={locale} dict={dict} />
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-[13px] text-muted">{dict.grades.noBooks}</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
