"use client";

import { useState, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CheckCircle2, Circle, Loader2 } from "lucide-react";
import { setLessonProgressAction } from "@/lib/student/actions";
import { cn } from "@/lib/utils";

export function LessonProgressButton({
  lessonSlug,
  locale,
  initialCompleted,
  labels,
}: {
  lessonSlug: string;
  locale: string;
  initialCompleted: boolean;
  labels: { complete: string; incomplete: string; saved: string; signIn: string };
}) {
  const [completed, setCompleted] = useState(initialCompleted);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();

  function toggle() {
    startTransition(async () => {
      const next = !completed;
      const result = await setLessonProgressAction(lessonSlug, next, locale);
      if (result.ok) {
        setCompleted(next);
        setMessage(labels.saved);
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
    <div>
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        className={cn(
          "inline-flex w-full items-center justify-center gap-2 rounded-full border px-5 py-3 text-[13px] font-semibold transition disabled:opacity-60",
          completed
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
            : "border-line bg-surface text-ink/80 hover:border-brand/40 hover:text-brand",
        )}
      >
        {pending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : completed ? (
          <CheckCircle2 className="h-4 w-4" />
        ) : (
          <Circle className="h-4 w-4" />
        )}
        {completed ? labels.incomplete : labels.complete}
      </button>
      <p className="mt-2 min-h-[16px] text-center text-[11.5px] text-muted" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
