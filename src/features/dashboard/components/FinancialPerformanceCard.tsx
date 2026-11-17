"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { DashboardOverviewData } from "../types/dashboard.type";

interface FinancialPerformanceCardProps {
  finance: DashboardOverviewData["finance"];
}

export const FinancialPerformanceCard = ({ finance }: FinancialPerformanceCardProps) => {
  const t = useTranslations("dashboard.finance");

  const maxVal = Math.max(
    1,
    ...finance.monthlySeries.map((item) => Math.max(item.revenue, item.cost, item.pnl)),
  );
  const yCeiling = Math.ceil(maxVal * 1.18);

  const chartWidth = 640;
  const chartHeight = 195;
  const padLeft = 38;
  const padRight = 20;
  const padTop = 14;
  const padBottom = 28;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;
  const stepX = plotW / Math.max(1, finance.monthlySeries.length);

  const toY = (val: number) => padTop + plotH - (val / yCeiling) * plotH;

  const pnlPoints = finance.monthlySeries.map((item, idx) => ({
    x: padLeft + stepX * idx + stepX / 2,
    y: toY(item.pnl),
    value: item.pnl,
    label: item.label,
  }));

  const polylineAttr = pnlPoints.map((pt) => `${pt.x},${pt.y}`).join(" ");
  const gridTicks = [0, 0.33, 0.66, 1];

  return (
    <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs lg:col-span-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-foreground text-base font-bold">{t("title")}</h2>
          <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
        </div>

        <div className="text-muted-foreground flex items-center gap-4 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="bg-primary size-2.5 rounded-full" />
            {t("revenue")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="bg-warning size-2.5 rounded-full" />
            {t("cost")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="bg-brand size-2.5 rounded-full" />
            {t("pnl")}
          </span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="border-border/70 bg-muted/20 rounded-xl border p-3.5">
          <p className="text-muted-foreground text-xs">{t("revenue")}</p>
          <p className="text-foreground mt-1 text-2xl font-extrabold">
            {formatBillionVnd(finance.revenueBillion)}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
            <ArrowUpRight className="size-3.5" />
            {t("vsLastPeriod", { value: finance.revenueGrowth })}
          </p>
        </div>

        <div className="border-border/70 bg-muted/20 rounded-xl border p-3.5">
          <p className="text-muted-foreground text-xs">{t("cost")}</p>
          <p className="text-foreground mt-1 text-2xl font-extrabold">
            {formatBillionVnd(finance.costBillion)}
          </p>
          <p className="text-muted-foreground mt-1 text-xs">
            {t("percentOfRevenue", { value: finance.costShare })}
          </p>
        </div>

        <div className="border-border/70 bg-muted/20 rounded-xl border p-3.5">
          <p className="text-muted-foreground text-xs">{t("pnl")}</p>
          <p className="text-foreground mt-1 text-2xl font-extrabold">
            {formatBillionVnd(finance.pnlBillion)}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
            <ArrowUpRight className="size-3.5" />
            {t("vsLastPeriod", { value: finance.pnlGrowth })}
          </p>
        </div>
      </div>

      <div className="mt-5 w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="h-52 w-full min-w-[460px]"
          role="img"
          aria-label={t("title")}
        >
          {gridTicks.map((ratio, idx) => {
            const y = padTop + plotH * (1 - ratio);
            const tickVal = formatDecimal(yCeiling * ratio);
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={chartWidth - padRight}
                  y2={y}
                  stroke="currentColor"
                  className="text-border"
                  strokeDasharray="3 3"
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px]"
                >
                  {tickVal}
                </text>
              </g>
            );
          })}

          {finance.monthlySeries.map((item, idx) => {
            const centerX = padLeft + stepX * idx + stepX / 2;
            const barWidth = 14;
            const revY = toY(item.revenue);
            const revH = padTop + plotH - revY;
            const costY = toY(item.cost);
            const costH = padTop + plotH - costY;

            return (
              <g key={item.label}>
                <rect
                  x={centerX - barWidth - 2}
                  y={revY}
                  width={barWidth}
                  height={Math.max(2, revH)}
                  rx={4}
                  className="fill-primary"
                />
                <rect
                  x={centerX + 2}
                  y={costY}
                  width={barWidth}
                  height={Math.max(2, costH)}
                  rx={4}
                  className="fill-warning/80"
                />
                <text
                  x={centerX}
                  y={chartHeight - 8}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[11px] font-medium"
                >
                  {item.label}
                </text>
              </g>
            );
          })}

          <polyline fill="none" points={polylineAttr} strokeWidth={2.5} className="stroke-brand" />

          {pnlPoints.map((pt) => (
            <circle
              key={pt.label}
              cx={pt.x}
              cy={pt.y}
              r={4.5}
              strokeWidth={2}
              className="fill-card stroke-brand"
            />
          ))}
        </svg>
      </div>
    </div>
  );
};
