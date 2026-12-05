import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { BookmarkX } from "lucide-react";
import { BookCard } from "@/components/content/book-card";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/card";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import { getBooks } from "@/lib/content/repository";
import { getBookmarkList } from "@/lib/student/queries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.nav.bookmarks, robots: { index: false } };
}

export default async function BookmarksPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);
  const session = await getSession();

  if (!session.user) redirect(`/${locale}/login?next=/${locale}/bookmarks`);

  const [rows, books] = await Promise.all([getBookmarkList(), getBooks()]);
  const bySlug = new Map(books.map((book) => [book.slug, book]));
  const saved = rows
    .map((row) => bySlug.get(row.slug))
    .filter((book): book is NonNullable<typeof book> => Boolean(book));

  return (
    <>
      <PageHero eyebrow={dict.nav.studentArea} title={dict.nav.bookmarks} text={dict.library.bookmarksText}>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand">
            {saved.length} {dict.dashboard.savedBooks.toLowerCase()}
          </span>
          <ButtonLink href={`/${locale}/library`} size="sm" variant="secondary">
            {dict.dashboard.browseLibrary}
          </ButtonLink>
        </div>
      </PageHero>

      <section className="container-page py-10">
        {saved.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {saved.map((book) => (
              <BookCard key={book.slug} book={book} locale={locale} dict={dict} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<BookmarkX className="h-5 w-5" />}
            title={dict.dashboard.noBooks}
            text={dict.library.plannedNote}
            action={
              <Link href={`/${locale}/library`} className="text-[12.5px] font-semibold text-brand">
                {dict.dashboard.browseLibrary}
              </Link>
            }
          />
        )}
      </section>
    </>
  );
}
