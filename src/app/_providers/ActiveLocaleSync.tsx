"use client";

import type { ReactNode } from "react";
import { useLocale } from "next-intl";
import { setActiveLocale } from "@/shared/utils/active-locale";

/** Gán ngôn ngữ cho các hàm định dạng trước khi con render; phần nội dung trang tự dựng lại khi đổi ngôn ngữ (xem `(dashboard)/layout.tsx`). */
export const ActiveLocaleSync = ({ children }: { children: ReactNode }) => {
  const locale = useLocale();
  setActiveLocale(locale);
  return children;
};
