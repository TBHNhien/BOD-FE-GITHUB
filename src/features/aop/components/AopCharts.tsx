"use client";

import { ChartColumn, ChartPie } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard, SeriesLegend } from "@/shared/components";
import { StructureDonutCard } from "@/features/dashboard";
import { CHART_OTHER_COLOR, CHART_PALETTE } from "@/shared/config/chart-palette";
import { toTitleCase } from "@/shared/utils/label.utils";
import type { AopReportResponse } from "../types/aop-api.type";

export const AopCostStructure = ({ report }: { report: AopReportResponse }) => {
  const t = useTranslations("aop");
  const month = report.month ?? undefined;
  return (
    <StructureDonutCard
      title={
        month === undefined
          ? t("costStructure")
          : `${t("costStructure")} · ${t("monthTitle", { month })}`
      }
      centerLabel={toTitleCase(t("totalCost"))}
      titleIcon={ChartPie}
      legendLayout="below-split"
      hideEmptyLegendItems
      items={report.expenseStructure.map((category) => ({
        key: String(category.categoryId),
        label: toTitleCase(category.name),
        valueBillion: Number(category.amountVnd ?? 0) / 1_000_000_000,
        percent: category.percentage,
      }))}
      colors={report.expenseStructure.map((category, index) =>
        category.categoryCode.toLowerCase() === "other"
          ? CHART_OTHER_COLOR
          : CHART_PALETTE[index % CHART_PALETTE.length],
      )}
    />
  );
};

export const AopMonthlyChart = ({
  report,
  month,
  onMonthChange,
}: {
  report: AopReportResponse;
  month?: number;
  onMonthChange: (month: number) => void;
}) => {
  const t = useTranslations("aop");
  const bars = [
    {
      label: toTitleCase(t("revenue")),
      color: CHART_PALETTE[0],
      values: report.months.map((month) =>
        month.hasRevenueData ? Number(month.expectedRevenueVnd) / 1e9 : null,
      ),
    },
    {
      label: toTitleCase(t("cost")),
      color: CHART_PALETTE[1],
      values: report.months.map((month) =>
        month.hasExpenseData ? Number(month.plannedExpenseVnd) / 1e9 : null,
      ),
    },
  ];
  return (
    <SectionCard title={t("monthlyChart")} titleIcon={ChartColumn}>
      <div className="space-y-4">
        <ComboChart
          bars={bars}
          selectedIndex={month === undefined ? undefined : month - 1}
          inactiveBarColor={CHART_OTHER_COLOR}
          onSelectIndex={(index) => onMonthChange(report.months[index].month)}
          labels={report.months.map((month) => t("monthShort", { month: month.month }))}
          xAxis="month"
          yAxis="billionVnd"
          ariaLabel={t("monthlyChart")}
        />
        <SeriesLegend items={bars} />
      </div>
    </SectionCard>
  );
};
