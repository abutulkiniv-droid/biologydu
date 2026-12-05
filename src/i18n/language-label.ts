import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";

export function languageLabel(dict: Dictionary, locale: Locale): string {
  if (locale === "uz") return dict.library.uzbek;
  if (locale === "ru") return dict.library.russian;
  return dict.library.english;
}
