"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";

export const HR_SECTION_IDS = {
  overview: "hr-overview",
  orgChart: "hr-org-chart",
  allocation: "hr-allocation",
  trend: "hr-trend",
  skills: "hr-skills",
  hiring: "hr-hiring",
} as const;

type HrSectionKey = keyof typeof HR_SECTION_IDS;

const TAB_KEYS = Object.keys(HR_SECTION_IDS) as HrSectionKey[];

/** Tab điều hướng nhanh trong trang: cuộn mượt tới khối tương ứng (không đổi dữ liệu). */
export const HrSectionTabs = () => {
  const t = useTranslations("overview.hr.tabs");
  const [active, setActive] = useState<HrSectionKey>("overview");

  const go = (key: HrSectionKey) => {
    setActive(key);
    document.getElementById(HR_SECTION_IDS[key])?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav aria-label={t("aria")} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
      {TAB_KEYS.map((key) => (
        <button
          key={key}
          type="button"
          aria-current={active === key ? "true" : undefined}
          onClick={() => go(key)}
          className={cn(
            "h-9 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors",
            active === key
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:border-primary/35 hover:text-primary",
          )}
        >
          {t(key)}
        </button>
      ))}
    </nav>
  );
};
