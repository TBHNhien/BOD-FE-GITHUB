export const SUPPORTED_LOCALES = ["vi", "en", "zh-CN"] as const;
export type AppLocale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: AppLocale = "vi";
export const LOCALE_COOKIE_NAME = "NEXT_LOCALE";

export const isAppLocale = (value: string | undefined): value is AppLocale =>
  Boolean(value && SUPPORTED_LOCALES.includes(value as AppLocale));

/** Chọn chữ theo ngôn ngữ cho các thông báo không nằm trong file message (BFF). */
export const pickByLocale = <T>(locale: AppLocale, values: Record<AppLocale, T>): T =>
  values[locale];

/** BE (`bod-api`) chỉ có tiếng Việt và tiếng Anh; tiếng Trung nhận nội dung tiếng Anh. */
export const toBackendLocale = (locale: AppLocale) => (locale === "vi" ? "vi" : "en");
