import { overviewMessages } from "../messages/overview";
import { userGuideMessages } from "../messages/user-guide";
import viMessages from "../messages/vi.json";
import type { AppLocale } from "./config";

const LOADERS = {
  vi: () => import("../messages/vi.json"),
  en: () => import("../messages/en.json"),
  "zh-CN": () => import("../messages/zh.json"),
};

/** Bộ chữ của một ngôn ngữ; máy chủ và trình duyệt (khi đổi ngôn ngữ) dùng chung. */
export const loadAppMessages = async (locale: AppLocale) => {
  const messagesModule = await LOADERS[locale]();
  return {
    ...messagesModule.default,
    /** Để `tm` dò tên tiếng Việt do BE trả về ra khoá `dataLabels`. */
    dataLabelSources: viMessages.dataLabels,
    overview: overviewMessages[locale],
    userGuide: userGuideMessages[locale],
  };
};
