import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  FlaskConical,
  Languages,
  MoonStar,
  Search,
  ShieldCheck,
  Sparkles,
  Sprout,
} from "lucide-react";
import { HeroArt } from "@/components/brand/illustrations";
import { BookCard } from "@/components/content/book-card";
import { GradeCard } from "@/components/content/grade-card";
import { LessonCard } from "@/components/content/lesson-card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink, buttonStyles } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/card";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import {
  getBooks,
  getDictionary as getGlossary,
  getGradeTests,
  getLessons,
} from "@/lib/content/repository";
import { pick } from "@/lib/content/types";
import { grades } from "@/data/grades";
import { libraryStats } from "@/data/books";
import type { Locale } from "@/i18n/types";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const dict = getDictionary(isLocale(locale) ? locale : "uz");
  return {
    title: `${dict.common.appName} — ${dict.common.tagline}`,
    description: dict.home.heroText,
  };
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const session = await getSession();
  const [books, lessons, glossary] = await Promise.all([getBooks(), getLessons(), getGlossary()]);

  const featuredBooks = books.filter((book) => book.featured).slice(0, 4);
  const recentLessons = lessons.slice(0, 4);
  const glossaryPreview = glossary.slice(0, 6);
  const gradeCounts = await Promise.all(
    grades.map(async (grade) => ({
      grade: grade.grade,
      books: books.filter((book) => book.grade === grade.grade).length,
      lessons: lessons.filter((lesson) => lesson.grade === grade.grade).length,
      tests: (await getGradeTests(grade.grade)).length,
    })),
  );
  const testsCount = (await getGradeTests()).length;

  const stats = [
    { value: libraryStats.total, label: dict.home.statBooks },
    { value: grades.length, label: dict.home.statGrades },
    { value: 3, label: dict.home.statLanguages },
    { value: lessons.length, label: dict.home.statLessons },
  ];

  const features = [
    { icon: Languages, title: dict.home.f1title, text: dict.home.f1text },
    { icon: Sparkles, title: dict.home.f2title, text: dict.home.f2text },
    { icon: MoonStar, title: dict.home.f3title, text: dict.home.f3text },
    { icon: BookMarked, title: dict.home.f4title, text: dict.home.f4text },
  ];

  return (
    <>
      <section className="relative overflow-hidden">
        <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="grid-noise pointer-events-none absolute inset-x-0 bottom-0 h-40 opacity-40 [mask-image:linear-gradient(to_top,black,transparent)]" aria-hidden="true" />
        <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:py-24">
          <div className="animate-fade-up">
            <Badge tone="brand" className="px-3 py-1.5">
              <Sprout className="h-3.5 w-3.5" />
              {dict.home.badge}
            </Badge>
            <h1 className="mt-6 text-balance font-display text-[2.7rem] font-semibold leading-[1.02] tracking-tight text-ink sm:text-6xl">
              {dict.home.heroLine1}
              <br />
              <span className="bg-gradient-to-r from-brand via-emerald-500 to-teal-500 bg-clip-text text-transparent">
                {dict.home.heroLine2}
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted">{dict.home.heroText}</p>

            <form action={`/${locale}/search`} className="mt-8 flex max-w-xl items-center gap-2 rounded-full border border-line bg-surface p-1.5 shadow-card">
              <Search className="ml-3 h-4 w-4 shrink-0 text-muted" />
              <input
                type="search"
                name="q"
                placeholder={dict.common.searchPlaceholder}
                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/80 focus:outline-none"
                aria-label={dict.common.search}
              />
              <button type="submit" className={buttonStyles({ size: "sm", className: "shrink-0" })}>
                {dict.common.search}
              </button>
            </form>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <ButtonLink href={`/${locale}/library`} size="lg">
                <BookOpen className="h-4 w-4" />
                {dict.home.exploreLibrary}
              </ButtonLink>
              {session.user ? (
                <ButtonLink href={`/${locale}/dashboard`} size="lg" variant="secondary">
                  {dict.home.goDashboard}
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              ) : (
                <ButtonLink href={`/${locale}/register`} size="lg" variant="secondary">
                  {dict.home.createAccount}
                  <ArrowRight className="h-4 w-4" />
                </ButtonLink>
              )}
            </div>

            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-7 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">{stat.label}</dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-ink">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-[520px] animate-fade-in lg:max-w-none">
            <div className="surface-card relative overflow-hidden rounded-[2.2rem] bg-gradient-to-br from-surface via-surface to-brand-soft/60 p-4 sm:p-6">
              <HeroArt className="aspect-square w-full" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface/90 px-4 py-3 backdrop-blur">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
                    <CheckCircle2 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">{dict.footer.builtFor}</p>
                    <p className="text-[12.5px] font-semibold text-ink">{libraryStats.total} {dict.home.statBooks}</p>
                  </div>
                </div>
                <Badge tone="outline" className="hidden sm:inline-flex">
                  {testsCount} {dict.nav.tests.toLowerCase()}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line/70 bg-surface/40">
        <div className="container-page py-16 sm:py-20">
          <SectionHeading
            eyebrow={dict.home.gradesEyebrow}
            title={dict.home.gradesTitle}
            text={dict.home.gradesText}
            action={
              <ButtonLink href={`/${locale}/grades`} variant="secondary" size="sm">
                {dict.common.viewAll}
              </ButtonLink>
            }
          />
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {grades.map((grade) => {
              const counts = gradeCounts.find((item) => item.grade === grade.grade);
              return (
                <GradeCard
                  key={grade.grade}
                  grade={grade}
                  locale={locale}
                  dict={dict}
                  books={counts?.books ?? 0}
                  lessons={counts?.lessons ?? 0}
                  tests={counts?.tests ?? 0}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <SectionHeading
          eyebrow={dict.home.libraryEyebrow}
          title={dict.home.libraryTitle}
          text={dict.home.libraryText}
          action={
            <ButtonLink href={`/${locale}/library`} variant="secondary" size="sm">
              {dict.library.viewShelf}
            </ButtonLink>
          }
        />
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredBooks.map((book) => (
            <BookCard key={book.slug} book={book} locale={locale} dict={dict} />
          ))}
        </div>
      </section>

      <section className="border-y border-line/70 bg-surface/40">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHeading eyebrow={dict.home.featuresEyebrow} title={dict.home.featureTitle} text={dict.home.featureText} />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {features.map((feature) => (
                <div key={feature.title} className="rounded-2xl border border-line bg-surface p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-soft text-brand">
                    <feature.icon className="h-4 w-4" />
                  </span>
                  <h3 className="mt-3 text-[13.5px] font-semibold text-ink">{feature.title}</h3>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted">{feature.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-dashed border-brand/30 bg-brand-soft/50 p-4">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <div>
                <p className="text-[12.5px] font-semibold text-ink">{dict.home.honestyTitle}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-muted">{dict.home.honestyText}</p>
              </div>
            </div>
          </div>

          <div>
            <SectionHeading
              eyebrow={dict.home.lessonsEyebrow}
              title={dict.home.lessonsTitle}
              text={dict.home.lessonsText}
              action={
                <ButtonLink href={`/${locale}/lessons`} variant="secondary" size="sm">
                  {dict.common.viewAll}
                </ButtonLink>
              }
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {recentLessons.map((lesson) => (
                <LessonCard key={lesson.slug} lesson={lesson} locale={locale} dict={dict} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-16 sm:py-20">
        <div className="surface-card grid gap-8 overflow-hidden p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow">{dict.home.dictionaryTitle}</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">{dict.home.dictionaryTitle}</h2>
            <p className="mt-3 max-w-md text-[14.5px] leading-relaxed text-muted">{dict.home.dictionaryText}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["A", "B", "C", "D", "E", "F", "G"].map((letter) => (
                <span key={letter} className="grid h-8 w-8 place-items-center rounded-lg bg-elevated text-[12px] font-semibold text-muted">
                  {letter}
                </span>
              ))}
              <span className="grid h-8 place-items-center rounded-lg px-1 text-[12px] font-semibold text-brand">…</span>
            </div>
            <ButtonLink href={`/${locale}/dictionary`} className="mt-6" size="sm">
              {dict.home.dictionaryCta}
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
          <div className="grid gap-2.5">
            {glossaryPreview.map((entry) => (
              <div key={entry.id} className="flex items-start gap-3 rounded-2xl border border-line bg-canvas/70 px-4 py-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-soft font-display text-[13px] font-bold text-brand">
                  {entry.letter}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-semibold text-ink">{pick(entry.term, locale)}</p>
                  <p className="mt-0.5 line-clamp-1 text-[12px] text-muted">{pick(entry.definition, locale)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-800 via-emerald-900 to-teal-950 px-6 py-12 text-white sm:px-12 sm:py-14">
          <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-emerald-400/20 blur-3xl" aria-hidden="true" />
          <div className="absolute -bottom-16 left-1/3 h-48 w-48 rounded-full bg-teal-300/10 blur-3xl" aria-hidden="true" />
          <div className="relative grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200/80">{dict.home.badge}</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{dict.home.ctaTitle}</h2>
              <p className="mt-3 max-w-xl text-[14.5px] leading-relaxed text-emerald-50/85">{dict.home.ctaText}</p>
            </div>
            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Link
                href={`/${locale}/register`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <ClipboardCheck className="h-4 w-4" />
                {dict.home.ctaButton}
              </Link>
              <Link
                href={`/${locale}/library`}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-6 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <FlaskConical className="h-4 w-4" />
                {dict.home.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
