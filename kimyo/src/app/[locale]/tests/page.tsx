import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FlaskConical, GraduationCap } from "lucide-react";
import { TestCard } from "@/components/content/test-card";
import { EmptyState, SectionHeading } from "@/components/ui/card";
import { PageHero } from "@/components/ui/page-hero";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getGradeTests, getPracticeQuizzes } from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import { grades } from "@/data/grades";
import { cn } from "@/lib/utils";

type SearchParams = Record<string, string | string[] | undefined>;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return { title: dict.tests.title, description: dict.tests.subtitle };
}

export default async function TestsPage({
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

  const rawGrade = typeof query.grade === "string" ? Number(query.grade) : undefined;
  const grade = rawGrade && rawGrade >= 5 && rawGrade <= 11 ? rawGrade : undefined;

  const [gradeTests, practiceQuizzes] = await Promise.all([getGradeTests(grade), getPracticeQuizzes(grade)]);

  return (
    <>
      <PageHero eyebrow={dict.nav.tests} title={dict.tests.title} text={dict.tests.subtitle}>
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/${locale}/tests`}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
              !grade ? "border-brand/40 bg-brand-soft text-brand" : "border-line bg-surface text-muted hover:text-ink",
            )}
          >
            {dict.tests.allGrades}
          </Link>
          {grades.map((item) => (
            <Link
              key={item.grade}
              href={`/${locale}/tests?grade=${item.grade}`}
              className={cn(
                "rounded-full border px-3 py-1.5 text-[12px] font-medium transition",
                grade === item.grade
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
        <SectionHeading
          eyebrow={dict.tests.graded}
          title={dict.tests.gradeTests}
          text={dict.tests.signInToSave}
        />
        {gradeTests.length ? (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gradeTests.map((quiz) => (
              <TestCard key={quiz.slug} quiz={quiz} locale={locale} dict={dict} />
            ))}
          </div>
        ) : (
          <EmptyState className="mt-6" icon={<GraduationCap className="h-5 w-5" />} title={dict.tests.noTests} />
        )}

        <div className="mt-14">
          <SectionHeading eyebrow={dict.lessons.practice} title={dict.lessons.practice} text={dict.lessons.practiceText} />
          {practiceQuizzes.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {practiceQuizzes.map((quiz) => (
                <TestCard key={quiz.slug} quiz={quiz} locale={locale} dict={dict} />
              ))}
            </div>
          ) : (
            <EmptyState className="mt-6" icon={<FlaskConical className="h-5 w-5" />} title={dict.tests.noTests} />
          )}
        </div>
      </section>
    </>
  );
}
