"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ labelLight, labelDark }: { labelLight: string; labelDark: string }) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="focus-ring relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink/80 transition hover:border-brand/40 hover:text-brand"
      aria-label={isDark ? labelLight : labelDark}
      title={isDark ? labelLight : labelDark}
    >
      <Sun className={`h-[18px] w-[18px] transition-all duration-300 ${isDark ? "scale-0 opacity-0" : "scale-100 opacity-100"}`} />
      <Moon className={`absolute h-[18px] w-[18px] transition-all duration-300 ${isDark ? "scale-100 opacity-100" : "scale-0 opacity-0"}`} />
    </button>
  );
}
