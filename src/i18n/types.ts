export type Locale = "uz" | "ru" | "en";

export type Localized<T = string> = Record<Locale, T>;
