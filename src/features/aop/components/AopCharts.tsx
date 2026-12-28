"use client";

import { ChartColumn, ChartPie } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard, SeriesLegend } from "@/shared/components";
import { StructureDonutCard } from "@/features/dashboard";
import { CHART_OTHER_COLOR, CHART_PALETTE } from "@/shared/config/chart-palette";
import type { AopPlan } from "../types/aop.type";
import { summarizePlan } from "../utils/aop.utils";

export const AopCostStructure = ({ plan, month }: { plan: AopPlan; month?: number }) => {
  const t = useTranslations("aop");
  const summary = summarizePlan(plan, month);
  return (
    <StructureDonutCard
      mock
      highlightMock={false}
      title={t("costStructure")}
      centerLabel={t("totalCost")}
      titleIcon={ChartPie}
      legendLayout="below-split"
      items={summary.categories.map((category) => ({
        key: category.key,
        label: t(`categories.${category.key}`),
        valueBillion: category.value / 1_000_000_000,
        percent: category.percentage,
      }))}
      colors={summary.categories.map((category, index) =>
        category.key === "other" ? CHART_OTHER_COLOR : CHART_PALETTE[index % CHART_PALETTE.length],
      )}
    />
  );
};

export const AopMonthlyChart = ({ plan }: { plan: AopPlan }) => {
  const t = useTranslations("aop");
  const summary = summarizePlan(plan);
  const bars = [
    {
      label: t("revenue"),
      color: CHART_PALETTE[0],
      values: summary.months.map((month) => (month.revenueEntered ? month.revenue / 1e9 : null)),
    },
    {
      label: t("cost"),
      color: CHART_PALETTE[1],
      values: summary.months.map((month) => (month.costEntered ? month.cost / 1e9 : null)),
    },
  ];
  return (
    <SectionCard mock highlightMock={false} title={t("monthlyChart")} titleIcon={ChartColumn}>
      <div className="space-y-4">
        <ComboChart
          bars={bars}
          labels={plan.months.map((month) => t("monthShort", { month: month.month }))}
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("monthlyChart")}
        />
        <SeriesLegend items={bars} />
      </div>
    </SectionCard>
  );
};
