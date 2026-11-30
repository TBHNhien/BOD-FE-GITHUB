"use client";

import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { SeriesLegend } from "./executive/chart-parts";
import type { ExecutiveOverviewData } from "../types/dashboard.type";

interface FinancialPerformanceCardProps {
  monthlyTrend: ExecutiveOverviewData["monthlyTrend"];
  className?: string;
}

/** 1.1 — xu hướng doanh thu / chi phí / lợi nhuận theo tháng, dữ liệu THẬT từ `monthlyTrend`. */
export const FinancialPerformanceCard = ({
  monthlyTrend,
  className,
}: FinancialPerformanceCardProps) => {
  const t = useTranslations("overview.executive.trend");

  const maxVal = Math.max(
    1,
    ...monthlyTrend.map((item) => Math.max(item.revenue, item.cost, item.pnl)),
  );
  const minVal = Math.min(
    0,
    ...monthlyTrend.map((item) => Math.min(item.revenue, item.cost, item.pnl)),
  );
  const hasNegative = minVal < 0;
  const yCeiling = Math.ceil(maxVal * 1.18);
  const yFloor = hasNegative ? Math.floor(minVal * 1.18) : 0;
  const ySpan = Math.max(1, yCeiling - yFloor);

  const chartWidth = 640;
  const chartHeight = 205;
  const padLeft = hasNegative ? 56 : 42;
  const padRight = 18;
  const padTop = 14;
  const padBottom = 28;
  const plotW = chartWidth - padLeft - padRight;
  const plotH = chartHeight - padTop - padBottom;
  const pointCount = Math.max(1, monthlyTrend.length);
  const stepX = plotW / pointCount;
  const BAR_MAX_WIDTH = 32;
  const barWidth = Math.min(BAR_MAX_WIDTH, Math.max(8, stepX * 0.28));
  const barGap = 2;

  const toY = (val: number) => padTop + ((yCeiling - val) / ySpan) * plotH;
  const zeroY = toY(0);

  const pnlPoints = monthlyTrend.map((item, idx) => ({
    x: padLeft + stepX * idx + stepX / 2,
    y: toY(item.pnl),
    value: item.pnl,
    label: item.label,
  }));

  const polylineAttr = pnlPoints.map((pt) => `${pt.x},${pt.y}`).join(" ");
  const areaPath =
    pnlPoints.length > 0
      ? `M ${pnlPoints[0].x} ${zeroY} ` +
        pnlPoints.map((pt) => `L ${pt.x} ${pt.y}`).join(" ") +
        ` L ${pnlPoints[pnlPoints.length - 1].x} ${zeroY} Z`
      : "";

  const gridTickValues = (() => {
    if (!hasNegative) {
      return [0, yCeiling * 0.33, yCeiling * 0.66, yCeiling];
    }
    const ticks = [yFloor, 0, yCeiling];
    const posMid = yCeiling * 0.5;
    if (Math.abs(toY(posMid) - zeroY) >= 18 && Math.abs(toY(posMid) - toY(yCeiling)) >= 18) {
      ticks.push(posMid);
    }
    const negMid = yFloor * 0.5;
    if (Math.abs(toY(negMid) - zeroY) >= 18 && Math.abs(toY(negMid) - toY(yFloor)) >= 18) {
      ticks.push(negMid);
    }
    return ticks.sort((a, b) => a - b);
  })();

  const barGeometry = (val: number) => {
    if (val < 0) {
      return { y: zeroY, height: Math.max(2, toY(val) - zeroY) };
    }
    const rawH = zeroY - toY(val);
    const height = Math.max(2, rawH);
    return { y: val === 0 ? zeroY - 2 : toY(val), height };
  };

  return (
    <SectionCard
      title={t("title")}
      subtitle={t("subtitle")}
      className={className}
      headerRight={
        <SeriesLegend
          items={[
            { label: t("revenue"), color: "var(--chart-1)" },
            { label: t("cost"), color: "var(--chart-2)" },
            { label: t("profit"), color: "var(--chart-3)", shape: "dot" },
          ]}
        />
      }
    >
      <div className="w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="h-52 w-full min-w-[460px]"
          role="img"
          aria-label={t("title")}
        >
          <defs>
            <linearGradient id="pnlAreaWash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--chart-3)" stopOpacity="0.12" />
              <stop offset="100%" stopColor="var(--chart-3)" stopOpacity="0" />
            </linearGradient>
          </defs>

          {gridTickValues.map((val, idx) => {
            const y = toY(val);
            const isZero = val === 0;
            const tickVal = isZero ? "0" : formatVndCurrency(val);
            return (
              <g key={idx}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={chartWidth - padRight}
                  y2={y}
                  stroke="currentColor"
                  className={isZero && hasNegative ? "text-foreground/25" : "text-border"}
                  strokeDasharray={isZero ? undefined : "3 3"}
                />
                <text
                  x={padLeft - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground text-xs tabular-nums"
                >
                  {tickVal}
                </text>
              </g>
            );
          })}

          {Boolean(areaPath) && (
            <path
              d={areaPath}
              fill={hasNegative ? "var(--chart-3)" : "url(#pnlAreaWash)"}
              fillOpacity={hasNegative ? 0.08 : undefined}
            />
          )}

          {monthlyTrend.map((item, idx) => {
            const centerX = padLeft + stepX * idx + stepX / 2;
            const revBar = barGeometry(item.revenue);
            const costBar = barGeometry(item.cost);

            return (
              <g key={item.label}>
                <title>
                  {`${item.label}: ${t("revenue")} ${formatVndCurrency(item.revenue)} · ${t("cost")} ${formatVndCurrency(item.cost)} · ${t("profit")} ${formatVndCurrency(item.pnl)}`}
                </title>
                <rect
                  x={centerX - barWidth - barGap / 2}
                  y={revBar.y}
                  width={barWidth}
                  height={revBar.height}
                  rx={4}
                  fill="var(--chart-1)"
                />
                <rect
                  x={centerX + barGap / 2}
                  y={costBar.y}
                  width={barWidth}
                  height={costBar.height}
                  rx={4}
                  fill="var(--chart-2)"
                />
                <text
                  x={centerX}
                  y={chartHeight - 6}
                  textAnchor="middle"
                  className="fill-muted-foreground text-xs font-medium"
                >
                  {item.label}
                </text>
              </g>
            );
          })}

          <polyline
            fill="none"
            points={polylineAttr}
            stroke="var(--chart-3)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {pnlPoints.map((pt) => (
            <circle
              key={pt.label}
              cx={pt.x}
              cy={pt.y}
              r={4.5}
              fill="var(--card)"
              stroke={pt.value < 0 ? "var(--destructive)" : "var(--chart-3)"}
              strokeWidth={2}
            >
              <title>{`${pt.label} · ${t("profit")}: ${formatVndCurrency(pt.value)}`}</title>
            </circle>
          ))}
        </svg>
      </div>
    </SectionCard>
  );
};
