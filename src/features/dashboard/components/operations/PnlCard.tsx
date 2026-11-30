"use client";

import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData } from "../../types/dashboard.type";
import type { PnlRealKey, PnlRow } from "../../types/operations.type";

const BILLION = 1_000_000_000;

interface PnlCardProps {
  rows: readonly PnlRow[];
  overview: ExecutiveOverviewData;
}

const realActualBillion = (key: PnlRealKey, overview: ExecutiveOverviewData): number => {
  switch (key) {
    case "revenue":
      return overview.financialPerformance.revenue / BILLION;
    case "grossProfit":
      return overview.profitMargin.grossProfit / BILLION;
    case "operatingCost":
      return overview.profitMargin.operatingCost / BILLION;
    case "netProfit":
      return overview.profitMargin.netProfit / BILLION;
  }
};

/**
 * MIXED → đánh dấu MẪU: cột Thực tế của 4 dòng tổng (`realKey`) lấy số THẬT từ BE,
 * toàn bộ cột Kế hoạch + các dòng chi tiết (dự án/SaaS, nhân sự, R&D…) là số mẫu.
 */
export const PnlCard = ({ rows, overview }: PnlCardProps) => {
  const t = useTranslations("overview.operations.pnl");

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <div className="overflow-x-auto">
        <div className="min-w-[440px] text-sm">
          <div className="border-border text-muted-foreground grid grid-cols-[1.6fr_repeat(4,1fr)] gap-3 border-b pb-2 text-xs font-semibold tracking-wider uppercase">
            <span>{t("colItem")}</span>
            <span className="text-right">{t("colActual")}</span>
            <span className="text-right">{t("colPlan")}</span>
            <span className="text-right">{t("colVariance")}</span>
            <span className="text-right">{t("colPercent")}</span>
          </div>
          <div className="divide-border/70 divide-y">
            {rows.map((row) => {
              const actual = row.realKey
                ? realActualBillion(row.realKey, overview)
                : row.actualBillion;
              const variance = actual - row.planBillion;
              const percent = row.planBillion === 0 ? 0 : (actual / row.planBillion) * 100;
              const isGood = row.isCost ? variance <= 0 : variance >= 0;
              // Chi phí hiển thị trong ngoặc đơn như báo cáo tài chính; dòng biên là số % (chênh lệch tính theo điểm %).
              const money = (value: number) =>
                row.isCost ? `(${formatBillionVnd(value)})` : formatBillionVnd(value);
              const actualText = row.isPercent ? `${formatDecimal(actual)}%` : money(actual);
              const planText = row.isPercent
                ? `${formatDecimal(row.planBillion)}%`
                : money(row.planBillion);
              const varianceText = row.isPercent
                ? `${variance >= 0 ? "+" : ""}${formatDecimal(variance)} ${t("pointUnit")}`
                : formatSignedBillionVnd(variance);

              return (
                <div
                  key={row.key}
                  className={cn(
                    "grid grid-cols-[1.6fr_repeat(4,1fr)] gap-3 py-2.5 tabular-nums",
                    row.level === 0 ? "text-foreground font-semibold" : "text-muted-foreground",
                    Boolean(row.realKey) && "bg-brand-soft/50",
                    row.isPercent && "italic",
                  )}
                >
                  <span className={cn(row.level === 1 && "pl-4")}>{row.label}</span>
                  <span className="text-right">{actualText}</span>
                  <span className="text-right">{planText}</span>
                  <span className={cn("text-right", isGood ? "text-success" : "text-destructive")}>
                    {varianceText}
                  </span>
                  <span className="text-right">
                    {row.isPercent ? "" : `${formatDecimal(percent)}%`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
