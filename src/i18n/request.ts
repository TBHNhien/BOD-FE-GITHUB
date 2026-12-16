import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { overviewMessages } from "../messages/overview";
import { userGuideMessages } from "../messages/user-guide";
import { DEFAULT_LOCALE, isAppLocale, LOCALE_COOKIE_NAME } from "./config";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  const locale = isAppLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const messagesModule =
    locale === "en" ? await import("../messages/en.json") : await import("../messages/vi.json");

  return {
    locale,
    messages: {
      ...messagesModule.default,
      overview: overviewMessages[locale],
      userGuide: userGuideMessages[locale],
    },
  };
});
