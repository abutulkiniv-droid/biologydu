import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { getDictionary } from "@/i18n/get-dictionary";
import { isLocale, localeMeta, locales } from "@/i18n/config";
import type { Locale } from "@/i18n/types";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const activeLocale = (isLocale(locale) ? locale : "uz") as Locale;
  const dict = getDictionary(activeLocale);

  return {
    title: {
      default: `${dict.common.appName} — ${dict.common.tagline}`,
      template: `%s · ${dict.common.appName}`,
    },
    description: dict.footer.blurb,
    applicationName: dict.common.appName,
    keywords:
      activeLocale === "uz"
        ? ["biologiya", "biologiya darsliklari", "5-11 sinf", "testlar", "biologiya lug‘ati"]
        : activeLocale === "ru"
          ? ["биология", "учебники по биологии", "5-11 класс", "тесты", "словарь"]
          : ["biology", "biology lessons", "grades 5-11", "quizzes", "biology dictionary"],
    authors: [{ name: "Biology Academy" }],
    openGraph: {
      title: dict.common.appName,
      description: dict.footer.blurb,
      type: "website",
      locale: localeMeta[activeLocale].htmlLang,
    },
    alternates: {
      languages: Object.fromEntries(locales.map((option) => [localeMeta[option].htmlLang, `/${option}`])),
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6faf7" },
    { media: "(prefers-color-scheme: dark)", color: "#05110c" },
  ],
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <html lang={localeMeta[locale].htmlLang} suppressHydrationWarning>
      <body className="min-h-screen bg-canvas text-ink antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-ink"
          >
            {dict.nav.skipToContent}
          </a>
          <div className="flex min-h-screen flex-col">
            <SiteHeader locale={locale} />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <SiteFooter locale={locale} />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
