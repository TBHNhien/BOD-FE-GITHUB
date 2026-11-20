"use client";

import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { AiStageCost, AiUsageSummary } from "../types/ai-usage.type";
import { formatUsd, formatWholePercent } from "../utils/ai-usage.format";
import { BudgetMeter } from "./BudgetMeter";
import { StageCostBreakdown } from "./StageCostBreakdown";

interface MonthBudgetCardProps {
  summary: AiUsageSummary;
  costByStage: AiStageCost;
}

export const MonthBudgetCard = ({ summary, costByStage }: MonthBudgetCardProps) => {
  const t = useTranslations("ai.overview.monthBudget");
  const hasBudget = summary.monthlyBudget > 0;
  const usedPercent = hasBudget ? (summary.monthToDateCost / summary.monthlyBudget) * 100 : 0;
  const forecastOver = hasBudget && summary.forecastMonthCost > summary.monthlyBudget;
  const overPercent = hasBudget ? (summary.forecastMonthCost / summary.monthlyBudget - 1) * 100 : 0;

  return (
    <section className="border-border bg-card flex flex-col gap-5 rounded-2xl border p-6 shadow-2xs lg:col-span-4">
      <div>
        <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
      </div>

      {hasBudget ? (
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-foreground text-3xl font-extrabold tracking-[-0.03em] tabular-nums">
              {formatWholePercent(usedPercent)}
            </span>
            <span className="text-muted-foreground text-xs tabular-nums">
              {formatUsd(summary.monthToDateCost)} / {formatUsd(summary.monthlyBudget)}
            </span>
          </div>
          <BudgetMeter percent={usedPercent} label={t("title")} className="mt-3" />
          <p className="text-muted-foreground mt-2.5 text-xs tabular-nums">
            {t("forecast")}{" "}
            <strong className={cn(forecastOver ? "text-destructive" : "text-success")}>
              {formatUsd(summary.forecastMonthCost)}
            </strong>
            {forecastOver && ` · ${t("forecastOver", { value: formatWholePercent(overPercent) })}`}
          </p>
        </div>
      ) : (
        <p className="text-muted-foreground text-sm">{t("noBudget")}</p>
      )}

      <div className="border-border border-t pt-5">
        <StageCostBreakdown costByStage={costByStage} />
      </div>
    </section>
  );
};
