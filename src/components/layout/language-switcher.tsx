"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Check, ChevronDown, Globe } from "lucide-react";
import { localeMeta, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function hrefFor(nextLocale: Locale) {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="focus-ring inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3 text-[12px] font-semibold text-ink/80 transition hover:border-brand/40 hover:text-brand"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
      >
        <Globe className="h-4 w-4" />
        <span>{localeMeta[locale].short}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open ? (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-lift animate-fade-in"
        >
          {locales.map((option) => (
            <Link
              key={option}
              href={hrefFor(option)}
              role="menuitem"
              onClick={() => setOpen(false)}
              className={cn(
                "flex items-center justify-between rounded-xl px-3 py-2.5 text-[13px] font-medium transition",
                option === locale ? "bg-brand-soft text-brand" : "text-ink/80 hover:bg-elevated",
              )}
              hrefLang={localeMeta[option].htmlLang}
            >
              <span className="flex items-center gap-2.5">
                <span aria-hidden="true" className="text-base leading-none">
                  {localeMeta[option].flag}
                </span>
                {localeMeta[option].label}
              </span>
              {option === locale ? <Check className="h-4 w-4" /> : null}
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function MobileLanguageLinks({
  locale,
  onNavigate,
}: {
  locale: Locale;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  function hrefFor(nextLocale: Locale) {
    const segments = pathname.split("/");
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }
  return (
    <div className="grid grid-cols-3 gap-2">
      {locales.map((option) => (
        <Link
          key={option}
          href={hrefFor(option)}
          onClick={onNavigate}
          className={cn(
            "flex flex-col items-center gap-1 rounded-2xl border px-2 py-3 text-[12px] font-semibold transition",
            option === locale ? "border-brand/30 bg-brand-soft text-brand" : "border-line text-muted hover:text-ink",
          )}
          hrefLang={localeMeta[option].htmlLang}
        >
          <span className="text-lg leading-none">{localeMeta[option].flag}</span>
          {localeMeta[option].label}
        </Link>
      ))}
    </div>
  );
}
