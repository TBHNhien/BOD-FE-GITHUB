"use client";

import { ChartColumnIncreasing } from "lucide-react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import type { YearlyTrend } from "../../types/executive.type";
import { SeriesLegend } from "./chart-parts";

/** MOCK: chuỗi doanh thu / chi phí / lợi nhuận 3 năm gần nhất chưa có trên BE (BE chỉ lọc theo một kỳ). */
export const FinancialTrendCard = ({
  trend,
  className,
}: {
  trend: YearlyTrend;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.financialTrend");

  return (
    <SectionCard
      mock
      titleIcon={ChartColumnIncreasing}
      title={t("title")}
      subtitle={t("unit")}
      className={className}
    >
      <ComboChart
        xAxis="year"
        yAxis="billionVnd"
        ariaLabel={t("title")}
        labels={trend.labels}
        lines={[
          { label: t("revenue"), color: "var(--chart-1)", values: trend.revenueBillion },
          { label: t("cost"), color: "var(--chart-4)", values: trend.costBillion },
          { label: t("profit"), color: "var(--chart-3)", values: trend.profitBillion },
        ]}
        height={200}
      />
      <div className="mt-3">
        <SeriesLegend
          items={[
            { label: t("revenue"), color: "var(--chart-1)", shape: "dot" },
            { label: t("cost"), color: "var(--chart-4)", shape: "dot" },
            { label: t("profit"), color: "var(--chart-3)", shape: "dot" },
          ]}
        />
      </div>
    </SectionCard>
  );
};
