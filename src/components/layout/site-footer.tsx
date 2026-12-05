import Link from "next/link";
import { LeafMark } from "@/components/brand/logo";
import { getDictionary } from "@/i18n/get-dictionary";
import { localeMeta, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/types";

export function SiteFooter({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const base = `/${locale}`;
  const year = new Date().getFullYear();

  const explore = [
    { href: `${base}/library`, label: dict.nav.library },
    { href: `${base}/grades`, label: dict.nav.grades },
    { href: `${base}/dictionary`, label: dict.nav.dictionary },
    { href: `${base}/search`, label: dict.common.search },
  ];
  const learn = [
    { href: `${base}/lessons`, label: dict.nav.lessons },
    { href: `${base}/tests`, label: dict.nav.tests },
    { href: `${base}/about`, label: dict.nav.about },
    { href: `${base}/contact`, label: dict.nav.contact },
  ];
  const account = [
    { href: `${base}/login`, label: dict.nav.login },
    { href: `${base}/register`, label: dict.nav.register },
    { href: `${base}/dashboard`, label: dict.nav.dashboard },
    { href: `${base}/bookmarks`, label: dict.nav.bookmarks },
  ];

  return (
    <footer className="mt-24 border-t border-line bg-surface/70">
      <div className="container-page py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <LeafMark />
              <span className="font-display text-lg font-semibold text-ink">{dict.common.appName}</span>
            </div>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{dict.footer.blurb}</p>
            <p className="mt-5 text-[12px] font-medium text-brand">{dict.footer.builtFor}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {locales.map((option) => (
                <Link
                  key={option}
                  href={`/${option}`}
                  hrefLang={localeMeta[option].htmlLang}
                  className="rounded-full border border-line px-3 py-1.5 text-[11.5px] font-semibold text-muted transition hover:border-brand/40 hover:text-brand"
                >
                  {localeMeta[option].flag} {localeMeta[option].label}
                </Link>
              ))}
            </div>
          </div>

          {[
            { title: dict.footer.exploreTitle, items: explore },
            { title: dict.footer.learnTitle, items: learn },
            { title: dict.footer.accountTitle, items: account },
          ].map((group) => (
            <div key={group.title}>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/60">{group.title}</p>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-[13.5px] text-muted transition hover:text-brand">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-[12px] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {dict.common.appName}. {dict.footer.rights}
          </p>
          <p className="max-w-xl leading-relaxed sm:text-right">{dict.footer.note}</p>
        </div>
      </div>
    </footer>
  );
}
