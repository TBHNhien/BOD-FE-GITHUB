"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { Gauge } from "lucide-react";
import { useTranslations } from "next-intl";
import { EmptyState, SectionCard } from "@/shared/components";
import type { FinancialTrendPoint } from "../../types/dashboard.type";
import { SeriesLegend } from "./chart-parts";
import { MrrGrowthChart } from "./MrrGrowthChart";

const BILLION = 1_000_000_000;

/** THẬT: doanh thu, lợi nhuận theo tháng từ `monthlyTrend`; biên lợi nhuận = lợi nhuận ÷ doanh thu (tính ở FE). */
export const RevenueProfitCard = ({
  monthlyTrend,
  className,
}: {
  monthlyTrend: FinancialTrendPoint[];
  className?: string;
}) => {
  const t = useTranslations("overview.executive.trend");

  return (
    <SectionCard titleIcon={Gauge} title={t("title")} subtitle={t("unit")} className={className}>
      {monthlyTrend.length === 0 ? (
        <EmptyState title={t("title")} />
      ) : (
        <div className="space-y-3">
          <MrrGrowthChart
            leftAxis="billionVnd"
            rightAxis="marginPercent"
            bottomAxis="month"
            ariaLabel={t("title")}
            labels={monthlyTrend.map((m) => m.label)}
            bars={[
              { values: monthlyTrend.map((m) => m.revenue / BILLION), color: CHART_PALETTE[0] },
              { values: monthlyTrend.map((m) => m.pnl / BILLION), color: CHART_PALETTE[1] },
            ]}
            lineValues={monthlyTrend.map((m) => (m.revenue > 0 ? (m.pnl / m.revenue) * 100 : 0))}
            lineColor={CHART_PALETTE[2]}
          />
          <SeriesLegend
            items={[
              { label: t("revenue"), color: CHART_PALETTE[0] },
              { label: t("profit"), color: CHART_PALETTE[1] },
              { label: t("margin"), color: CHART_PALETTE[2], shape: "dot" },
            ]}
          />
        </div>
      )}
    </SectionCard>
  );
};
