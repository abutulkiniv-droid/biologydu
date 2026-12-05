"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { Check, Monitor, Moon, Sun, Trash2 } from "lucide-react";
import { localeMeta, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function AppearanceSettings({
  locale,
  labels,
}: {
  locale: Locale;
  labels: {
    appearance: string;
    appearanceText: string;
    languageTitle: string;
    languageText: string;
    light: string;
    dark: string;
    system: string;
    privacyTitle: string;
    privacyText: string;
    clearLocal: string;
    clearLocalText: string;
    cleared: string;
  };
}) {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [cleared, setCleared] = useState(false);
  const pathname = usePathname();

  useEffect(() => setMounted(true), []);

  const activeTheme = mounted ? theme : undefined;

  function languageHref(next: Locale) {
    const segments = pathname.split("/");
    segments[1] = next;
    return segments.join("/") || `/${next}`;
  }

  function clearLocal() {
    try {
      window.localStorage.removeItem("biology-search-history");
      window.localStorage.removeItem("biology-theme");
    } catch {
      // Storage may be unavailable; nothing else to clear.
    }
    setTheme("system");
    setCleared(true);
    setTimeout(() => setCleared(false), 3000);
  }

  const themeOptions = [
    { value: "light", label: labels.light, icon: Sun },
    { value: "dark", label: labels.dark, icon: Moon },
    { value: "system", label: labels.system, icon: Monitor },
  ] as const;

  return (
    <div className="flex flex-col gap-5">
      <div className="surface-card p-6">
        <h2 className="text-[14px] font-semibold text-ink">{labels.appearance}</h2>
        <p className="mt-1 text-[12px] text-muted">{labels.appearanceText}</p>
        <div className="mt-4 grid grid-cols-3 gap-2">
          {themeOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              onClick={() => setTheme(option.value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-2xl border px-3 py-4 text-[12px] font-semibold transition",
                activeTheme === option.value
                  ? "border-brand/40 bg-brand-soft text-brand"
                  : "border-line bg-canvas/50 text-muted hover:border-brand/30 hover:text-ink",
              )}
              aria-pressed={activeTheme === option.value}
            >
              <option.icon className="h-4 w-4" />
              {option.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-muted">
          {mounted ? `${labels.appearance}: ${resolvedTheme ?? activeTheme ?? labels.system}` : ""}
        </p>
      </div>

      <div className="surface-card p-6">
        <h2 className="text-[14px] font-semibold text-ink">{labels.languageTitle}</h2>
        <p className="mt-1 text-[12px] text-muted">{labels.languageText}</p>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {locales.map((option) => (
            <Link
              key={option}
              href={languageHref(option)}
              hrefLang={localeMeta[option].htmlLang}
              className={cn(
                "flex items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-[12.5px] font-semibold transition",
                option === locale
                  ? "border-brand/40 bg-brand-soft text-brand"
                  : "border-line bg-canvas/50 text-muted hover:border-brand/30 hover:text-ink",
              )}
            >
              <span>
                {localeMeta[option].flag} {localeMeta[option].label}
              </span>
              {option === locale ? <Check className="h-4 w-4" /> : null}
            </Link>
          ))}
        </div>
      </div>

      <div className="rounded-3xl border border-dashed border-line p-6">
        <h2 className="text-[13px] font-semibold text-ink">{labels.privacyTitle}</h2>
        <p className="mt-1 text-[11.5px] leading-relaxed text-muted">{labels.privacyText}</p>
        <div className="mt-4 rounded-2xl bg-canvas/60 p-4">
          <p className="text-[12px] font-semibold text-ink">{labels.clearLocal}</p>
          <p className="mt-0.5 text-[11.5px] text-muted">{labels.clearLocalText}</p>
          <button
            type="button"
            onClick={clearLocal}
            className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 text-[11.5px] font-semibold text-muted transition hover:border-red-400/40 hover:text-red-600"
          >
            <Trash2 className="h-3.5 w-3.5" />
            {labels.clearLocal}
          </button>
          {cleared ? (
            <p className="mt-2 text-[11px] font-medium text-emerald-600 dark:text-emerald-400" role="status">
              {labels.cleared}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
