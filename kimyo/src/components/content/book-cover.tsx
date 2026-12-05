import { BookPattern } from "@/components/brand/illustrations";
import { coverPalette } from "@/components/content/palette";
import { getCategory } from "@/data/grades";
import type { Book } from "@/lib/content/types";
import type { Locale } from "@/i18n/types";
import { pick } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function BookCover({
  book,
  locale,
  className,
  compact = false,
}: {
  book: Book;
  locale: Locale;
  className?: string;
  compact?: boolean;
}) {
  const category = getCategory(book.categoryId);
  const categoryName = category ? pick(category.name, locale) : "";
  const title = pick(book.title, locale);

  return (
    <div
      className={cn(
        "relative isolate flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-2xl border border-black/10 bg-gradient-to-br p-4 text-white shadow-card",
        coverPalette(book.palette),
        className,
      )}
    >
      <BookPattern />
      <div className="relative flex items-center justify-between">
        <span className="rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] backdrop-blur">
          {locale === "en" ? `Grade ${book.grade}` : locale === "ru" ? `${book.grade} класс` : `${book.grade}-sinf`}
        </span>
        <span className="h-2 w-2 rounded-full bg-white/70" aria-hidden="true" />
      </div>
      <div className="relative">
        {!compact && categoryName ? (
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">{categoryName}</p>
        ) : null}
        <p className={cn("mt-1.5 font-display font-semibold leading-snug", compact ? "line-clamp-4 text-[13px]" : "line-clamp-3 text-[15px]")}>
          {title}
        </p>
        <div className="mt-3 h-px w-10 bg-white/40" />
      </div>
    </div>
  );
}
