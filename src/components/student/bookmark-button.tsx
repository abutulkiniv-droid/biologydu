"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Bookmark, BookmarkCheck, Loader2 } from "lucide-react";
import { toggleBookmarkAction } from "@/lib/student/actions";
import { cn } from "@/lib/utils";

export function BookmarkButton({
  bookSlug,
  initialSaved,
  locale,
  labels,
  className,
}: {
  bookSlug: string;
  initialSaved: boolean;
  locale: string;
  labels: {
    add: string;
    remove: string;
    saved: string;
    removed: string;
    signIn: string;
  };
  className?: string;
}) {
  const [saved, setSaved] = useState(initialSaved);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();

  function onClick() {
    startTransition(async () => {
      const result = await toggleBookmarkAction(bookSlug, locale);
      if (result.ok) {
        setSaved(Boolean(result.saved));
        setMessage(result.saved ? labels.saved : labels.removed);
        setTimeout(() => setMessage(null), 2600);
        return;
      }
      if (result.error === "auth") {
        router.push(`/${locale}/login?next=${encodeURIComponent(pathname)}`);
        return;
      }
      setMessage(labels.signIn);
      setTimeout(() => setMessage(null), 2600);
    });
  }

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <button
        type="button"
        onClick={onClick}
        disabled={pending}
        aria-pressed={saved}
        className={cn(
          "inline-flex h-11 items-center justify-center gap-2 rounded-full border px-5 text-sm font-semibold transition disabled:opacity-60",
          saved
            ? "border-brand/40 bg-brand-soft text-brand"
            : "border-line bg-surface text-ink/80 hover:border-brand/40 hover:text-brand",
        )}
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : saved ? (
          <BookmarkCheck className="h-4 w-4" />
        ) : (
          <Bookmark className="h-4 w-4" />
        )}
        {saved ? labels.remove : labels.add}
      </button>
      <p className="min-h-[16px] text-[11.5px] font-medium text-muted" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
