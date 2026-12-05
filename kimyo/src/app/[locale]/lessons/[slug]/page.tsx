import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, FlaskConical, Lightbulb, ListChecks, Sparkles } from "lucide-react";
import { LessonCard } from "@/components/content/lesson-card";
import { AudioLesson, lessonAudioSrc } from "@/components/content/audio-lesson";
import { LessonProgressButton } from "@/components/student/lesson-progress";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getDictionary, interpolate } from "@/i18n/get-dictionary";
import { isLocale } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import { getLessonBySlug, getLessons, getQuizBySlug } from "@/lib/content/repository";
import { pick, pickList } from "@/lib/content/types";
import { getLessonUserState, getQuizHistory } from "@/lib/student/queries";
import { getGradeInfo } from "@/data/grades";
import type { Locale } from "@/i18n/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale = (isLocale(locale) ? locale : "uz") as Locale;
  const lesson = await getLessonBySlug(slug);
  if (!lesson) return {};
  return { title: pick(lesson.title, activeLocale), description: pick(lesson.summary, activeLocale) };
}

export default async function LessonDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const lesson = await getLessonBySlug(slug);
  if (!lesson) notFound();

  const [session, state, allLessons] = await Promise.all([getSession(), getLessonUserState(slug), getLessons()]);
  const practiceSlug = `practice-${slug}`;
  const [practiceQuiz, practiceHistory] = await Promise.all([
    getQuizBySlug(practiceSlug),
    session.user ? getQuizHistory(practiceSlug) : Promise.resolve([]),
  ]);

  const gradeInfo = getGradeInfo(lesson.grade);
  const related = allLessons
    .filter((item) => item.grade === lesson.grade && item.slug !== lesson.slug)
    .sort((a, b) => a.order - b.order)
    .slice(0, 3);
  const facts = pickList(lesson.facts, locale);
  const bestScore = practiceHistory.length
    ? Math.max(...practiceHistory.map((attempt) => Math.round((attempt.score / Math.max(1, attempt.total)) * 100)))
    : null;
  const audioSrc = lessonAudioSrc(lesson.slug, locale);

  return (
    <div className="container-page py-8 sm:py-10">
      <Link
        href={`/${locale}/lessons`}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition hover:text-brand"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {dict.lessons.backToLessons}
      </Link>

      <header className="mt-6 max-w-4xl">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="brand">{gradeInfo ? pick(gradeInfo.name, locale) : `${dict.lessons.grade} ${lesson.grade}`}</Badge>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
            <Clock className="h-3.5 w-3.5" />
            {lesson.durationMinutes} {dict.lessons.minutes}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[12px] text-muted">
            <ListChecks className="h-3.5 w-3.5" />
            {lesson.sections.length} {dict.lessons.sectionLabel.toLowerCase()}
          </span>
          {state.completed ? (
            <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {dict.lessons.completed}
            </span>
          ) : null}
        </div>
        <h1 className="mt-4 text-balance font-display text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-[2.6rem]">
          {pick(lesson.title, locale)}
        </h1>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-muted">{pick(lesson.summary, locale)}</p>
      </header>

      {audioSrc ? (
        <AudioLesson src={audioSrc} title={dict.lessons.audioTitle} note={dict.lessons.audioNote} />
      ) : null}

      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
        <article className="min-w-0">
          {lesson.sections.map((section, index) => (
            <section key={`${section.heading.uz}-${index}`} className="border-t border-line py-7 first:border-t-0 first:pt-0">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-brand-soft font-display text-[12px] font-bold text-brand">
                  {index + 1}
                </span>
                <h2 className="text-xl font-semibold leading-snug text-ink">{pick(section.heading, locale)}</h2>
              </div>
              <div className="prose-reading mt-4 pl-10">
                {pickList(section.paragraphs, locale).map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}

          <section className="mt-4 rounded-3xl border border-line bg-surface p-6">
            <p className="eyebrow">{dict.lessons.summary}</p>
            <p className="mt-3 text-[14.5px] leading-relaxed text-ink/90">{pick(lesson.summary, locale)}</p>
          </section>
        </article>

        <aside className="flex flex-col gap-5 lg:sticky lg:top-24 lg:self-start">
          <div className="surface-card p-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-[13px] font-semibold text-ink">{dict.lessons.keyTerms}</h2>
              <Badge tone="outline">{lesson.keyTerms.length}</Badge>
            </div>
            <dl className="mt-3 space-y-3">
              {lesson.keyTerms.map((term) => (
                <div key={term.term.en}>
                  <dt className="text-[12.5px] font-semibold text-brand">{pick(term.term, locale)}</dt>
                  <dd className="mt-0.5 text-[12px] leading-relaxed text-muted">{pick(term.definition, locale)}</dd>
                </div>
              ))}
            </dl>
          </div>

          {facts.length ? (
            <div className="rounded-3xl border border-amber-500/25 bg-amber-500/[0.06] p-5">
              <h2 className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-amber-800 dark:text-amber-300">
                <Lightbulb className="h-4 w-4" />
                {dict.lessons.facts}
              </h2>
              <ul className="mt-3 space-y-2.5">
                {facts.map((fact, index) => (
                  <li key={index} className="flex gap-2 text-[12px] leading-relaxed text-ink/80">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                    {fact}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {session.user ? (
            <div className="surface-card p-5">
              <LessonProgressButton
                lessonSlug={lesson.slug}
                locale={locale}
                initialCompleted={state.completed}
                labels={{
                  complete: dict.lessons.markComplete,
                  incomplete: dict.lessons.markIncomplete,
                  saved: dict.lessons.progressSaved,
                  signIn: dict.common.signInRequired,
                }}
              />
            </div>
          ) : (
            <div className="surface-card p-5">
              <p className="text-[12.5px] font-semibold text-ink">{dict.common.signInRequired}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-muted">{dict.lessons.savedNote}</p>
              <div className="mt-3 flex gap-2">
                <ButtonLink href={`/${locale}/login?next=/${locale}/lessons/${lesson.slug}`} size="sm" variant="secondary">
                  {dict.nav.login}
                </ButtonLink>
                <ButtonLink href={`/${locale}/register`} size="sm">
                  {dict.nav.register}
                </ButtonLink>
              </div>
            </div>
          )}

          {practiceQuiz ? (
            <div className="rounded-3xl border border-brand/25 bg-brand-soft/60 p-5">
              <h2 className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand">
                <FlaskConical className="h-4 w-4" />
                {dict.lessons.practice}
              </h2>
              <p className="mt-2 text-[12px] leading-relaxed text-ink/75">{dict.lessons.practiceText}</p>
              {bestScore !== null ? (
                <p className="mt-3 text-[12px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {interpolate(dict.lessons.quizDone, { score: String(bestScore), total: "100" })}
                </p>
              ) : null}
              <ButtonLink href={`/${locale}/tests/${practiceQuiz.slug}`} size="sm" className="mt-4 w-full">
                {dict.lessons.quizCta}
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
          ) : null}
        </aside>
      </div>

      {related.length ? (
        <section className="mt-14 border-t border-line pt-10">
          <div className="flex items-end justify-between gap-3">
            <h2 className="text-xl font-semibold text-ink">{dict.lessons.related}</h2>
            <Link href={`/${locale}/grades/${lesson.grade}`} className="text-[12.5px] font-semibold text-brand">
              {dict.grades.open}
            </Link>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <LessonCard key={item.slug} lesson={item} locale={locale} dict={dict} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
