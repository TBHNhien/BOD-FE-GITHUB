"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useCompactChartWidth } from "@/shared/components";
import type { AiDailyCostPoint } from "../types/ai-usage.type";
import { formatDayMonth, formatIsoDate, formatUsd } from "../utils/ai-usage.format";

interface DailyCostChartProps {
  points: AiDailyCostPoint[];
  dailyBudget: number | null;
  periodStart: string;
  periodEnd: string;
}

const CHART_HEIGHT = 220;
const PAD_LEFT = 44;
const PAD_RIGHT = 12;
const PAD_TOP = 16;
const PAD_BOTTOM = 28;
const MAX_X_LABELS = 10;
const MIN_LABEL_SPACE = 40;

export const DailyCostChart = ({
  points,
  dailyBudget,
  periodStart,
  periodEnd,
}: DailyCostChartProps) => {
  const t = useTranslations("ai.overview.dailyChart");

  const svgRef = useRef<SVGSVGElement>(null);
  const { viewWidth, compact } = useCompactChartWidth(svgRef);
  const plotW = viewWidth - PAD_LEFT - PAD_RIGHT;
  const plotH = CHART_HEIGHT - PAD_TOP - PAD_BOTTOM;
  const maxValue = Math.max(1, dailyBudget ?? 0, ...points.map((point) => point.cost));
  const yCeiling = maxValue * 1.15;
  const stepX = plotW / Math.max(1, points.length);
  const barWidth = Math.min(22, stepX * 0.62);
  const baselineY = PAD_TOP + plotH;
  const maxLabels = compact ? Math.floor(plotW / MIN_LABEL_SPACE) : MAX_X_LABELS;
  const labelEvery = Math.max(1, Math.ceil(points.length / Math.max(1, maxLabels)));
  const toY = (value: number) => PAD_TOP + plotH - (value / yCeiling) * plotH;
  const gridTicks = [0, 0.5, 1];

  return (
    <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs lg:col-span-8">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
          <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
            {formatIsoDate(periodStart)} – {formatIsoDate(periodEnd)}
          </p>
        </div>
        <div className="text-muted-foreground flex flex-wrap items-center gap-4 text-xs font-medium">
          <span className="inline-flex items-center gap-1.5">
            <span className="bg-chart-1 size-2.5 rounded-xs" />
            {t("weekday")}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="bg-chart-1/40 size-2.5 rounded-xs" />
            {t("weekend")}
          </span>
          {dailyBudget !== null && (
            <span className="inline-flex items-center gap-1.5">
              <span className="border-destructive w-3 border-t-2 border-dashed" />
              {t("dailyBudget", { value: formatUsd(dailyBudget) })}
            </span>
          )}
        </div>
      </div>

      <div className="mt-5 w-full overflow-x-auto">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${viewWidth} ${CHART_HEIGHT}`}
          className="h-56 w-full"
          role="img"
          aria-label={t("title")}
        >
          {gridTicks.map((ratio) => {
            const y = PAD_TOP + plotH * (1 - ratio);
            return (
              <g key={ratio}>
                <line
                  x1={PAD_LEFT}
                  y1={y}
                  x2={viewWidth - PAD_RIGHT}
                  y2={y}
                  stroke="currentColor"
                  className="text-border"
                  strokeDasharray={ratio === 0 ? undefined : "3 3"}
                />
                <text
                  x={PAD_LEFT - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-muted-foreground text-[11px] tabular-nums"
                >
                  {formatUsd(yCeiling * ratio)}
                </text>
              </g>
            );
          })}

          {points.map((point, idx) => {
            const centerX = PAD_LEFT + stepX * idx + stepX / 2;
            const y = toY(point.cost);
            const isLast = idx === points.length - 1;
            const nearLast = compact && points.length - 1 - idx < labelEvery;
            const showLabel = isLast || (idx % labelEvery === 0 && !nearLast);
            return (
              <g key={point.date}>
                <rect
                  x={centerX - barWidth / 2}
                  y={y}
                  width={barWidth}
                  height={Math.max(2, baselineY - y)}
                  rx={4}
                  className={point.isWeekend ? "fill-chart-1/40" : "fill-chart-1"}
                >
                  <title>{`${formatDayMonth(point.date)}: ${formatUsd(point.cost)}`}</title>
                </rect>
                {showLabel && (
                  <text
                    x={centerX}
                    y={CHART_HEIGHT - 8}
                    textAnchor="middle"
                    className="fill-muted-foreground text-[11px] font-medium tabular-nums"
                  >
                    {formatDayMonth(point.date)}
                  </text>
                )}
              </g>
            );
          })}

          {dailyBudget !== null && (
            <line
              x1={PAD_LEFT}
              y1={toY(dailyBudget)}
              x2={viewWidth - PAD_RIGHT}
              y2={toY(dailyBudget)}
              stroke="var(--destructive)"
              strokeWidth={1.5}
              strokeDasharray="6 4"
            />
          )}
        </svg>
      </div>
    </section>
  );
};
