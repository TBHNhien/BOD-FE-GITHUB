"use client";

import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { NextIntlClientProvider, useLocale, useMessages, useTimeZone } from "next-intl";
import { useQueryClient } from "@tanstack/react-query";
import { LOCALE_COOKIE_NAME, type AppLocale } from "@/i18n/config";
import { SwitchLocaleContext } from "@/shared/hooks/use-switch-locale";

type Messages = ReturnType<typeof useMessages>;

interface LocaleOverride {
  /** Ngôn ngữ của máy chủ lúc bấm; máy chủ đổi theo thì bản đè hết tác dụng. */
  from: string;
  locale: AppLocale;
  messages: Messages;
}

const saveLocaleCookie = (locale: AppLocale) => {
  const secure = window.location.protocol === "https:" ? "; secure" : "";
  document.cookie = `${LOCALE_COOKIE_NAME}=${locale}; path=/; max-age=31536000; samesite=lax${secure}`;
};

/** Đổi chữ ngay tại trình duyệt, cùng lúc bỏ dữ liệu cũ để màn hiện skeleton bằng ngôn ngữ mới. */
export const LocaleSwitchProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const serverLocale = useLocale();
  const serverMessages = useMessages();
  const timeZone = useTimeZone();
  const [override, setOverride] = useState<LocaleOverride | null>(null);
  const active = override?.from === serverLocale ? override : null;

  const switchLocale = async (next: AppLocale) => {
    saveLocaleCookie(next);
    try {
      const { loadAppMessages } = await import("@/i18n/load-messages");
      const messages = (await loadAppMessages(next)) as unknown as Messages;
      queryClient.removeQueries();
      setOverride({ from: serverLocale, locale: next, messages });
      // Phần máy chủ dựng (`<html lang>`, tiêu đề tab) cập nhật sau, không chặn màn.
      router.refresh();
    } catch {
      // Không tải được bộ chữ thì tải lại cả trang; cookie đã ghi nên vẫn đúng ngôn ngữ.
      window.location.reload();
    }
  };

  return (
    <SwitchLocaleContext.Provider value={switchLocale}>
      <NextIntlClientProvider
        locale={active?.locale ?? serverLocale}
        messages={active?.messages ?? serverMessages}
        timeZone={timeZone}
      >
        {children}
      </NextIntlClientProvider>
    </SwitchLocaleContext.Provider>
  );
};
