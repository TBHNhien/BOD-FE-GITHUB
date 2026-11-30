"use client";

import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import type { ExecutiveOverviewData } from "../../types/dashboard.type";
import { SeriesLegend } from "../executive/chart-parts";

const BILLION = 1_000_000_000;

interface FinanceTrendCardProps {
  monthlyTrend: ExecutiveOverviewData["monthlyTrend"];
}

/** THẬT: `monthlyTrend` từ `/dashboard/executive/overview` (VND → tỷ ở FE). */
export const FinanceTrendCard = ({ monthlyTrend }: FinanceTrendCardProps) => {
  const t = useTranslations("overview.operations.trend");

  return (
    <SectionCard title={t("title")} subtitle={t("subtitle")}>
      <ComboChart
        ariaLabel={t("title")}
        labels={monthlyTrend.map((point) => point.label)}
        bars={[
          {
            label: t("revenue"),
            color: "var(--chart-1)",
            values: monthlyTrend.map((point) => point.revenue / BILLION),
          },
          {
            label: t("cost"),
            color: "var(--chart-2)",
            values: monthlyTrend.map((point) => point.cost / BILLION),
          },
        ]}
        lines={[
          {
            label: t("profit"),
            color: "var(--chart-3)",
            values: monthlyTrend.map((point) => point.pnl / BILLION),
          },
        ]}
      />
      <div className="mt-3">
        <SeriesLegend
          items={[
            { label: t("revenue"), color: "var(--chart-1)" },
            { label: t("cost"), color: "var(--chart-2)" },
            { label: t("profit"), color: "var(--chart-3)", shape: "dot" },
          ]}
        />
      </div>
    </SectionCard>
  );
};
