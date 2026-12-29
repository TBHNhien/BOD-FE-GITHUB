"use client";

import { useOptimistic, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import type { AppLocale } from "@/i18n/config";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, handleApiResponse } from "@/shared/api/handle-api";
import { DropdownMenuItem } from "@/shared/ui/dropdown-menu";
import { cn } from "@/shared/utils/cn";

const OPTIONS: Record<AppLocale, { short: string; name: string }> = {
  vi: { short: "VI", name: "Tiếng Việt" },
  en: { short: "EN", name: "English" },
  "zh-CN": { short: "中", name: "简体中文" },
};

// Thứ tự hiển thị trên nút gạt: tiếng Việt nằm giữa.
const ORDER: readonly AppLocale[] = ["en", "vi", "zh-CN"];

/** Nút gạt 3 ngôn ngữ. `inMenu` bọc từng nấc thành mục menu để dùng được bàn phím trong menu tài khoản. */
export const LanguageSwitch = ({ inMenu = false }: { inMenu?: boolean }) => {
  const router = useRouter();
  const locale = useLocale() as AppLocale;
  const tCommon = useTranslations("common");
  const [isPending, startTransition] = useTransition();
  const [selected, setSelected] = useOptimistic(locale);

  const select = (next: AppLocale) => {
    if (next === selected || isPending) return;
    startTransition(async () => {
      setSelected(next);
      const res = await callApi(ApiRouters.LOCALE.SET, { locale: next }, "post");
      if (handleApiResponse(res, { showSuccess: false })) router.refresh();
    });
  };

  return (
    <div
      role="group"
      aria-label={tCommon("language")}
      className="border-border bg-muted/80 relative grid h-8 shrink-0 grid-cols-3 rounded-full border p-0.5"
    >
      <span
        aria-hidden
        className="bg-brand absolute top-0.5 bottom-0.5 left-0.5 w-[calc((100%-0.25rem)/3)] rounded-full transition-transform duration-300 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(${ORDER.indexOf(selected) * 100}%)` }}
      />
      {ORDER.map((value) => {
        const button = (
          <button
            key={value}
            type="button"
            lang={value}
            title={OPTIONS[value].name}
            aria-label={OPTIONS[value].name}
            aria-pressed={value === selected}
            onClick={() => select(value)}
            className={cn(
              "focus-visible:ring-ring/50 relative z-10 flex w-9 cursor-pointer items-center justify-center rounded-full text-xs font-semibold transition-colors outline-none focus-visible:ring-2",
              value === selected
                ? "text-brand-foreground focus:text-brand-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {OPTIONS[value].short}
          </button>
        );
        if (!inMenu) return button;
        return (
          <DropdownMenuItem
            key={value}
            asChild
            onSelect={(event) => event.preventDefault()}
            className="focus:ring-ring/50 justify-center p-0 text-xs focus:bg-transparent focus:ring-2"
          >
            {button}
          </DropdownMenuItem>
        );
      })}
    </div>
  );
};
