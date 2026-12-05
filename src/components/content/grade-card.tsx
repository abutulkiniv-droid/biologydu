import Link from "next/link";
import { ArrowUpRight, BookOpen, FlaskConical, NotebookPen } from "lucide-react";
import type { GradeInfo } from "@/lib/content/types";
import { pick } from "@/lib/content/types";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function GradeCard({
  grade,
  locale,
  dict,
  books,
  lessons,
  tests,
  className,
}: {
  grade: GradeInfo;
  locale: Locale;
  dict: Dictionary;
  books: number;
  lessons: number;
  tests: number;
  className?: string;
}) {
  return (
    <Link
      href={`/${locale}/grades/${grade.grade}`}
      className={cn(
        "group surface-card relative flex h-full flex-col overflow-hidden p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-lift",
        className,
      )}
    >
      <div className="pointer-events-none absolute -right-8 -top-10 font-display text-[110px] font-semibold leading-none text-brand/[0.06]">
        {grade.grade}
      </div>
      <div className="relative">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-soft font-display text-base font-bold text-brand">
          {grade.grade}
        </span>
        <h3 className="mt-4 text-lg font-semibold text-ink">{pick(grade.name, locale)}</h3>
        <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-muted">{pick(grade.focus, locale)}</p>
      </div>
      <div className="relative mt-5 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
        <div>
          <p className="inline-flex items-center gap-1 text-[11px] text-muted">
            <BookOpen className="h-3 w-3" /> {dict.grades.books}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{books}</p>
        </div>
        <div>
          <p className="inline-flex items-center gap-1 text-[11px] text-muted">
            <NotebookPen className="h-3 w-3" /> {dict.grades.lessons}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{lessons}</p>
        </div>
        <div>
          <p className="inline-flex items-center gap-1 text-[11px] text-muted">
            <FlaskConical className="h-3 w-3" /> {dict.grades.tests}
          </p>
          <p className="mt-1 text-sm font-semibold text-ink">{tests}</p>
        </div>
      </div>
      <span className="relative mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-brand">
        {dict.grades.open}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </Link>
  );
}
