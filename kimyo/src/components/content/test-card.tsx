import Link from "next/link";
import { ArrowRight, Clock, HelpCircle, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Quiz } from "@/lib/content/types";
import { pick } from "@/lib/content/types";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";

export function TestCard({
  quiz,
  locale,
  dict,
}: {
  quiz: Quiz;
  locale: Locale;
  dict: Dictionary;
}) {
  return (
    <Link
      href={`/${locale}/tests/${quiz.slug}`}
      className="group surface-card flex h-full flex-col p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lift"
    >
      <div className="flex items-center justify-between gap-2">
        {quiz.grade ? (
          <Badge tone="brand">
            {locale === "en" ? `Grade ${quiz.grade}` : locale === "ru" ? `${quiz.grade} класс` : `${quiz.grade}-sinf`}
          </Badge>
        ) : (
          <Badge tone="outline">{dict.common.all}</Badge>
        )}
        {quiz.lessonSlug ? <Badge tone="outline">{dict.tests.lessonQuiz}</Badge> : null}
      </div>
      <h3 className="mt-3 text-[15.5px] font-semibold leading-snug text-ink group-hover:text-brand">
        {pick(quiz.title, locale)}
      </h3>
      <p className="mt-2 line-clamp-2 text-[12.5px] leading-relaxed text-muted">{pick(quiz.description, locale)}</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3.5 text-[11.5px] text-muted">
        <span className="inline-flex items-center gap-1">
          <HelpCircle className="h-3.5 w-3.5" />
          {quiz.questions.length} {dict.common.questions}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5" />
          {quiz.durationMinutes ? `${quiz.durationMinutes} ${dict.common.minutes}` : dict.tests.noTimeLimit}
        </span>
        <span className="inline-flex items-center gap-1">
          <Target className="h-3.5 w-3.5" />
          {quiz.passPercent}%
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-[12px] font-semibold text-brand">
          {dict.tests.startTest}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
