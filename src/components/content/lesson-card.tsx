import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock, Layers } from "lucide-react";
import type { Lesson } from "@/lib/content/types";
import { pick } from "@/lib/content/types";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function LessonCard({
  lesson,
  locale,
  dict,
  completed = false,
  className,
}: {
  lesson: Lesson;
  locale: Locale;
  dict: Dictionary;
  completed?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={`/${locale}/lessons/${lesson.slug}`}
      className={cn(
        "group surface-card flex h-full flex-col gap-3 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lift",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-[11px] font-semibold text-brand">
          {locale === "en" ? `Grade ${lesson.grade}` : locale === "ru" ? `${lesson.grade} класс` : `${lesson.grade}-sinf`}
        </span>
        {completed ? (
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {dict.lessons.completed}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 text-[11px] text-muted">
            <Clock className="h-3.5 w-3.5" />
            {lesson.durationMinutes} {dict.common.minutes}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-[16px] font-semibold leading-snug text-ink group-hover:text-brand">
          {pick(lesson.title, locale)}
        </h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted">{pick(lesson.summary, locale)}</p>
      </div>
      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] text-muted">
          <Layers className="h-3.5 w-3.5" />
          {lesson.sections.length} {dict.lessons.sectionLabel.toLowerCase()} · {lesson.quiz.length} {dict.common.questions}
        </span>
        <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-brand">
          {dict.lessons.readLesson}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
