import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, GraduationCap } from "lucide-react";
import { GradeCard } from "@/components/content/grade-card";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getBooks, getGradeTests, getLessons } from "@/lib/content/repository";
import { grades, gradeBookPlan } from "@/data/grades";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.grades.title, description: dict.grades.subtitle };
}

export default async function GradesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const [books, lessons, tests] = await Promise.all([getBooks(), getLessons(), getGradeTests()]);

  return (
    <>
      <PageHero eyebrow={dict.nav.grades} title={dict.grades.title} text={dict.grades.subtitle}>
        <div className="flex flex-wrap items-center gap-3">
          <ButtonLink href={`/${locale}/library`} size="sm">
            {dict.library.title}
            <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[12px] font-medium text-muted">
            <GraduationCap className="h-3.5 w-3.5" />
            {grades.length} {dict.home.statGrades} · {Object.values(gradeBookPlan).reduce((sum, value) => sum + value, 0)}{" "}
            {dict.library.totalBooks}
          </span>
        </div>
      </PageHero>

      <section className="container-page py-12">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {grades.map((grade) => (
            <GradeCard
              key={grade.grade}
              grade={grade}
              locale={locale}
              dict={dict}
              books={books.filter((book) => book.grade === grade.grade).length}
              lessons={lessons.filter((lesson) => lesson.grade === grade.grade).length}
              tests={tests.filter((test) => test.grade === grade.grade).length}
            />
          ))}
        </div>
      </section>
    </>
  );
}
