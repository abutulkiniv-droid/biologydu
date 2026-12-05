import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BookPlus, FileText, LogOut, ShieldCheck } from "lucide-react";

import { OwnerBookForm } from "@/components/owner/owner-book-form";
import { OwnerDeleteForm } from "@/components/owner/owner-delete-form";
import { OwnerLoginForm } from "@/components/owner/owner-login-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FormAlert } from "@/components/ui/form";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { pick } from "@/lib/content/types";
import { getLocalBooks } from "@/lib/library/store";
import { isOwner, isOwnerConfigured } from "@/lib/owner/auth";
import { ownerLogoutAction } from "@/lib/owner/actions";
import { getGradeInfo } from "@/data/grades";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.owner.title, robots: { index: false, follow: false } };
}

export default async function OwnerPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ deleted?: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { deleted } = await searchParams;
  const dict = getDictionary(locale);

  const configured = isOwnerConfigured();
  const owner = configured ? await isOwner() : false;
  const books = owner ? await getLocalBooks() : [];

  return (
    <>
      <PageHero eyebrow={dict.owner.eyebrow} title={dict.owner.title} text={owner ? undefined : dict.owner.intro}>
        {owner ? (
          <form action={ownerLogoutAction}>
            <input type="hidden" name="locale" value={locale} />
            <Button type="submit" variant="secondary" size="sm">
              <LogOut className="h-3.5 w-3.5" />
              {dict.owner.logout}
            </Button>
          </form>
        ) : null}
      </PageHero>

      <section className="container-page max-w-4xl py-10">
        {!configured ? (
          <div className="surface-card p-6">
            <FormAlert tone="error">{dict.owner.notConfigured}</FormAlert>
          </div>
        ) : !owner ? (
          <div className="surface-card mx-auto w-full max-w-md p-6">
            <OwnerLoginForm locale={locale} dict={dict} />
          </div>
        ) : (
          <div className="grid gap-6">
            {deleted ? <FormAlert tone="success">{dict.owner.removed}</FormAlert> : null}

            <div className="surface-card p-6">
              <h2 className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink">
                <BookPlus className="h-4 w-4 text-brand" />
                {dict.owner.addTitle}
              </h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{dict.owner.addHint}</p>
              <div className="mt-5">
                <OwnerBookForm locale={locale} dict={dict} />
              </div>
            </div>

            <div className="surface-card p-6">
              <h2 className="inline-flex items-center gap-2 text-[15px] font-semibold text-ink">
                <ShieldCheck className="h-4 w-4 text-brand" />
                {dict.owner.listTitle}
                <Badge tone="brand">{books.length}</Badge>
              </h2>
              {books.length ? (
                <ul className="mt-4 space-y-2.5">
                  {books.map((book) => {
                    const gradeInfo = getGradeInfo(book.grade);
                    return (
                      <li
                        key={book.slug}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-canvas/50 px-4 py-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-semibold text-ink">{pick(book.title, locale)}</p>
                          <p className="mt-0.5 text-[11.5px] text-muted">
                            {gradeInfo ? pick(gradeInfo.name, locale) : book.grade} · {book.languages.join(" · ").toUpperCase()}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/${locale}/library/${book.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-[12px] font-semibold text-ink/80 transition hover:border-brand/40 hover:text-brand"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            {dict.owner.open}
                          </Link>
                          <OwnerDeleteForm
                            locale={locale}
                            slug={book.slug}
                            label={dict.owner.remove}
                            confirmText={dict.owner.confirmRemove}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="mt-3 text-[12.5px] text-muted">{dict.owner.empty}</p>
              )}
            </div>
          </div>
        )}
      </section>
    </>
  );
}
