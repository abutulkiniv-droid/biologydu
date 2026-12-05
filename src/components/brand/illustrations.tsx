import { cn } from "@/lib/utils";

export function HeroArt({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)} aria-hidden="true">
      <div className="absolute inset-6 rounded-full bg-brand/10 blur-3xl" />
      <svg viewBox="0 0 560 560" className="relative h-full w-full">
        <defs>
          <linearGradient id="heroLeaf" x1="120" y1="440" x2="430" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgb(var(--brand))" />
            <stop offset="1" stopColor="rgb(var(--accent))" />
          </linearGradient>
          <linearGradient id="heroCell" x1="180" y1="380" x2="430" y2="180" gradientUnits="userSpaceOnUse">
            <stop stopColor="rgb(var(--surface))" />
            <stop offset="1" stopColor="rgb(var(--elevated))" />
          </linearGradient>
          <radialGradient id="heroNucleus" cx="0.4" cy="0.35" r="0.8">
            <stop stopColor="rgb(var(--brand))" stopOpacity="0.9" />
            <stop offset="1" stopColor="rgb(var(--brand-strong))" stopOpacity="0.9" />
          </radialGradient>
          <linearGradient id="heroHelix" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="rgb(var(--brand))" />
            <stop offset="1" stopColor="rgb(var(--accent))" />
          </linearGradient>
        </defs>

        {/* soft orbit rings */}
        <circle cx="290" cy="280" r="222" fill="none" stroke="rgb(var(--brand))" strokeOpacity="0.13" strokeDasharray="4 10" />
        <circle cx="290" cy="280" r="178" fill="none" stroke="rgb(var(--brand))" strokeOpacity="0.1" />

        {/* large leaf */}
        <g className="animate-float" style={{ transformOrigin: "300px 250px" }}>
          <path
            d="M402 92c-118 12-213 60-241 142-20 59 8 119 61 136 51 17 108-6 139-64 39-73 40-148 41-214Z"
            fill="url(#heroLeaf)"
            opacity="0.95"
          />
          <path
            d="M185 342c66-104 133-170 204-224"
            stroke="rgb(var(--brand-ink))"
            strokeOpacity="0.5"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path d="M252 246c-3-34-2-60 3-86M296 197c-2-27 1-48 7-68M221 296c-20-6-38-11-54-21M316 170c12-10 25-18 40-24" stroke="rgb(var(--brand-ink))" strokeOpacity="0.35" strokeWidth="2.4" strokeLinecap="round" fill="none" />
        </g>

        {/* cell illustration */}
        <g>
          <circle cx="292" cy="345" r="118" fill="url(#heroCell)" stroke="rgb(var(--brand))" strokeOpacity="0.28" strokeWidth="2" />
          <circle cx="292" cy="345" r="118" fill="none" stroke="rgb(var(--brand))" strokeOpacity="0.12" strokeWidth="14" />
          <circle cx="282" cy="338" r="38" fill="url(#heroNucleus)" opacity="0.92" />
          <circle cx="294" cy="326" r="10" fill="rgb(var(--brand-ink))" opacity="0.35" />
          <ellipse cx="234" cy="392" rx="21" ry="11" transform="rotate(-28 234 392)" fill="rgb(var(--brand))" opacity="0.5" />
          <ellipse cx="345" cy="300" rx="17" ry="9" transform="rotate(24 345 300)" fill="rgb(var(--accent))" opacity="0.9" />
          <circle cx="344" cy="392" r="9" fill="rgb(var(--brand))" opacity="0.35" />
          <circle cx="240" cy="300" r="6" fill="rgb(var(--accent))" opacity="0.8" />
          <circle cx="316" cy="424" r="6" fill="rgb(var(--brand))" opacity="0.4" />
        </g>

        {/* DNA helix */}
        <g transform="translate(438 300) rotate(18)">
          <path d="M0 0c26 22 26 46 0 68s-26 46 0 68 26 46 0 68" stroke="url(#heroHelix)" strokeWidth="4" fill="none" strokeLinecap="round" />
          <path d="M44 0c-26 22-26 46 0 68s26 46 0 68 26 46 0 68" stroke="url(#heroHelix)" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.55" />
          {[10, 24, 38, 52, 66, 80, 94, 108, 122].map((y, i) => (
            <line key={y} x1="4" y1={y} x2="40" y2={y + (i % 2 === 0 ? 8 : -8)} stroke="rgb(var(--brand))" strokeOpacity="0.4" strokeWidth="2" />
          ))}
        </g>

        {/* floating dots and labels */}
        <g fill="rgb(var(--brand))">
          <circle cx="116" cy="128" r="7" opacity="0.5" />
          <circle cx="150" cy="88" r="3.5" opacity="0.35" />
          <circle cx="470" cy="132" r="5" opacity="0.4" />
          <circle cx="106" cy="300" r="4" opacity="0.35" />
          <circle cx="430" cy="470" r="6" opacity="0.3" />
        </g>
        <g className="animate-pulse-soft">
          <rect x="72" y="196" width="94" height="34" rx="17" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
          <text x="119" y="217" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgb(var(--brand))" fontFamily="var(--font-sans)" letterSpacing="1.5">
            DNA
          </text>
          <rect x="392" y="422" width="106" height="34" rx="17" fill="rgb(var(--surface))" stroke="rgb(var(--line))" />
          <text x="445" y="443" textAnchor="middle" fontSize="11" fontWeight="600" fill="rgb(var(--brand))" fontFamily="var(--font-sans)" letterSpacing="1.5">
            CELL
          </text>
        </g>
      </svg>
    </div>
  );
}

export function BookPattern({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 320" className={cn("absolute inset-0 h-full w-full", className)} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <circle cx="196" cy="52" r="76" fill="white" opacity="0.07" />
      <circle cx="196" cy="52" r="46" fill="none" stroke="white" strokeOpacity="0.16" strokeWidth="1.5" />
      <path d="M18 300c58-58 96-124 132-210" stroke="white" strokeOpacity="0.2" strokeWidth="1.5" fill="none" />
      <path d="M58 246c-16-2-30-8-42-18M92 206c-14-6-26-15-35-27M126 158c-11-9-19-20-24-34M156 104c-6-11-8-22-7-34" stroke="white" strokeOpacity="0.22" strokeWidth="1.2" fill="none" />
      <path d="M170 250c-4-18 2-34 18-46 14-10 30-12 46-6-2 18-10 32-24 42-12 9-25 12-40 10Z" fill="white" opacity="0.1" />
      <path d="M40 78c22-10 42-9 60 4 15 11 23 26 24 46-22 6-41 2-56-11-13-11-22-24-28-39Z" fill="white" opacity="0.08" />
    </svg>
  );
}
