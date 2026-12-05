import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHero({
  eyebrow,
  title,
  text,
  children,
  className,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-line/70 bg-surface/50", className)}>
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="container-page relative py-12 sm:py-16">
        <div className="max-w-3xl">
          {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-[3.1rem]">
            {title}
          </h1>
          {text ? <p className="mt-4 max-w-2xl text-[15.5px] leading-relaxed text-muted">{text}</p> : null}
          {children ? <div className="mt-7">{children}</div> : null}
        </div>
      </div>
    </section>
  );
}
