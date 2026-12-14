"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { AnimatedNumber, useChartReveal } from "@/shared/components";
import { buildAreaPath, niceAxisMax, polylineLength } from "@/shared/utils/chart-axis.utils";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

export type CrmFunnelTrendKey = "lead" | "opportunity" | "won";

export interface CrmFunnelTrendSeries {
  key: CrmFunnelTrendKey;
  label: string;
  /** Tổng theo bộ lọc hiện tại (cùng số với phễu). */
  count: number;
  /** % so với Tiềm năng (cùng cách tính với phễu); `null` khi không có Tiềm năng. */
  percent: number | null;
  color: string;
}

export interface CrmFunnelTrendPoint {
  month: number;
  label: string;
  counts: Record<CrmFunnelTrendKey, number>;
}

const W = 680;
const H = 440;
// Có tên trục đứng → PAD.top >= 44, chữ đơn vị ở y=16 (luật Vertical Axis Clearance).
const PAD = { left: 46, right: 20, top: 44, bottom: 38 } as const;
const PLOT_W = W - PAD.left - PAD.right;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];

/**
 * Tiềm năng · Cơ hội · Chốt thắng phát sinh theo từng tháng:
 * - 3 đường vẽ lướt từ trái sang phải (stagger nhẹ) kèm vùng gradient dịu bên dưới.
 * - Vạch gióng dọc (crosshair) + tooltip bám mượt theo tháng đang rê chuột.
 * - Highlight 2 chiều giữa chú giải bên phải và đường tương ứng trên biểu đồ.
 */
