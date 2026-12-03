"use client";

import { CalendarRange } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { DataEntryStatusResponse } from "../types/data-entry.type";
import { parseYearMonth } from "../utils/data-entry.utils";
import { TabStatusDot } from "./TabStatusDot";

interface YearMonthOverviewStripProps {
  selectedMonth: string;
  statusData: DataEntryStatusResponse | undefined;
  onSelectMonth: (month: string) => void;
}

/**
 * Dải tổng quan tình trạng nhập: tóm tắt "Tháng MM/YYYY: X/6 mục đã nhập"
 * + dải 12 tháng của năm có chấm ✓ / ◐ / ○ bấm để nhảy nhanh giữa các tháng.
 */
export const YearMonthOverviewStrip = ({
  selectedMonth,
  statusData,
  onSelectMonth,
}: YearMonthOverviewStripProps) => {
  const t = useTranslations("dataEntry");
  const { year, month } = parseYearMonth(selectedMonth);
  const completedTabs = statusData?.completedTabs ?? 0;
  const totalTabs = statusData?.totalTabs ?? 6;
  const yearOverview = statusData?.yearOverview ?? [];

  return (
    <section
      aria-label={t("yearGridLabel", { year })}
      className="bg-card border-border min-w-0 space-y-2.5 rounded-2xl border px-4 py-3 shadow-2xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <span className="text-foreground inline-flex items-center gap-2 text-xs font-semibold tabular-nums">
          <CalendarRange aria-hidden className="text-primary size-4 shrink-0" />
          {t("summaryProgress", { month, year, done: completedTabs, total: totalTabs })}
        </span>
        <span className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
          <span className="inline-flex items-center gap-1">
            <TabStatusDot status="complete" />
            {t("status.complete")}
          </span>
          <span className="inline-flex items-center gap-1">
            <TabStatusDot status="partial" />
            {t("status.partial")}
          </span>
          <span className="inline-flex items-center gap-1">
            <TabStatusDot status="empty" />
            {t("status.empty")}
          </span>
        </span>
      </div>

      {yearOverview.length > 0 && (
        <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-6 xl:grid-cols-12">
          {yearOverview.map((item) => {
            const { month: mNum, year: yNum } = parseYearMonth(item.month);
            const active = item.month === selectedMonth;
            const tooltipText = t("summaryProgress", {
              month: mNum,
              year: yNum,
              done: item.completedTabs,
              total: item.totalTabs,
            });

            return (
              <AppTooltip key={item.month} content={tooltipText}>
                <AppButton
                  type="button"
                  size="sm"
                  variant={active ? "default" : "outline"}
                  aria-current={active ? "date" : undefined}
                  onClick={() => onSelectMonth(item.month)}
                  className={cn(
                    "h-8 w-full justify-center px-2 text-xs tabular-nums",
                    !active && "bg-background hover:bg-muted/60",
                  )}
                >
                  <TabStatusDot status={item.status} inverted={active} />
                  <span>{t("shortMonth", { month: mNum })}</span>
                </AppButton>
              </AppTooltip>
            );
          })}
        </div>
      )}
    </section>
  );
};
