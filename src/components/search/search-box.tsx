"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { History, Search, Trash2 } from "lucide-react";
import { buttonStyles } from "@/components/ui/button";

const STORAGE_KEY = "biology-search-history";

export function SearchBox({
  locale,
  initialQuery,
  labels,
}: {
  locale: string;
  initialQuery: string;
  labels: { placeholder: string; recent: string; clear: string; search: string; example: string };
}) {
  const [history, setHistory] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed.filter((item) => typeof item === "string").slice(0, 6));
      }
    } catch {
      setHistory([]);
    }
  }, []);

  function remember(value: string) {
    const clean = value.trim();
    if (!clean) return;
    const next = [clean, ...history.filter((item) => item.toLowerCase() !== clean.toLowerCase())].slice(0, 6);
    setHistory(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage can be unavailable in private mode; search still works.
    }
  }

  function clear() {
    setHistory([]);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }

  return (
    <div>
      <form
        method="get"
        action={`/${locale}/search`}
        onSubmit={(event) => {
          const value = new FormData(event.currentTarget).get("q");
          remember(String(value ?? ""));
        }}
        className="flex items-center gap-2 rounded-full border border-line bg-surface p-1.5 shadow-card"
      >
        <Search className="ml-3 h-4 w-4 shrink-0 text-muted" />
        <input
          type="search"
          name="q"
          defaultValue={initialQuery}
          placeholder={labels.placeholder}
          className="h-10 min-w-0 flex-1 bg-transparent text-sm text-ink placeholder:text-muted/80 focus:outline-none"
          aria-label={labels.search}
        />
        <button type="submit" className={buttonStyles({ size: "sm", className: "shrink-0" })}>
          {labels.search}
        </button>
      </form>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-muted">
          <History className="h-3.5 w-3.5" />
          {labels.recent}
        </span>
        {history.length ? (
          <>
            {history.map((item) => (
              <Link
                key={item}
                href={`/${locale}/search?q=${encodeURIComponent(item)}`}
                className="rounded-full border border-line bg-surface px-3 py-1.5 text-[11.5px] font-medium text-muted transition hover:border-brand/40 hover:text-brand"
              >
                {item}
              </Link>
            ))}
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-semibold text-muted transition hover:text-red-600"
            >
              <Trash2 className="h-3 w-3" />
              {labels.clear}
            </button>
          </>
        ) : (
          <span className="text-[11.5px] text-muted">{labels.example}</span>
        )}
      </div>
    </div>
  );
}
