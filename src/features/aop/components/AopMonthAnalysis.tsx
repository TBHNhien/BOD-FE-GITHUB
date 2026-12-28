"use client";

import { ChartColumn, ListChecks, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard, SeriesLegend } from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopMonth } from "../types/aop.type";
import { summarizeMonth } from "../utils/aop.utils";

export const AopMonthAnalysis = ({ month }: { month: AopMonth }) => {
  const t = useTranslations("aop");
  const summary = summarizeMonth(month);
  const bars = [
    {
      label: t("revenue"),
      color: CHART_PALETTE[0],
      values: [summary.revenueEntered ? summary.revenue / 1e9 : null],
    },
    {
      label: t("cost"),
      color: CHART_PALETTE[1],
      values: [summary.costEntered ? summary.cost / 1e9 : null],
    },
  ];
  let insight = t("incompleteMonth");
  if (summary.complete)
    insight = t(summary.balance < 0 ? "deficitExplanation" : "surplusExplanation", {
      value: formatVndCurrency(Math.abs(summary.balance)),
    });
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={t("monthComparison")}
      titleIcon={ChartColumn}
      className="h-full"
    >
      <div className="space-y-4">
        <ComboChart
          bars={bars}
          labels={[t("monthShort", { month: month.month })]}
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("monthComparison")}
        />
        <SeriesLegend items={bars} />
        <p className="border-border border-t pt-4 text-sm">{insight}</p>
      </div>
    </SectionCard>
  );
};

export const AopCostDetail = ({ month }: { month: AopMonth }) => {
  const t = useTranslations("aop");
  const summary = summarizeMonth(month);
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={t("costDetail")}
      titleIcon={ListChecks}
      className="h-full"
    >
      <ul className="divide-border divide-y">
        {summary.categories.map((category) => (
          <li key={category.key} className="flex flex-wrap items-start justify-between gap-3 py-4">
            <span className="inline-flex items-center gap-2 text-sm">
              <Wallet aria-hidden className="text-brand size-4 shrink-0" />
              {t(`categories.${category.key}`)}
            </span>
            <span className="text-sm font-semibold tabular-nums">
              {category.entered ? formatVndCurrency(category.value) : t("notEntered")}
            </span>
          </li>
        ))}
      </ul>
      <div className="border-border mt-4 flex flex-wrap justify-between gap-3 border-t pt-4 text-sm font-semibold">
        <span>{t("totalCost")}</span>
        <span className="tabular-nums">
          {summary.costEntered ? formatVndCurrency(summary.cost) : "—"}
        </span>
      </div>
    </SectionCard>
  );
};
