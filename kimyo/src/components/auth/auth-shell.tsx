import Link from "next/link";
import type { ReactNode } from "react";
import { LeafMark } from "@/components/brand/logo";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  className,
}: {
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className="relative overflow-hidden">
      <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-page relative grid min-h-[calc(100vh-68px)] items-center gap-12 py-14 lg:grid-cols-[1fr_480px]">
        <div className="hidden max-w-lg lg:block">
          <LeafMark className="h-12 w-12" />
          <h2 className="mt-6 font-display text-4xl font-semibold leading-tight text-ink">
            Chemistry Academy
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            A free, multilingual learning space for chemistry students in Uzbekistan. Save books, follow lessons, take
            quizzes and keep every result in one place.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { value: "100", label: "planned books" },
              { value: "7–11", label: "grades" },
              { value: "3", label: "languages" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-line bg-surface/80 p-4">
                <p className="font-display text-2xl font-semibold text-ink">{item.value}</p>
                <p className="mt-1 text-[11px] font-medium uppercase tracking-[0.1em] text-muted">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={cn("surface-card w-full p-6 sm:p-8", className)}>
          <h1 className="text-2xl font-semibold tracking-tight text-ink">{title}</h1>
          {subtitle ? <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{subtitle}</p> : null}
          <div className="mt-6">{children}</div>
          {footer ? <div className="mt-6 border-t border-line pt-5 text-[13px] text-muted">{footer}</div> : null}
        </div>
      </div>
    </div>
  );
}

export function SetupNotice({
  locale,
  dict,
}: {
  locale: string;
  dict: { title: string; text: string; step1: string; step2: string; step3: string; supabaseCta: string };
}) {
  return (
    <div className="rounded-2xl border border-dashed border-brand/30 bg-brand-soft/50 p-5">
      <p className="text-[13px] font-semibold text-ink">{dict.title}</p>
      <p className="mt-2 text-[12px] leading-relaxed text-muted">{dict.text}</p>
      <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[12px] leading-relaxed text-ink/80">
        <li>{dict.step1}</li>
        <li>{dict.step2}</li>
        <li>{dict.step3}</li>
      </ol>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href="https://supabase.com/dashboard/sign-up"
          target="_blank"
          rel="noreferrer"
          className={buttonStyles({ size: "sm" })}
        >
          {dict.supabaseCta}
        </a>
        <Link href={`/${locale}/about`} className="text-[12px] font-semibold text-brand">
          Chemistry Academy →
        </Link>
      </div>
    </div>
  );
}
