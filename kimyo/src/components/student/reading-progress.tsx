"use client";

import { useState, useTransition } from "react";
import { Check, Loader2 } from "lucide-react";
import { saveReadingProgressAction } from "@/lib/student/actions";
import { ProgressBar } from "@/components/ui/card";

export function ReadingProgressControl({
  bookSlug,
  locale,
  initial,
  labels,
}: {
  bookSlug: string;
  locale: string;
  initial: number;
  labels: { title: string; update: string; saved: string; signIn: string };
}) {
  const [value, setValue] = useState(Math.max(0, Math.min(100, initial)));
  const [message, setMessage] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function onSave() {
    startTransition(async () => {
      const result = await saveReadingProgressAction(bookSlug, value, locale);
      setMessage(
        result.ok ? labels.saved : result.error === "auth" ? labels.signIn : labels.saved,
      );
      setTimeout(() => setMessage(null), 3000);
    });
  }

  return (
    <div className="rounded-2xl border border-line bg-canvas/60 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[12px] font-semibold text-ink">{labels.title}</p>
        <span className="text-[12px] font-semibold text-brand">{value}%</span>
      </div>
      <ProgressBar value={value} className="mt-2.5" label={labels.title} />
      <div className="mt-3 flex items-center gap-3">
        <input
          type="range"
          min={0}
          max={100}
          step={5}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-elevated accent-emerald-600"
          aria-label={labels.title}
        />
        <button
          type="button"
          onClick={onSave}
          disabled={pending}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-brand px-4 text-[12px] font-semibold text-brand-ink disabled:opacity-60"
        >
          {pending ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />}
          {labels.update}
        </button>
      </div>
      <p className="mt-2 min-h-[15px] text-[11px] text-muted" role="status" aria-live="polite">
        {message}
      </p>
    </div>
  );
}
