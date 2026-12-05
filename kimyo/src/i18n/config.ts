import type { Locale } from "@/i18n/types";

export const locales: Locale[] = ["uz", "ru", "en"];
export const defaultLocale: Locale = "uz";
export const localeCookie = "biology-locale";

export const localeMeta: Record<
  Locale,
  { label: string; short: string; flag: string; htmlLang: string; dateLocale: string }
> = {
  uz: { label: "O‘zbekcha", short: "UZ", flag: "🇺🇿", htmlLang: "uz-Latn", dateLocale: "uz-UZ" },
  ru: { label: "Русский", short: "RU", flag: "🇷🇺", htmlLang: "ru", dateLocale: "ru-RU" },
  en: { label: "English", short: "EN", flag: "🇬🇧", htmlLang: "en", dateLocale: "en-GB" },
};

export function isLocale(value: string | undefined | null): value is Locale {
  return !!value && (locales as string[]).includes(value);
}

export function localePath(locale: Locale, path = ""): string {
  const clean = path === "/" ? "" : path.replace(/^\/+/, "");
  return `/${locale}${clean ? `/${clean}` : ""}`;
}
