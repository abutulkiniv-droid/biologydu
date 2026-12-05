import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, FlaskConical, NotebookPen } from "lucide-react";
import { BookCard } from "@/components/content/book-card";
import { LessonCard } from "@/components/content/lesson-card";
import { TestCard } from "@/components/content/test-card";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState, SectionHeading } from "@/components/ui/card";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getBooks, getGradeTests, getLessons } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import { getCategoriesForGrade, getGradeInfo, gradeNumbers } from "@/data/grades";
import type { GradeNumber } from "@/lib/content/types";
import type { Locale } from "@/i18n/types";

function parseGrade(value: string): GradeNumber | null {
  const grade = Number(value);
  return gradeNumbers.includes(grade as GradeNumber) ? (grade as GradeNumber) : null;
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; grade: string }> }): Promise<Metadata> {
  const { locale, grade } = await params;
  const activeLocale = (isLocale(locale) ? locale : "uz") as Locale;
  const info = getGradeInfo(Number(grade));
  if (!info) return {};
  return {
    title: pick(info.name, activeLocale),
    description: pick(info.focus, activeLocale),
  };
}

export default async function GradeDetailPage({
  params,
}: {
  params: Promise<{ locale: string; grade: string }>;
}) {
  const { locale, grade: gradeParam } = await params;
  if (!isLocale(locale)) notFound();
  const grade = parseGrade(gradeParam);
  if (!grade) notFound();

  const info = getGradeInfo(grade)!;
  const dict = getDictionary(locale);
  const base = `/${locale}`;

  const [allBooks, allLessons, tests] = await Promise.all([getBooks(), getLessons(), getGradeTests(grade)]);

  const books = allBooks.filter((book) => book.grade === grade);
  const lessons = allLessons.filter((lesson) => lesson.grade === grade).sort((a, b) => a.order - b.order);
  const categories = getCategoriesForGrade(grade);

  return (
    <>
      <PageHero eyebrow={dict.grades.gradeLabel} title={pick(info.name, locale)} text={pick(info.focus, locale)}>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand">
            <BookOpen className="h-3.5 w-3.5" />
            {books.length} {dict.grades.books}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand">
            <NotebookPen className="h-3.5 w-3.5" />
            {lessons.length} {dict.grades.lessons}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-3 py-1.5 text-[12px] font-semibold text-brand">
            <FlaskConical className="h-3.5 w-3.5" />
            {tests.length} {dict.grades.tests}
          </span>
        </div>
      </PageHero>

      <section className="container-page py-10">
        <Link href={`${base}/grades`} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition hover:text-brand">
          <ArrowLeft className="h-3.5 w-3.5" />
          {dict.grades.title}
        </Link>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((category) => {
            const count = books.filter((book) => book.categoryId === category.id).length;
            return (
              <Link
                key={category.id}
                href={`${base}/library?grade=${grade}&category=${category.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-[12px] font-medium text-ink/80 transition hover:border-brand/40 hover:text-brand"
              >
                {pick(category.name, locale)}
                <span className="rounded-full bg-elevated px-1.5 py-0.5 text-[10.5px] font-semibold text-muted">{count}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-10">
          <SectionHeading
            eyebrow={dict.home.libraryEyebrow}
            title={dict.grades.booksTitle}
            text={dict.library.gradeShelfText.replace("{grade}", pick(info.name, locale))}
            action={
              <ButtonLink href={`${base}/library?grade=${grade}`} variant="secondary" size="sm">
                {dict.library.viewShelf}
              </ButtonLink>
            }
          />
          {books.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {books.map((book) => (
                <BookCard key={book.slug} book={book} locale={locale} dict={dict} />
              ))}
            </div>
          ) : (
            <EmptyState className="mt-6" title={dict.grades.noBooks} />
          )}
        </div>

        <div className="mt-14">
          <SectionHeading
            eyebrow={dict.home.lessonsEyebrow}
            title={dict.grades.lessonsTitle}
            action={
              <ButtonLink href={`${base}/lessons?grade=${grade}`} variant="secondary" size="sm">
                {dict.common.viewAll}
              </ButtonLink>
            }
          />
          {lessons.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {lessons.map((lesson) => (
                <LessonCard key={lesson.slug} lesson={lesson} locale={locale} dict={dict} />
              ))}
            </div>
          ) : (
            <EmptyState className="mt-6" title={dict.grades.noLessons} />
          )}
        </div>

        <div className="mt-14">
          <SectionHeading
            eyebrow={dict.nav.tests}
            title={dict.grades.testsTitle}
            action={
              <ButtonLink href={`${base}/tests`} variant="secondary" size="sm">
                {dict.common.viewAll}
              </ButtonLink>
            }
          />
          {tests.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {tests.map((quiz) => (
                <TestCard key={quiz.slug} quiz={quiz} locale={locale} dict={dict} />
              ))}
            </div>
          ) : (
            <EmptyState className="mt-6" title={dict.grades.noTests} />
          )}
        </div>

        <p className="mt-10 text-[12px] text-muted">{dict.library.plannedNote}</p>
      </section>
    </>
  );
}
