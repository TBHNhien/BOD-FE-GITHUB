import { cookies } from "next/headers";
import { getRequestConfig } from "next-intl/server";
import { overviewMessages } from "../messages/overview";
import { userGuideMessages } from "../messages/user-guide";
import viMessages from "../messages/vi.json";
import { DEFAULT_LOCALE, isAppLocale, LOCALE_COOKIE_NAME } from "./config";

export default getRequestConfig(async () => {
  const cookieStore = await cookies();
  const rawLocale = cookieStore.get(LOCALE_COOKIE_NAME)?.value;
  const locale = isAppLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const loadMessages = {
    vi: () => import("../messages/vi.json"),
    en: () => import("../messages/en.json"),
    "zh-CN": () => import("../messages/zh.json"),
  };
  const messagesModule = await loadMessages[locale]();

  return {
    locale,
    messages: {
      ...messagesModule.default,
      /** Để `tm` dò tên tiếng Việt do BE trả về ra khoá `dataLabels`. */
      dataLabelSources: viMessages.dataLabels,
      overview: overviewMessages[locale],
      userGuide: userGuideMessages[locale],
    },
  };
});
