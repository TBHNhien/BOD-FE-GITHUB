export const SUPPORTED_LOCALES = ["vi", "en"] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: AppLocale = "vi";
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export const isAppLocale = (value: string | undefined): value is AppLocale =>
  Boolean(value && SUPPORTED_LOCALES.includes(value as AppLocale));
