"use client";

import { useId, useState } from "react";
import { Layers } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatedNumber,
  DonutLegend,
  SectionCard,
  useChartReveal,
  useCompactChartWidth,
} from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { buildAreaPath, niceAxisMax, polylineLength } from "@/shared/utils/chart-axis.utils";
import { cn } from "@/shared/utils/cn";
import { formatNumber } from "@/shared/utils/format.utils";
import { formatMonthShort } from "@/shared/utils/active-locale";
import { tm } from "@/shared/utils/message.utils";

export interface SubsystemAccountSeries {
  key: string;
  label: string;
  /** Số lượng account (user) theo 12 tháng T1–T12; tháng bằng 0 sẽ không nối đuôi. */
  monthlyCounts: readonly number[];
  /** Tổng account hiện tại trong kỳ (do BE trả sẵn). */
  currentCount: number;
  /** % tỷ trọng (do BE trả sẵn nếu có). */
  percent?: number;
  color?: string;
}

const W = 640;
const H = 276;
const PAD = { left: 46, right: 20, top: 44, bottom: 52 } as const;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];
const getDefaultMonths = () => Array.from({ length: 12 }, (_, i) => formatMonthShort(i + 1));

interface PlotCoord {
  x: number;
  y: number;
  val: number;
  monthIdx: number;
}

const buildPositiveRuns = (
  counts: readonly number[],
  monthCount: number,
  xAt: (idx: number) => number,
  yAt: (ratio: number) => number,
  ceiling: number,
): PlotCoord[][] => {
  const runs: PlotCoord[][] = [];
  let current: PlotCoord[] = [];

  for (let i = 0; i < monthCount; i++) {
    const val = counts[i] ?? 0;
    if (val > 0) {
      current.push({
        x: xAt(i),
        y: yAt(val / ceiling),
        val,
        monthIdx: i,
      });
    } else if (current.length > 0) {
      runs.push(current);
      current = [];
    }
  }
  if (current.length > 0) runs.push(current);
  return runs;
};

/**
 * Biểu đồ đường Số Lượng Account Theo Subsystem (MebiOS) — đặt cạnh biểu đồ Khách Hàng Theo Mảng Kinh Doanh
 * ở hàng dưới màn 1.3 Kinh Doanh (họp BOD 16/12). Mỗi subsystem là 1 đường line, đếm theo số account (user).
 */
