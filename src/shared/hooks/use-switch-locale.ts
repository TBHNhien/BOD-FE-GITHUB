"use client";

import { createContext, useContext } from "react";
import type { AppLocale } from "@/i18n/config";

/** Hàm đổi ngôn ngữ do `LocaleSwitchProvider` (tầng app) cung cấp. */
export const SwitchLocaleContext = createContext<(next: AppLocale) => Promise<void>>(
  async () => {},
);

export const useSwitchLocale = () => useContext(SwitchLocaleContext);
