"use client";

import { useTranslations } from "next-intl";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { DashboardOverviewData } from "../types/dashboard.type";

interface ProfitMarginCardProps {
  margin: DashboardOverviewData["margin"];
}

export const ProfitMarginCard = ({ margin }: ProfitMarginCardProps) => {
  const t = useTranslations("dashboard.margin");

  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, margin.netMarginPercent));
  const strokeOffset = circumference * (1 - clamped / 100);

  return (
    <div className="border-border bg-card flex flex-col justify-between rounded-2xl border p-5 shadow-2xs lg:col-span-4">
      <div>
        <h2 className="text-foreground text-base font-bold">{t("title")}</h2>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
      </div>

      <div className="my-5 flex items-center justify-center gap-6">
        <div className="relative flex size-34 items-center justify-center">
          <svg viewBox="0 0 128 128" className="size-34 -rotate-90">
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              strokeWidth="13"
              className="stroke-muted"
            />
            <circle
              cx="64"
              cy="64"
              r={radius}
              fill="none"
              strokeWidth="13"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeOffset}
              className="stroke-primary transition-all duration-500"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-foreground text-xl font-extrabold">
              {formatDecimal(margin.netMarginPercent)}%
            </span>
            <span className="text-muted-foreground text-[11px]">{t("netMargin")}</span>
          </div>
        </div>

        <div className="space-y-1">
          <p className="text-muted-foreground text-xs">{t("annualTarget")}</p>
          <p className="text-foreground text-2xl font-extrabold">
            {formatDecimal(margin.annualTargetPercent)}%
          </p>
          <p className="text-xs font-semibold text-emerald-600">
            {t("exceededPoints", { points: formatDecimal(margin.exceededPoints) })}
          </p>
        </div>
      </div>

      <div className="border-border space-y-2.5 border-t pt-4 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">{t("grossProfit")}</span>
          <span className="text-foreground font-semibold">
            {formatBillionVnd(margin.grossProfitBillion)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-muted-foreground">{t("operatingCost")}</span>
          <span className="text-foreground font-semibold">
            {formatBillionVnd(margin.operatingCostBillion)}
          </span>
        </div>
        <div className="border-border flex items-center justify-between border-t border-dashed pt-2">
          <span className="text-foreground font-medium">{t("netProfit")}</span>
          <span className="text-primary font-bold">
            {formatBillionVnd(margin.netProfitBillion)}
          </span>
        </div>
      </div>
    </div>
  );
};
