import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NotebookPen, Search } from "lucide-react";
import { LessonCard } from "@/components/content/lesson-card";
import { EmptyState } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, fieldStyles } from "@/components/ui/form";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getLessons } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import { grades } from "@/data/grades";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.lessons.title, description: dict.lessons.subtitle };
}

function single(value: string | string[] | undefined): string {
  return typeof value === "string" ? value : "";
}

export default async function LessonsPage({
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

  const lessons = await getLessons();
  const q = single(query.q).trim().toLowerCase();
  const grade = single(query.grade);

  const filtered = lessons
    .filter((lesson) => {
      if (grade && lesson.grade !== Number(grade)) return false;
      if (!q) return true;
      return [pick(lesson.title, locale), pick(lesson.summary, locale), lesson.title.uz, lesson.title.ru, lesson.title.en]
        .join(" ")
        .toLowerCase()
        .includes(q);
    })
    .sort((a, b) => a.grade - b.grade || a.order - b.order);

  return (
    <>
      <PageHero eyebrow={dict.nav.lessons} title={dict.lessons.title} text={dict.lessons.subtitle}>
        <div className="flex flex-wrap items-center gap-2.5 text-[12px] text-muted">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 font-semibold text-brand">
            <NotebookPen className="h-3.5 w-3.5" />
            {lessons.length} {dict.nav.lessons.toLowerCase()}
          </span>
          {grades.map((item) => (
            <Link
              key={item.grade}
              href={`/${locale}/lessons?grade=${item.grade}`}
              className={cn(
                "rounded-full border px-3 py-1.5 font-medium transition",
                grade === String(item.grade)
                  ? "border-brand/40 bg-brand-soft text-brand"
                  : "border-line bg-surface text-muted hover:text-ink",
              )}
            >
              {pick(item.name, locale)}
            </Link>
          ))}
        </div>
      </PageHero>

      <section className="container-page py-10">
        <form method="get" action={`/${locale}/lessons`} className="surface-card flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
          <label className="relative flex-1">
            <span className="sr-only">{dict.common.search}</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder={dict.lessons.searchPlaceholder}
              className={cn(fieldStyles, "pl-11")}
            />
          </label>
          <Select name="grade" defaultValue={grade} className="h-[46px] py-0 sm:w-52">
            <option value="">{dict.lessons.allGrades}</option>
            {grades.map((item) => (
              <option key={item.grade} value={item.grade}>
                {pick(item.name, locale)}
              </option>
            ))}
          </Select>
          <Button type="submit" size="md">
            <Search className="h-4 w-4" />
            {dict.common.search}
          </Button>
        </form>

        <div className="mt-8">
          {filtered.length ? (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((lesson) => (
                <LessonCard key={lesson.slug} lesson={lesson} locale={locale} dict={dict} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<NotebookPen className="h-5 w-5" />}
              title={dict.lessons.noResults}
              text={dict.library.noResultsHint}
              action={
                <Link href={`/${locale}/lessons`} className="text-[12.5px] font-semibold text-brand">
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
