import Link from "next/link";
import { ArrowUpRight, FileText, Languages } from "lucide-react";
import { Badge, statusTone } from "@/components/ui/badge";
import { BookCover } from "@/components/content/book-cover";
import { getCategory } from "@/data/grades";
import type { Book } from "@/lib/content/types";
import { pick } from "@/lib/content/types";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { languageLabel } from "@/i18n/language-label";
import type { Locale } from "@/i18n/types";

export function BookCard({ book, locale, dict }: { book: Book; locale: Locale; dict: Dictionary }) {
  const category = getCategory(book.categoryId);
  const statusLabel = dict.status[book.status];

  return (
    <article className="group surface-card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-lift">
      <Link href={`/${locale}/library/${book.slug}`} className="block p-3">
        <BookCover book={book} locale={locale} />
      </Link>
      <div className="flex flex-1 flex-col p-4 pt-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-muted">
            {category ? pick(category.name, locale) : ""}
          </span>
          <Badge tone={statusTone(book.status)}>{statusLabel}</Badge>
        </div>
        <h3 className="mt-2 line-clamp-2 text-[14.5px] font-semibold leading-snug text-ink">
          <Link href={`/${locale}/library/${book.slug}`} className="hover:text-brand">
            {pick(book.title, locale)}
          </Link>
        </h3>
        <div className="mt-3 flex items-center gap-3 text-[11px] text-muted">
          <span className="inline-flex items-center gap-1">
            <Languages className="h-3.5 w-3.5" />
            {book.languages.map((language) => languageLabel(dict, language)).join(" · ")}
          </span>
          <span className="inline-flex items-center gap-1">
            <FileText className="h-3.5 w-3.5" />
            {book.pdfPath ? "PDF" : dict.library.pdfUnavailable}
          </span>
        </div>
        <Link
          href={`/${locale}/library/${book.slug}`}
          className="mt-auto inline-flex items-center gap-1 pt-4 text-[12.5px] font-semibold text-brand"
        >
          {dict.library.openDetails}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