export const MebiOsSubsystemAccountLineCard = ({
  series = [],
  monthLabels = getDefaultMonths(),
  totalAccounts = 0,
  className,
}: {
  series?: readonly SubsystemAccountSeries[];
  monthLabels?: readonly string[];
  totalAccounts?: number;
  className?: string;
}) => {
  const t = useTranslations("overview.general.subsystemAccounts");
  const tAxis = useTranslations("common.chartAxis");
  const chartId = useId().replace(/:/g, "");
  const [hoverState, setHoverState] = useState<{ idx: number; visible: boolean }>({
    idx: 0,
    visible: false,
  });
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);

  const coloredSeries = series.map((item, idx) => ({
    ...item,
    color: item.color ?? CHART_PALETTE[idx % CHART_PALETTE.length]!,
  }));

  const months =
    monthLabels.length > 0 ? monthLabels.map((label) => tm(label)) : getDefaultMonths();
  const dataSignature = coloredSeries.map((s) => `${s.key}:${s.monthlyCounts.join(",")}`).join("|");
  const { ref: svgRef, revealed } = useChartReveal<SVGSVGElement>(dataSignature);
  const { viewWidth, compact } = useCompactChartWidth(svgRef, W);
  const plotW = viewWidth - PAD.left - PAD.right;

  const maxVal = Math.max(0, ...coloredSeries.flatMap((s) => s.monthlyCounts));
  const hasAnyPoint = maxVal > 0;
  const ceiling = niceAxisMax(maxVal, { integer: true });
  const n = Math.max(1, months.length);
  const xAt = (i: number) => (n === 1 ? PAD.left + plotW / 2 : PAD.left + (plotW * i) / (n - 1));
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;
  const baseY = yAt(0);
  const stepW = n > 1 ? plotW / (n - 1) : plotW;
  // Thẻ hẹp: nhãn tháng cách một để không dính nhau.
  const showMonthLabel = (i: number) =>
    !compact || stepW >= 28 || (months.length - 1 - i) % 2 === 0;

  const hoveredIdx = hoverState.visible && hoverState.idx < months.length ? hoverState.idx : null;
  const displayIdx = Math.min(hoverState.idx, Math.max(0, months.length - 1));
  const isTipVisible = hasAnyPoint && hoveredIdx !== null && months.length > 0;
  const activeX = months.length > 0 ? xAt(displayIdx) : PAD.left;
  const activeXPct = (activeX / viewWidth) * 100;
  const isRightHalf = displayIdx >= months.length / 2;
  const bandW = Math.min(stepW * 0.52, 26);

  return (
    <SectionCard
      titleIcon={Layers}
      title={t("title")}
      className={cn("h-full", className)}
      headerRight={
        <span className="text-xs tabular-nums">
          <span className="text-muted-foreground">{t("totalLabel")}: </span>
          <strong className="text-foreground font-bold">
            <AnimatedNumber value={totalAccounts} format={(val) => formatNumber(Math.round(val))} />
          </strong>
        </span>
      }
    >
      <div className="flex flex-col gap-4 pt-1">
        <div className="relative mx-auto w-full max-w-2xl">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${viewWidth} ${H}`}
            role="group"
            aria-label={t("title")}
            className="mx-auto h-auto w-full overflow-visible"
            onPointerLeave={() => setHoverState((prev) => ({ ...prev, visible: false }))}
          >
            <defs>
              {coloredSeries.map((s) => (
                <linearGradient
                  key={`grad-${s.key}`}
                  id={`${chartId}-area-${s.key}`}
                  gradientUnits="userSpaceOnUse"
                  x1={0}
                  y1={PAD.top}
                  x2={0}
                  y2={baseY}
                >
                  <stop offset="0%" stopColor={s.color} stopOpacity={0.14} />
                  <stop offset="72%" stopColor={s.color} stopOpacity={0.02} />
                  <stop offset="100%" stopColor={s.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>

            <text x={0} y={16} className="fill-foreground text-xs font-semibold">
              {tAxis("count")}
            </text>

            {TICKS.map((i) => {
              const ratio = i / (TICKS.length - 1);
              return (
                <g key={i}>
                  <line
                    x1={PAD.left}
                    x2={viewWidth - PAD.right}
                    y1={yAt(ratio)}
                    y2={yAt(ratio)}
                    stroke="var(--border)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={PAD.left - 8}
                    y={yAt(ratio) + 4}
                    textAnchor="end"
                    className="fill-muted-foreground text-xs tabular-nums"
                  >
                    {Math.round(ceiling * ratio)}
                  </text>
                </g>
              );
            })}

            {hasAnyPoint && (
              <>
                <rect
                  x={-bandW / 2}
                  y={PAD.top}
                  width={bandW}
                  height={PLOT_H}
                  rx={4}
                  fill="var(--muted)"
                  pointerEvents="none"
                  style={{
                    transform: `translateX(${activeX}px)`,
                    opacity: isTipVisible ? 0.34 : 0,
                    transition: "transform 200ms var(--ease-macos), opacity 160ms ease-out",
                  }}
                />
                <line
                  x1={0}
                  x2={0}
                  y1={PAD.top}
                  y2={baseY}
                  stroke="var(--muted-foreground)"
                  strokeOpacity={0.45}
                  strokeDasharray="3 3"
                  pointerEvents="none"
                  style={{
                    transform: `translateX(${activeX}px)`,
                    opacity: isTipVisible ? 1 : 0,
                    transition: "transform 200ms var(--ease-macos), opacity 160ms ease-out",
                  }}
                />
              </>
            )}

            {coloredSeries.map((s, seriesIdx) => {
              const runs = buildPositiveRuns(s.monthlyCounts, months.length, xAt, yAt, ceiling);
              if (runs.length === 0) return null;
              const delayMs = Math.min(seriesIdx * 120, 600);
              const isSeriesHovered = hoveredLabel === s.label;
              const isSeriesDimmed = hoveredLabel !== null && !isSeriesHovered;

              return (
                <g
                  key={s.key}
                  style={{
                    opacity: isSeriesDimmed ? 0.2 : 1,
                    transition: "opacity 180ms ease-out",
                  }}
                >
                  {runs.map((coords, runIdx) => {
                    const polyline = coords.map((p) => `${p.x},${p.y}`).join(" ");
                    const areaD = coords.length > 1 ? buildAreaPath(coords, baseY) : "";
                    const dashLen = Math.ceil(polylineLength(coords)) + 2;

                    return (
                      <g key={`${s.key}-run-${runIdx}`}>
                        {areaD !== "" && (
                          <path
                            d={areaD}
                            fill={`url(#${chartId}-area-${s.key})`}
                            opacity={revealed ? 1 : 0}
                            pointerEvents="none"
                            style={{
                              transition: revealed
                                ? `opacity 1200ms var(--ease-macos) ${delayMs + 350}ms`
                                : "none",
                            }}
                          />
                        )}
                        {coords.length > 1 && (
                          <polyline
                            points={polyline}
                            fill="none"
                            stroke={s.color}
                            strokeWidth={isSeriesHovered ? 3.5 : 2.25}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeDasharray={dashLen}
                            strokeDashoffset={revealed ? 0 : dashLen}
                            style={{
                              transition: revealed
                                ? `stroke-dashoffset 1600ms var(--ease-macos) ${delayMs}ms, stroke-width 180ms var(--ease-macos) 0ms`
                                : "none",
                            }}
                          />
                        )}
                        {coords.map((p) => {
                          const isHovered = hoveredIdx === p.monthIdx;
                          return (
                            <circle
                              key={`${s.key}-${p.monthIdx}`}
                              cx={p.x}
                              cy={p.y}
                              r={isHovered ? 5.25 : isSeriesHovered ? 4.25 : 3.5}
                              fill="var(--card)"
                              stroke={s.color}
                              strokeWidth={isHovered || isSeriesHovered ? 2.5 : 2}
                              opacity={revealed ? 1 : 0}
                              style={{
                                transition: revealed
                                  ? `opacity 450ms var(--ease-macos) ${delayMs + 350}ms, r 180ms var(--ease-macos) 0ms`
                                  : "none",
                              }}
                            />
                          );
                        })}
                      </g>
                    );
                  })}
                </g>
              );
            })}

            {months.map((label, i) => {
              const x = xAt(i);
              const isHovered = hoveredIdx === i;
              return (
                <g key={label}>
                  <text
                    x={x}
                    y={baseY + 20}
                    textAnchor="middle"
                    className={cn(
                      "text-xs tabular-nums transition-colors duration-150",
                      isHovered ? "fill-foreground font-semibold" : "fill-muted-foreground",
                    )}
                  >
                    {showMonthLabel(i) ? label : ""}
                  </text>
                  {hasAnyPoint && (
                    <rect
                      x={x - stepW / 2}
                      y={PAD.top - 8}
                      width={stepW}
                      height={PLOT_H + 34}
                      fill="transparent"
                      tabIndex={0}
                      role="img"
                      aria-label={`${label}: ${coloredSeries
                        .map((s) => `${s.label} ${formatNumber(s.monthlyCounts[i] ?? 0)}`)
                        .join(", ")}`}
                      className="cursor-pointer focus-visible:outline-none"
                      onPointerEnter={() => setHoverState({ idx: i, visible: true })}
                      onPointerDown={() => setHoverState({ idx: i, visible: true })}
                      onFocus={() => setHoverState({ idx: i, visible: true })}
                      onBlur={() => setHoverState((prev) => ({ ...prev, visible: false }))}
                    />
                  )}
                </g>
              );
            })}

            <text
              x={PAD.left + plotW / 2}
              y={H - 8}
              textAnchor="middle"
              className="fill-muted-foreground text-xs font-medium"
            >
              {tAxis("month")}
            </text>
          </svg>

          {!hasAnyPoint && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
              <p className="bg-card/90 border-border text-muted-foreground rounded-xl border border-dashed px-4 py-2 text-center text-xs">
                {t("empty")}
              </p>
            </div>
          )}

          {isTipVisible && (
            <div
              className="border-border bg-popover text-popover-foreground pointer-events-none absolute top-2 z-10 min-w-44 rounded-xl border px-3 py-2 text-xs shadow-lg"
              style={{
                left: isRightHalf ? `calc(${activeXPct}% - 12px)` : `calc(${activeXPct}% + 12px)`,
                transform: isRightHalf ? "translateX(-100%)" : "translateX(0)",
                transition: "left 200ms var(--ease-macos), transform 200ms var(--ease-macos)",
              }}
            >
              <p className="text-foreground mb-1.5 font-semibold">{months[displayIdx]}</p>
              <ul className="space-y-1">
                {coloredSeries.map((s) => (
                  <li key={s.key} className="flex items-center justify-between gap-3 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="size-2 shrink-0 rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                      <span className="text-muted-foreground">{s.label}</span>
                    </span>
                    <strong className="text-foreground font-semibold">
                      {t("accountUnit", { count: formatNumber(s.monthlyCounts[displayIdx] ?? 0) })}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="border-border border-t pt-3">
          {coloredSeries.length > 0 ? (
            <DonutLegend
              columns={2}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              items={coloredSeries.map((s) => ({
                key: s.key,
                label: s.label,
                color: s.color,
                value: t("accountUnit", { count: formatNumber(s.currentCount) }),
                share: hasAnyPoint && s.percent === undefined ? undefined : `${s.percent ?? 0}%`,
              }))}
            />
          ) : (
            <p className="text-muted-foreground text-center text-xs">{t("emptyLegend")}</p>
          )}
        </div>
      </div>
    </SectionCard>
  );
};
