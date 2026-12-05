"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bookmark,
  ChevronDown,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  X,
} from "lucide-react";
import { LogoLink } from "@/components/brand/logo";
import { LanguageSwitcher, MobileLanguageLinks } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { ButtonLink, buttonStyles } from "@/components/ui/button";
import { logoutAction } from "@/lib/auth/actions";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";
import { cn, initials } from "@/lib/utils";

interface HeaderClientProps {
  locale: Locale;
  dict: Dictionary;
  user: { name: string; email: string } | null;
}

export function HeaderClient({ locale, dict, user }: HeaderClientProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const userRef = useRef<HTMLDivElement>(null);

  const base = `/${locale}`;
  const navItems = [
    { href: base, label: dict.nav.home, match: "exact" },
    { href: `${base}/library`, label: dict.nav.library },
    { href: `${base}/grades`, label: dict.nav.grades },
    { href: `${base}/lessons`, label: dict.nav.lessons },
    { href: `${base}/tests`, label: dict.nav.tests },
    { href: `${base}/dictionary`, label: dict.nav.dictionary },
  ];

  useEffect(() => {
    setMenuOpen(false);
    setUserOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (userRef.current && !userRef.current.contains(event.target as Node)) setUserOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setUserOpen(false);
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  function isActive(href: string, match?: string) {
    if (match === "exact") return pathname === href;
    return pathname.startsWith(href);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-canvas/85 backdrop-blur-xl">
      <div className="container-page flex h-[68px] items-center justify-between gap-4">
        <LogoLink href={base} label={dict.common.appName} />

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label={dict.nav.mainNav}>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "relative rounded-full px-3 py-2 text-[13px] font-medium transition",
                isActive(item.href, item.match)
                  ? "text-brand"
                  : "text-ink/70 hover:bg-elevated hover:text-ink",
              )}
            >
              {item.label}
              {isActive(item.href, item.match) ? (
                <span className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-brand" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={`${base}/search`}
            className="focus-ring hidden h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink/70 transition hover:border-brand/40 hover:text-brand sm:grid"
            aria-label={dict.common.search}
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>
          <div className="hidden sm:block">
            <LanguageSwitcher locale={locale} label={dict.common.language} />
          </div>
          <div className="hidden sm:block">
            <ThemeToggle labelLight={dict.common.light} labelDark={dict.common.dark} />
          </div>

          {user ? (
            <div className="relative hidden md:block" ref={userRef}>
              <button
                type="button"
                onClick={() => setUserOpen((value) => !value)}
                className="focus-ring flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 pl-1.5 pr-3 transition hover:border-brand/40"
                aria-haspopup="menu"
                aria-expanded={userOpen}
              >
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-[11px] font-bold text-brand-ink">
                  {initials(user.name, user.email)}
                </span>
                <span className="max-w-[120px] truncate text-[12.5px] font-semibold text-ink">
                  {user.name || user.email}
                </span>
                <ChevronDown className={cn("h-3.5 w-3.5 text-muted transition-transform", userOpen && "rotate-180")} />
              </button>
              {userOpen ? (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-lift animate-fade-in"
                >
                  <div className="px-3 py-2.5">
                    <p className="truncate text-[13px] font-semibold text-ink">{user.name || dict.dashboard.account}</p>
                    <p className="mt-0.5 truncate text-[11.5px] text-muted">{user.email}</p>
                  </div>
                  <div className="my-1 h-px bg-line" />
                  {[
                    { href: `${base}/dashboard`, label: dict.nav.dashboard, icon: LayoutDashboard },
                    { href: `${base}/profile`, label: dict.nav.profile, icon: User },
                    { href: `${base}/settings`, label: dict.nav.settings, icon: Settings },
                    { href: `${base}/bookmarks`, label: dict.nav.bookmarks, icon: Bookmark },
                  ].map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-[13px] font-medium text-ink/80 transition hover:bg-elevated hover:text-ink"
                    >
                      <item.icon className="h-4 w-4 text-muted" />
                      {item.label}
                    </Link>
                  ))}
                  <div className="my-1 h-px bg-line" />
                  <form action={logoutAction}>
                    <input type="hidden" name="locale" value={locale} />
                    <button
                      type="submit"
                      className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium text-red-600 transition hover:bg-red-500/10 dark:text-red-400"
                    >
                      <LogOut className="h-4 w-4" />
                      {dict.nav.logout}
                    </button>
                  </form>
                </div>
              ) : null}
            </div>
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <ButtonLink href={`${base}/login`} variant="ghost" size="sm">
                {dict.nav.login}
              </ButtonLink>
              <ButtonLink href={`${base}/register`} size="sm">
                {dict.nav.register}
              </ButtonLink>
            </div>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-line bg-surface text-ink/80 lg:hidden"
            aria-label={dict.nav.menu}
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={dict.nav.menu}>
          <button
            type="button"
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            aria-label={dict.nav.closeMenu}
            onClick={() => setMenuOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(92vw,380px)] flex-col overflow-y-auto border-l border-line bg-surface p-5 shadow-lift animate-fade-in">
            <div className="flex items-center justify-between">
              <LogoLink href={base} label={dict.common.appName} />
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink/70"
                aria-label={dict.nav.closeMenu}
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <Link
                href={`${base}/search`}
                className="flex h-11 flex-1 items-center gap-2 rounded-2xl border border-line bg-canvas px-4 text-sm text-muted"
                onClick={() => setMenuOpen(false)}
              >
                <Search className="h-4 w-4" />
                {dict.common.searchPlaceholder}
              </Link>
              <ThemeToggle labelLight={dict.common.light} labelDark={dict.common.dark} />
            </div>

            <nav className="mt-6 flex flex-col" aria-label={dict.nav.mainNav}>
              {[...navItems, { href: `${base}/about`, label: dict.nav.about, match: undefined }, { href: `${base}/contact`, label: dict.nav.contact, match: undefined }].map(
                (item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex items-center justify-between rounded-2xl px-3 py-3 text-[15px] font-medium transition",
                      isActive(item.href, item.match) ? "bg-brand-soft text-brand" : "text-ink/80 hover:bg-elevated",
                    )}
                  >
                    {item.label}
                    <span className="text-muted">→</span>
                  </Link>
                ),
              )}
            </nav>

            <div className="mt-6">
              <p className="eyebrow mb-3">{dict.common.language}</p>
              <MobileLanguageLinks locale={locale} onNavigate={() => setMenuOpen(false)} />
            </div>

            <div className="mt-6 border-t border-line pt-5">
              {user ? (
                <div className="flex flex-col gap-2">
                  <Link href={`${base}/dashboard`} onClick={() => setMenuOpen(false)} className={buttonStyles({ variant: "primary" })}>
                    {dict.nav.dashboard}
                  </Link>
                  <form action={logoutAction}>
                    <input type="hidden" name="locale" value={locale} />
                    <button type="submit" className={buttonStyles({ variant: "secondary", className: "w-full" })}>
                      {dict.nav.logout}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href={`${base}/register`} onClick={() => setMenuOpen(false)} className={buttonStyles({ variant: "primary" })}>
                    {dict.nav.register}
                  </Link>
                  <Link href={`${base}/login`} onClick={() => setMenuOpen(false)} className={buttonStyles({ variant: "secondary" })}>
                    {dict.nav.login}
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