export const CrmFunnelTrendChart = ({
  series,
  months,
  ariaLabel,
}: {
  series: readonly CrmFunnelTrendSeries[];
  months: readonly CrmFunnelTrendPoint[];
  ariaLabel: string;
}) => {
  const tAxis = useTranslations("common.chartAxis");
  const chartId = useId().replace(/:/g, "");
  const [hoverState, setHoverState] = useState<{ idx: number; visible: boolean }>({
    idx: 0,
    visible: false,
  });
  const [hoveredSeries, setHoveredSeries] = useState<CrmFunnelTrendKey | null>(null);

  const dataSignature = months
    .map((month) => series.map((item) => month.counts[item.key] ?? 0).join(","))
    .join("|");
  const { ref: svgRef, revealed } = useChartReveal<SVGSVGElement>(dataSignature);

  const maxVal = Math.max(
    0,
    ...months.flatMap((month) => series.map((item) => month.counts[item.key] ?? 0)),
  );
  const ceiling = niceAxisMax(maxVal, { integer: true });
  const n = Math.max(1, months.length);
  const xAt = (i: number) => (n === 1 ? PAD.left + PLOT_W / 2 : PAD.left + (PLOT_W * i) / (n - 1));
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * PLOT_H;
  const baseY = yAt(0);
  const stepW = n > 1 ? PLOT_W / (n - 1) : PLOT_W;

  const activeIdx = hoverState.visible && hoverState.idx < months.length ? hoverState.idx : null;
  const displayIdx = Math.min(hoverState.idx, Math.max(0, months.length - 1));
  const isTipVisible = activeIdx !== null && months.length > 0;
  const displayPoint = months.length > 0 ? months[displayIdx] : null;
  const activeX = months.length > 0 ? xAt(displayIdx) : PAD.left;
  const activeXPct = (activeX / W) * 100;
  const isRightHalf = displayIdx >= months.length / 2;
  const bandW = Math.min(stepW * 0.52, 26);

  return (
    <div className="@container">
      <div className="grid grid-cols-1 items-center gap-5 @min-[36rem]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${W} ${H}`}
            role="group"
            aria-label={ariaLabel}
            className="mx-auto h-auto w-full max-w-2xl overflow-visible"
            onPointerLeave={() => setHoverState((prev) => ({ ...prev, visible: false }))}
          >
            <defs>
              {series.map((item) => (
                <linearGradient
                  key={`grad-${item.key}`}
                  id={`${chartId}-area-${item.key}`}
                  gradientUnits="userSpaceOnUse"
                  x1={0}
                  y1={PAD.top}
                  x2={0}
                  y2={baseY}
                >
                  <stop offset="0%" stopColor={item.color} stopOpacity={0.18} />
                  <stop offset="72%" stopColor={item.color} stopOpacity={0.03} />
                  <stop offset="100%" stopColor={item.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>

            <text x={0} y={16} className="fill-foreground text-sm font-semibold">
              {tAxis("count")}
            </text>

            {TICKS.map((i) => {
              const ratio = i / (TICKS.length - 1);
              return (
                <g key={i}>
                  <line
                    x1={PAD.left}
                    x2={W - PAD.right}
                    y1={yAt(ratio)}
                    y2={yAt(ratio)}
                    stroke="var(--border)"
                    strokeDasharray="3 4"
                  />
                  <text
                    x={PAD.left - 8}
                    y={yAt(ratio) + 5}
                    textAnchor="end"
                    className="fill-muted-foreground text-base tabular-nums"
                  >
                    {formatNumber(Math.round(ceiling * ratio))}
                  </text>
                </g>
              );
            })}

            {months.length > 0 && (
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

            {series.map((item, seriesIdx) => {
              const points = months.map((month, i) => ({
                x: xAt(i),
                y: yAt((month.counts[item.key] ?? 0) / ceiling),
              }));
              const pointsAttr = points.map((p) => `${p.x},${p.y}`).join(" ");
              const areaD = buildAreaPath(points, baseY);
              const dashLen = Math.ceil(polylineLength(points)) + 2;
              const delayMs = seriesIdx * 220;
              const isSeriesHovered = hoveredSeries === item.key;
              const isSeriesDimmed = hoveredSeries !== null && !isSeriesHovered;

              return (
                <g
                  key={item.key}
                  style={{
                    opacity: isSeriesDimmed ? 0.2 : 1,
                    transition: "opacity 180ms ease-out",
                  }}
                >
                  {areaD !== "" && (
                    <path
                      d={areaD}
                      fill={`url(#${chartId}-area-${item.key})`}
                      opacity={revealed ? 1 : 0}
                      pointerEvents="none"
                      style={{
                        transition: revealed
                          ? `opacity 1400ms var(--ease-macos) ${delayMs + 450}ms`
                          : "none",
                      }}
                    />
                  )}
                  {points.length > 1 && (
                    <polyline
                      points={pointsAttr}
                      fill="none"
                      stroke={item.color}
                      strokeWidth={isSeriesHovered ? 3.5 : 2.5}
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeDasharray={dashLen}
                      strokeDashoffset={revealed ? 0 : dashLen}
                      style={{
                        transition: revealed
                          ? `stroke-dashoffset 1900ms var(--ease-macos) ${delayMs}ms, stroke-width 180ms var(--ease-macos) 0ms, filter 180ms ease-out 0ms`
                          : "none",
                        filter: isSeriesHovered
                          ? `drop-shadow(0 0 6px color-mix(in srgb, ${item.color} 45%, transparent))`
                          : undefined,
                      }}
                    />
                  )}
                  {points.map((p, i) => {
                    const isMonthHovered = activeIdx === i;
                    return (
                      <circle
                        key={months[i].month}
                        cx={p.x}
                        cy={p.y}
                        r={isMonthHovered ? 5.75 : isSeriesHovered ? 4.5 : 3.75}
                        fill="var(--card)"
                        stroke={item.color}
                        strokeWidth={isMonthHovered || isSeriesHovered ? 2.75 : 2.25}
                        opacity={revealed ? 1 : 0}
                        style={{
                          transition: revealed
                            ? `opacity 550ms var(--ease-macos) ${delayMs + 500 + Math.min(i * 70, 750)}ms, r 180ms var(--ease-macos) 0ms, stroke-width 180ms var(--ease-macos) 0ms, filter 180ms ease-out 0ms`
                            : "none",
                          filter: isMonthHovered
                            ? `drop-shadow(0 0 5px color-mix(in srgb, ${item.color} 55%, transparent))`
                            : undefined,
                        }}
                      />
                    );
                  })}
                </g>
              );
            })}

            {months.map((month, i) => (
              <g key={month.month}>
                <text
                  x={xAt(i)}
                  y={H - 10}
                  textAnchor="middle"
                  className={cn(
                    "text-base tabular-nums transition-colors duration-150",
                    activeIdx === i ? "fill-foreground font-semibold" : "fill-muted-foreground",
                  )}
                >
                  {month.label}
                </text>
                {/* Vùng bắt rê chuột / chạm / Tab cho từng tháng. */}
                <rect
                  x={xAt(i) - stepW / 2}
                  y={PAD.top - 8}
                  width={stepW}
                  height={PLOT_H + 34}
                  fill="transparent"
                  tabIndex={0}
                  role="img"
                  aria-label={`${month.label}: ${series
                    .map((item) => `${item.label} ${formatNumber(month.counts[item.key] ?? 0)}`)
                    .join(", ")}`}
                  className="cursor-pointer focus-visible:outline-none"
                  onPointerEnter={() => setHoverState({ idx: i, visible: true })}
                  onPointerDown={() => setHoverState({ idx: i, visible: true })}
                  onFocus={() => setHoverState({ idx: i, visible: true })}
                  onBlur={() => setHoverState((prev) => ({ ...prev, visible: false }))}
                />
              </g>
            ))}
          </svg>

          {displayPoint !== null && (
            <div
              aria-hidden={!isTipVisible}
              className="border-border bg-popover text-popover-foreground pointer-events-none absolute top-2 z-10 min-w-44 rounded-xl border px-3 py-2 text-xs shadow-lg"
              style={{
                left: isRightHalf ? `calc(${activeXPct}% - 12px)` : `calc(${activeXPct}% + 12px)`,
                transform: isRightHalf ? "translateX(-100%)" : "translateX(0)",
                opacity: isTipVisible ? 1 : 0,
                transition:
                  "left 200ms var(--ease-macos), transform 200ms var(--ease-macos), opacity 160ms ease-out",
              }}
            >
              <p className="text-foreground mb-1.5 font-semibold">{displayPoint.label}</p>
              <ul className="space-y-1">
                {series.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center justify-between gap-3 tabular-nums"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden
                        className="size-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-muted-foreground">{item.label}</span>
                    </span>
                    <strong className="text-foreground font-semibold">
                      {formatNumber(displayPoint.counts[item.key] ?? 0)}
                    </strong>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <ul className="divide-border divide-y text-xs" onMouseLeave={() => setHoveredSeries(null)}>
          {series.map((item) => {
            const isRowHovered = hoveredSeries === item.key;
            const isRowDimmed = hoveredSeries !== null && !isRowHovered;
            return (
              <li
                key={item.key}
                onMouseEnter={() => setHoveredSeries(item.key)}
                className={cn(
                  "-mx-2.5 flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-3 transition-all duration-150 first:pt-2 last:pb-2",
                  isRowHovered && "bg-muted/60",
                  isRowDimmed && "opacity-45",
                )}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    aria-hidden
                    className={cn(
                      "size-2.5 shrink-0 rounded-xs transition-transform duration-150",
                      isRowHovered && "scale-125",
                    )}
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-foreground">{item.label}</span>
                </span>
                <span className="text-right tabular-nums">
                  <strong className="text-foreground font-semibold">
                    <AnimatedNumber
                      value={item.count}
                      format={(val) => formatNumber(Math.round(val))}
                    />
                  </strong>{" "}
                  <span className="text-muted-foreground">
                    ({item.percent === null ? "—" : `${formatDecimal(item.percent)}%`})
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
