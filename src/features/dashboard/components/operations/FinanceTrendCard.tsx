"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { ComboChart, SectionCard, Tabs, TabsList, TabsTrigger } from "@/shared/components";
import type { ExecutiveOverviewData } from "../../types/dashboard.type";
import { SeriesLegend } from "../executive/chart-parts";

const BILLION = 1_000_000_000;

type TrendMode = "month" | "quarter" | "cumulative";
type TrendPoint = ExecutiveOverviewData["monthlyTrend"][number];

const MODES: readonly TrendMode[] = ["month", "quarter", "cumulative"];
const MODE_LABEL_KEY = {
  month: "modeMonth",
  quarter: "modeQuarter",
  cumulative: "modeCumulative",
} as const;

// shortcut: quý suy từ nhãn tháng "T10" (BE chưa trả số tháng riêng), nhãn lạ thì giữ theo tháng; đổi khi BE trả `month`.
const quarterOf = (label: string): number => Math.ceil(Number(label.replace(/\D/g, "")) / 3);

const groupByQuarter = (points: readonly TrendPoint[]): TrendPoint[] => {
  const byQuarter = new Map<number, TrendPoint>();
  for (const point of points) {
    const quarter = quarterOf(point.label);
    if (!Number.isFinite(quarter) || quarter < 1) return [...points];
    const acc = byQuarter.get(quarter) ?? { label: `Q${quarter}`, revenue: 0, cost: 0, pnl: 0 };
    byQuarter.set(quarter, {
      ...acc,
      revenue: acc.revenue + point.revenue,
      cost: acc.cost + point.cost,
      pnl: acc.pnl + point.pnl,
    });
  }
  return [...byQuarter.values()];
};

const accumulate = (points: readonly TrendPoint[]): TrendPoint[] => {
  let revenue = 0;
  let cost = 0;
  let pnl = 0;
  return points.map((point) => {
    revenue += point.revenue;
    cost += point.cost;
    pnl += point.pnl;
    return { label: point.label, revenue, cost, pnl };
  });
};

const applyMode = (points: readonly TrendPoint[], mode: TrendMode): readonly TrendPoint[] => {
  if (mode === "quarter") return groupByQuarter(points);
  if (mode === "cumulative") return accumulate(points);
  return points;
};

interface FinanceTrendCardProps {
  monthlyTrend: ExecutiveOverviewData["monthlyTrend"];
}

/** THẬT: `monthlyTrend` từ `/dashboard/executive/overview` (VND → tỷ ở FE); tab quý/lũy kế tính tại FE từ cùng dữ liệu. */
export const FinanceTrendCard = ({ monthlyTrend }: FinanceTrendCardProps) => {
  const t = useTranslations("overview.operations.trend");
  const [mode, setMode] = useState<TrendMode>("month");
  const points = applyMode(monthlyTrend, mode);

  return (
    <SectionCard
      title={t("title")}
      subtitle={t("subtitle")}
      headerRight={
        <Tabs value={mode} onValueChange={(value) => setMode(value as TrendMode)}>
          <TabsList>
            {MODES.map((item) => (
              <TabsTrigger key={item} value={item} className="px-3">
                {t(MODE_LABEL_KEY[item])}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      }
    >
      <ComboChart
        ariaLabel={t("title")}
        labels={points.map((point) => point.label)}
        bars={[
          {
            label: t("revenue"),
            color: "var(--chart-1)",
            values: points.map((point) => point.revenue / BILLION),
          },
          {
            label: t("cost"),
            color: "var(--chart-2)",
            values: points.map((point) => point.cost / BILLION),
          },
        ]}
        lines={[
          {
            label: t("profit"),
            color: "var(--chart-3)",
            values: points.map((point) => point.pnl / BILLION),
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
