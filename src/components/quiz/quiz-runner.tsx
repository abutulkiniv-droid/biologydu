"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CircleAlert,
  Clock,
  Flag,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { submitQuizAttemptAction } from "@/lib/student/actions";
import type { QuizSubmitResult } from "@/lib/student/types";
import type { Locale } from "@/i18n/types";
import { buttonStyles } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export interface QuizRunnerQuiz {
  slug: string;
  title: string;
  description: string;
  durationMinutes: number | null;
  passPercent: number;
  questions: { id: string; prompt: string; options: string[] }[];
}

export interface QuizRunnerCopy {
  startTest: string;
  questionOf: string;
  previous: string;
  next: string;
  finish: string;
  submitting: string;
  answerAll: string;
  score: string;
  scoreOf: string;
  review: string;
  retake: string;
  backToTests: string;
  attemptSaved: string;
  attemptGuest: string;
  signIn: string;
  correctAnswer: string;
  yourAnswer: string;
  correct: string;
  incorrect: string;
  explanation: string;
  passed: string;
  needsPractice: string;
  passMark: string;
  noTimeLimit: string;
  graded: string;
  questionsCount: string;
}

type Phase = "intro" | "running" | "review";

function formatTime(totalSeconds: number): string {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function QuizRunner({
  quiz,
  locale,
  signedIn,
  copy,
}: {
  quiz: QuizRunnerQuiz;
  locale: string;
  signedIn: boolean;
  copy: QuizRunnerCopy;
}) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.questions.map(() => null));
  const [result, setResult] = useState<QuizSubmitResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);
  const submittingRef = useRef(false);

  const answeredCount = answers.filter((answer) => answer !== null).length;
  const allAnswered = answeredCount === quiz.questions.length;
  const question = quiz.questions[current];

  const submit = useCallback(async () => {
    if (submittingRef.current) return;
    if (answers.some((answer) => answer === null)) {
      setError(copy.answerAll);
      return;
    }
    submittingRef.current = true;
    setPending(true);
    setError(null);
    try {
      const response = await submitQuizAttemptAction(quiz.slug, answers as number[], locale);
      if (!response.ok) {
        setError(copy.answerAll);
        return;
      }
      setResult(response);
      setPhase("review");
    } catch {
      setError(copy.answerAll);
    } finally {
      submittingRef.current = false;
      setPending(false);
      setRemaining(null);
    }
  }, [answers, copy.answerAll, locale, quiz.slug]);

  useEffect(() => {
    if (phase !== "running" || remaining === null) return;
    if (remaining <= 0) {
      void submit();
      return;
    }
    const timer = window.setTimeout(() => setRemaining((value) => (value === null ? null : value - 1)), 1000);
    return () => window.clearTimeout(timer);
  }, [phase, remaining, submit]);

  function start() {
    setPhase("running");
    setCurrent(0);
    setAnswers(quiz.questions.map(() => null));
    setResult(null);
    setError(null);
    setRemaining(quiz.durationMinutes ? quiz.durationMinutes * 60 : null);
  }

  const resultsById = useMemo(() => {
    const map = new Map<string, { correctIndex: number; explanation: string }>();
    for (const item of result?.results ?? []) {
      map.set(item.id, {
        correctIndex: item.correctIndex,
        explanation: item.explanation[locale as Locale] ?? item.explanation.uz,
      });
    }
    return map;
  }, [result]);

  if (phase === "intro") {
    return (
      <div className="surface-card p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <Badge tone="brand">
            {quiz.questions.length} {copy.questionsCount}
          </Badge>
          <Badge tone="outline">{copy.graded}</Badge>
        </div>
        <h1 className="mt-4 text-2xl font-semibold text-ink">{quiz.title}</h1>
        <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{quiz.description}</p>

        <dl className="mt-6 grid max-w-md grid-cols-2 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-line bg-canvas/60 p-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">{copy.graded}</dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink">{quiz.questions.length} × MCQ</dd>
          </div>
          <div className="rounded-2xl border border-line bg-canvas/60 p-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">{copy.passMark}</dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink">{quiz.passPercent}%</dd>
          </div>
          <div className="rounded-2xl border border-line bg-canvas/60 p-3">
            <dt className="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-muted">
              <Clock className="mr-1 inline h-3 w-3" />
            </dt>
            <dd className="mt-1 text-[13px] font-semibold text-ink">
              {quiz.durationMinutes ? `${quiz.durationMinutes} min` : copy.noTimeLimit}
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button type="button" onClick={start} className={buttonStyles({ size: "lg" })}>
            <Flag className="h-4 w-4" />
            {copy.startTest}
          </button>
          <Link href={`/${locale}/tests`} className={buttonStyles({ size: "lg", variant: "secondary" })}>
            <ArrowLeft className="h-4 w-4" />
            {copy.backToTests}
          </Link>
        </div>
        {!signedIn ? <p className="mt-4 text-[12px] text-muted">{copy.attemptGuest}</p> : null}
      </div>
    );
  }

  if (phase === "review" && result) {
    const score = result.score ?? 0;
    const total = result.total ?? quiz.questions.length;
    const percentage = Math.round((score / Math.max(1, total)) * 100);
    const passed = percentage >= quiz.passPercent;

    return (
      <div className="flex flex-col gap-6">
        <div className="surface-card overflow-hidden">
          <div className="relative border-b border-line bg-gradient-to-br from-brand-soft via-surface to-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-5">
              <div>
                <p className="eyebrow">{copy.score}</p>
                <p className="mt-2 font-display text-5xl font-semibold text-ink">
                  {percentage}
                  <span className="text-2xl text-muted">%</span>
                </p>
                <p className="mt-2 text-[13.5px] text-muted">
                  {copy.scoreOf.replace("{score}", String(score)).replace("{total}", String(total))}
                </p>
              </div>
              <Badge tone={passed ? "success" : "warning"} className="px-3 py-1.5 text-[12px]">
                {passed ? <CheckCircle2 className="h-3.5 w-3.5" /> : <CircleAlert className="h-3.5 w-3.5" />}
                {passed ? copy.passed : copy.needsPractice}
              </Badge>
            </div>
            <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-elevated">
              <div
                className={cn("h-full rounded-full transition-all", passed ? "bg-emerald-500" : "bg-amber-500")}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-3 p-5">
            <button type="button" onClick={start} className={buttonStyles({ variant: "secondary", size: "sm" })}>
              <RotateCcw className="h-3.5 w-3.5" />
              {copy.retake}
            </button>
            <Link href={`/${locale}/tests`} className={buttonStyles({ variant: "ghost", size: "sm" })}>
              {copy.backToTests}
            </Link>
            <span className="ml-auto text-[12px] text-muted">
              {result.saved ? copy.attemptSaved : copy.attemptGuest}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-ink">
            <Sparkles className="h-4 w-4 text-brand" />
            {copy.review}
          </h2>
          {quiz.questions.map((item, index) => {
            const chosen = answers[index];
            const truth = resultsById.get(item.id);
            const correct = truth ? chosen === truth.correctIndex : false;
            return (
              <div key={item.id} className="surface-card p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[14px] font-semibold leading-snug text-ink">
                    <span className="mr-2 text-muted">{index + 1}.</span>
                    {item.prompt}
                  </p>
                  <span
                    className={cn(
                      "inline-flex shrink-0 items-center gap-1 text-[11.5px] font-semibold",
                      correct ? "text-emerald-600 dark:text-emerald-400" : "text-red-600 dark:text-red-400",
                    )}
                  >
                    {correct ? <CheckCircle2 className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
                    {correct ? copy.correct : copy.incorrect}
                  </span>
                </div>
                <div className="mt-3 space-y-1.5">
                  {item.options.map((option, optionIndex) => {
                    const isChosen = chosen === optionIndex;
                    const isTruth = truth?.correctIndex === optionIndex;
                    return (
                      <p
                        key={optionIndex}
                        className={cn(
                          "rounded-xl border px-3 py-2 text-[12.5px]",
                          isTruth
                            ? "border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-800 dark:text-emerald-300"
                            : isChosen
                              ? "border-red-500/30 bg-red-500/10 text-red-800 dark:text-red-300"
                              : "border-line text-muted",
                        )}
                      >
                        {isTruth ? `${copy.correctAnswer}: ` : isChosen ? `${copy.yourAnswer}: ` : ""}
                        {option}
                      </p>
                    );
                  })}
                </div>
                {truth?.explanation ? (
                  <p className="mt-3 rounded-xl bg-elevated/70 px-3 py-2 text-[12px] leading-relaxed text-ink/75">
                    <span className="font-semibold">{copy.explanation}: </span>
                    {truth.explanation}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="surface-card p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <div>
          <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-brand">
            {copy.questionOf
              .replace("{current}", String(current + 1))
              .replace("{total}", String(quiz.questions.length))}
          </p>
          <p className="mt-1 text-[12px] text-muted">
            {answeredCount}/{quiz.questions.length} answered
          </p>
        </div>
        {remaining !== null ? (
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[12.5px] font-semibold",
              remaining < 60
                ? "border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400"
                : "border-line bg-elevated text-ink/70",
            )}
          >
            <Clock className="h-3.5 w-3.5" />
            {formatTime(remaining)}
          </span>
        ) : null}
      </div>

      <div className="mt-2 flex gap-1.5 pt-3">
        {quiz.questions.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCurrent(index)}
            aria-label={`Question ${index + 1}`}
            className={cn(
              "h-1.5 flex-1 rounded-full transition",
              index === current ? "bg-brand" : answers[index] !== null ? "bg-brand/40" : "bg-elevated",
            )}
          />
        ))}
      </div>

      <div className="mt-6">
        <p className="text-[15.5px] font-semibold leading-relaxed text-ink">{question.prompt}</p>
        <div className="mt-4 grid gap-2.5">
          {question.options.map((option, optionIndex) => {
            const selected = answers[current] === optionIndex;
            return (
              <button
                key={optionIndex}
                type="button"
                onClick={() =>
                  setAnswers((values) => values.map((value, index) => (index === current ? optionIndex : value)))
                }
                aria-pressed={selected}
                className={cn(
                  "flex items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[13.5px] transition",
                  selected
                    ? "border-brand bg-brand-soft font-semibold text-brand"
                    : "border-line bg-canvas/50 text-ink/80 hover:border-brand/40 hover:bg-surface",
                )}
              >
                <span
                  className={cn(
                    "grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[11px] font-bold",
                    selected ? "border-brand bg-brand text-brand-ink" : "border-line text-muted",
                  )}
                >
                  {String.fromCharCode(65 + optionIndex)}
                </span>
                {option}
              </button>
            );
          })}
        </div>
      </div>

      {error ? (
        <p role="alert" className="mt-4 rounded-xl border border-red-500/25 bg-red-500/10 px-3 py-2 text-[12.5px] text-red-700 dark:text-red-300">
          {error}
        </p>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <button
          type="button"
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
          disabled={current === 0}
          className={buttonStyles({ variant: "ghost", size: "sm" })}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {copy.previous}
        </button>
        {current < quiz.questions.length - 1 ? (
          <button type="button" onClick={() => setCurrent((value) => value + 1)} className={buttonStyles({ size: "sm" })}>
            {copy.next}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <button type="button" onClick={() => void submit()} disabled={pending} className={buttonStyles({ size: "sm" })}>
            {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Flag className="h-3.5 w-3.5" />}
            {pending ? copy.submitting : copy.finish}
          </button>
        )}
      </div>

      {!allAnswered && pending ? <p className="mt-2 text-[11.5px] text-muted">{copy.answerAll}</p> : null}
    </div>
  );
}
