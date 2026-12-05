import Link from "next/link";
import { cn } from "@/lib/utils";

export function LeafMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={cn("h-9 w-9", className)}>
      <defs>
        <linearGradient id="leafmark" x1="8" y1="42" x2="42" y2="6" gradientUnits="userSpaceOnUse">
          <stop stopColor="rgb(var(--brand-strong))" />
          <stop offset="1" stopColor="rgb(var(--accent))" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="14" fill="url(#leafmark)" opacity="0.16" />
      <path
        d="M36.5 11.5c-9.4.5-17.1 3.9-20.4 10.2-2.2 4.2-1.4 9 2.1 11.6 3.3 2.5 8 2.1 11.1-1.1 4.2-4.3 6-12.1 7.2-20.7Z"
        fill="url(#leafmark)"
      />
      <path d="M13.5 36.5c4.2-9.2 9.3-15.1 16.5-19.2" stroke="rgb(var(--brand-strong))" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.65" />
      <circle cx="33" cy="34" r="3" fill="rgb(var(--brand))" opacity="0.5" />
      <circle cx="39" cy="27" r="1.6" fill="rgb(var(--accent))" />
    </svg>
  );
}

export function LogoLink({ href, label, className }: { href: string; label: string; className?: string }) {
  return (
    <Link href={href} className={cn("group inline-flex items-center gap-2.5", className)} aria-label={label}>
      <span className="transition-transform duration-300 group-hover:-rotate-6">
        <LeafMark />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-semibold tracking-tight text-ink">{label}</span>
        <span className="mt-1 hidden text-[9.5px] font-semibold uppercase tracking-[0.28em] text-muted sm:block">
          Chemistry · 7–11
        </span>
      </span>
    </Link>
  );
}
