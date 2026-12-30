"use client";

import type { ReactNode } from "react";
import { useLocale, useMessages } from "next-intl";
import { setActiveLocale } from "@/shared/utils/active-locale";
import { registerMessages, type MessageSource } from "@/shared/utils/message.utils";

/** Gán ngôn ngữ cho các hàm định dạng trước khi con render; phần nội dung trang tự dựng lại khi đổi ngôn ngữ (xem `_components/LocaleKeyed.tsx`). */
export const ActiveLocaleSync = ({ children }: { children: ReactNode }) => {
  const locale = useLocale();
  const messages = useMessages() as MessageSource;
  setActiveLocale(locale);
  registerMessages(locale, messages);
  return children;
};
