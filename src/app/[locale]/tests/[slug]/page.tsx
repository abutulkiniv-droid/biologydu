import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, History } from "lucide-react";
import { QuizRunner, type QuizRunnerCopy, type QuizRunnerQuiz } from "@/components/quiz/quiz-runner";
import { Badge } from "@/components/ui/badge";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, localeMeta } from "@/i18n/config";
import { getSession } from "@/lib/auth/session";
import { getQuizBySlug } from "@/lib/content/repository";
import { pick, pickList } from "@/lib/content/types";
import { getQuizHistory } from "@/lib/student/queries";
import { formatDate } from "@/lib/utils";
import type { Locale } from "@/i18n/types";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const activeLocale = (isLocale(locale) ? locale : "uz") as Locale;
  const quiz = await getQuizBySlug(slug);
  if (!quiz) return {};
  return { title: pick(quiz.title, activeLocale), description: pick(quiz.description, activeLocale) };
}

export default async function TestDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const dict = getDictionary(locale);

  const quiz = await getQuizBySlug(slug);
  if (!quiz || !quiz.questions.length) notFound();

  const session = await getSession();
  const history = session.user ? await getQuizHistory(quiz.slug) : [];

  const clientQuiz: QuizRunnerQuiz = {
    slug: quiz.slug,
    title: pick(quiz.title, locale),
    description: pick(quiz.description, locale),
    durationMinutes: quiz.durationMinutes,
    passPercent: quiz.passPercent,
    questions: quiz.questions.map((question) => ({
      id: question.id,
      prompt: pick(question.prompt, locale),
      options: pickList(question.options, locale),
    })),
  };

  const copy: QuizRunnerCopy = {
    startTest: dict.tests.startTest,
    questionOf: dict.tests.questionOf,
    previous: dict.tests.previous,
    next: dict.tests.next,
    finish: dict.tests.finish,
    submitting: dict.tests.submitting,
    answerAll: dict.tests.answerAll,
    score: dict.tests.score,
    scoreOf: dict.tests.scoreOf,
    review: dict.tests.review,
    retake: dict.tests.retake,
    backToTests: dict.tests.backToTests,
    attemptSaved: dict.tests.attemptSaved,
    attemptGuest: dict.tests.attemptGuest,
    signIn: dict.nav.login,
    correctAnswer: dict.tests.correctAnswer,
    yourAnswer: dict.tests.yourAnswer,
    correct: dict.tests.correct,
    incorrect: dict.tests.incorrect,
    explanation: dict.tests.explanation,
    passed: dict.tests.passed,
    needsPractice: dict.tests.needsPractice,
    passMark: dict.tests.passMark,
    noTimeLimit: dict.tests.noTimeLimit,
    graded: dict.tests.graded,
    questionsCount: dict.common.questions,
  };

  return (
    <div className="container-page py-8 sm:py-10">
      <Link
        href={`/${locale}/tests`}
        className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-muted transition hover:text-brand"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        {dict.tests.backToTests}
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0">
          <QuizRunner quiz={clientQuiz} locale={locale} signedIn={Boolean(session.user)} copy={copy} />

          {!session.user ? (
            <p className="mt-4 text-[12.5px] text-muted">
              {dict.tests.signInToSave}{" "}
              <Link href={`/${locale}/login?next=/${locale}/tests/${quiz.slug}`} className="font-semibold text-brand">
                {dict.nav.login}
              </Link>
            </p>
          ) : null}
        </div>

        <aside className="flex flex-col gap-5">
          <div className="surface-card p-5">
            <h2 className="text-[13px] font-semibold text-ink">{dict.tests.testDetails}</h2>
            <dl className="mt-3 space-y-2.5 text-[12.5px]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">{dict.common.questions}</dt>
                <dd className="font-semibold text-ink">{quiz.questions.length}</dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">{dict.tests.duration}</dt>
                <dd className="font-semibold text-ink">
                  {quiz.durationMinutes ? `${quiz.durationMinutes} ${dict.common.minutes}` : dict.tests.noTimeLimit}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-muted">{dict.tests.passMark}</dt>
                <dd className="font-semibold text-ink">{quiz.passPercent}%</dd>
              </div>
              {quiz.grade ? (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">{dict.lessons.grade}</dt>
                  <dd>
                    <Badge tone="brand">{quiz.grade}</Badge>
                  </dd>
                </div>
              ) : null}
              {quiz.lessonSlug ? (
                <div className="flex items-center justify-between gap-3">
                  <dt className="text-muted">{dict.lessons.title}</dt>
                  <dd>
                    <Link href={`/${locale}/lessons/${quiz.lessonSlug}`} className="font-semibold text-brand">
                      {dict.lessons.readLesson}
                    </Link>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>

          <div className="surface-card p-5">
            <h2 className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink">
              <History className="h-4 w-4 text-muted" />
              {dict.tests.history}
            </h2>
            {history.length ? (
              <ul className="mt-3 space-y-2">
                {history.map((attempt) => {
                  const scorePercent = Math.round((attempt.score / Math.max(1, attempt.total)) * 100);
                  return (
                    <li key={attempt.id} className="flex items-center justify-between gap-2 rounded-xl border border-line bg-canvas/50 px-3 py-2">
                      <span className="text-[11.5px] text-muted">
                        {formatDate(attempt.createdAt, localeMeta[locale].dateLocale)}
                      </span>
                      <Badge tone={scorePercent >= quiz.passPercent ? "success" : "warning"}>
                        {attempt.score}/{attempt.total} · {scorePercent}%
                      </Badge>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="mt-2 text-[12px] leading-relaxed text-muted">
                {session.user ? dict.tests.noAttempts : dict.tests.attemptGuest}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
