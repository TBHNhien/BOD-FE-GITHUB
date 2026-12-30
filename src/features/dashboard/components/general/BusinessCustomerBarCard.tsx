"use client";

import { useId, useState } from "react";
import { UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatedNumber,
  SectionCard,
  useChartReveal,
  useCompactChartWidth,
} from "@/shared/components";
import { buildAreaPath, niceAxisMax, polylineLength } from "@/shared/utils/chart-axis.utils";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { CustomerSegmentCode, CustomerSegmentMonthlyPoint } from "../../types/dashboard.type";
import { formatMonthShort } from "@/shared/utils/active-locale";

export interface CustomerPillarItem {
  key: CustomerSegmentCode;
  label: string;
  count: number;
  /** % do BE tính trên tổng. */
  percent: number;
  /** Chuyển đổi số đếm theo tỉnh, không theo khách hàng. */
  unit: "CUSTOMER" | "PROVINCE";
  color: string;
}

const W = 640;
const H = 276;
const PAD = { left: 46, right: 20, top: 44, bottom: 52 } as const;
const PLOT_H = H - PAD.top - PAD.bottom;
const TICKS = [0, 1, 2, 3, 4];

const SERIES_ACCESSOR: Record<CustomerSegmentCode, (p: CustomerSegmentMonthlyPoint) => number> = {
  PROJECT: (p) => p.projectCount,
  SAAS: (p) => p.saasCount,
  DIGITAL_TRANSFORMATION: (p) => p.digitalTransformationCount,
};

interface PlotCoord {
  x: number;
  y: number;
  val: number;
  monthIdx: number;
}

/**
 * Tách chuỗi 12 tháng thành các đoạn liên tục có giá trị > 0 (họp BOD 16/12):
 * các tháng bằng 0 không vẽ chấm và không nối đuôi/kéo đường rơi về 0 giữa các tháng trống.
 */
const buildPositiveRuns = (
  months: readonly CustomerSegmentMonthlyPoint[],
  getValue: (point: CustomerSegmentMonthlyPoint) => number,
  xAt: (idx: number) => number,
  yAt: (ratio: number) => number,
  ceiling: number,
): PlotCoord[][] => {
  const runs: PlotCoord[][] = [];
  let current: PlotCoord[] = [];

  for (let i = 0; i < months.length; i++) {
    const val = getValue(months[i]!);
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
 * Biểu đồ 3 đường phân bổ Khách hàng theo 3 mảng chính (Dự án · MebiOS · Chuyển đổi số)
 * biến động theo 12 tháng (T1–T12) trên màn 1.3 Kinh doanh (nửa trái hàng dưới).
 */
export const BusinessCustomerBarCard = ({
  items,
  monthlyTrend = [],
  total,
  mock = false,
  className,
}: {
  items: readonly CustomerPillarItem[];
  monthlyTrend?: readonly CustomerSegmentMonthlyPoint[];
  total: number;
  mock?: boolean;
  className?: string;
}) => {
  const t = useTranslations("overview.general.customerDistribution");
  const tAxis = useTranslations("common.chartAxis");
  const chartId = useId().replace(/:/g, "");
  const [hoverState, setHoverState] = useState<{ idx: number; visible: boolean }>({
    idx: 0,
    visible: false,
  });
  const [hoveredSeries, setHoveredSeries] = useState<CustomerSegmentCode | null>(null);

  const months: CustomerSegmentMonthlyPoint[] =
    monthlyTrend.length > 0
      ? [...monthlyTrend]
      : Array.from({ length: 12 }, (_, i) => ({
          month: i + 1,
          label: formatMonthShort(i + 1),
          projectCount: 0,
          saasCount: 0,
          digitalTransformationCount: 0,
        }));

  const dataSignature = months
    .map((m) => `${m.projectCount},${m.saasCount},${m.digitalTransformationCount}`)
    .join("|");
  const { ref: svgRef, revealed } = useChartReveal<SVGSVGElement>(dataSignature);
  const { viewWidth, compact } = useCompactChartWidth(svgRef, W);
  const plotW = viewWidth - PAD.left - PAD.right;

  const maxVal = Math.max(
    0,
    ...months.flatMap((m) => [m.projectCount, m.saasCount, m.digitalTransformationCount]),
  );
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
  const isTipVisible = hoveredIdx !== null && months.length > 0;
  const displayPoint = months.length > 0 ? months[displayIdx] : null;
  const activeX = months.length > 0 ? xAt(displayIdx) : PAD.left;
  const activeXPct = (activeX / viewWidth) * 100;
  const isRightHalf = displayIdx >= months.length / 2;
  const bandW = Math.min(stepW * 0.52, 26);

  return (
    <SectionCard
      mock={mock}
      titleIcon={UsersRound}
      title={t("title")}
      className={cn("h-full", className)}
      headerRight={
        <span className="text-xs tabular-nums">
          <span className="text-muted-foreground">{t("totalLabel")}: </span>
          <strong className="text-foreground font-bold">
            <AnimatedNumber value={total} format={(val) => formatNumber(Math.round(val))} />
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
              {items.map((series) => (
                <linearGradient
                  key={`grad-${series.key}`}
                  id={`${chartId}-area-${series.key}`}
                  gradientUnits="userSpaceOnUse"
                  x1={0}
                  y1={PAD.top}
                  x2={0}
                  y2={baseY}
                >
                  <stop offset="0%" stopColor={series.color} stopOpacity={0.18} />
                  <stop offset="72%" stopColor={series.color} stopOpacity={0.03} />
                  <stop offset="100%" stopColor={series.color} stopOpacity={0} />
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

            {/* Đường gióng dọc + dải nhấn bám mượt khi hover qua từng tháng. */}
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

            {/* 3 đường cho 3 mảng: chỉ vẽ các đoạn liên tục > 0, ngắt sạch tại tháng bằng 0. */}
            {items.map((series, seriesIdx) => {
              const getValue = SERIES_ACCESSOR[series.key];
              const runs = buildPositiveRuns(months, getValue, xAt, yAt, ceiling);
              if (runs.length === 0) return null;
              const delayMs = seriesIdx * 180;
              const isSeriesHovered = hoveredSeries === series.key;
              const isSeriesDimmed = hoveredSeries !== null && !isSeriesHovered;

              return (
                <g
                  key={series.key}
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
                      <g key={`${series.key}-run-${runIdx}`}>
                        {areaD !== "" && (
                          <path
                            d={areaD}
                            fill={`url(#${chartId}-area-${series.key})`}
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
                            stroke={series.color}
                            strokeWidth={isSeriesHovered ? 3.5 : 2.5}
                            strokeLinejoin="round"
                            strokeLinecap="round"
                            strokeDasharray={dashLen}
                            strokeDashoffset={revealed ? 0 : dashLen}
                            style={{
                              transition: revealed
                                ? `stroke-dashoffset 1600ms var(--ease-macos) ${delayMs}ms, stroke-width 180ms var(--ease-macos) 0ms, filter 180ms ease-out 0ms`
                                : "none",
                              filter: isSeriesHovered
                                ? `drop-shadow(0 0 6px color-mix(in srgb, ${series.color} 45%, transparent))`
                                : undefined,
                            }}
                          />
                        )}
                        {coords.map((p, dotIdx) => {
                          const isHovered = hoveredIdx === p.monthIdx;
                          return (
                            <circle
                              key={`${series.key}-${months[p.monthIdx]!.month}`}
                              cx={p.x}
                              cy={p.y}
                              r={isHovered ? 5.5 : isSeriesHovered ? 4.5 : 3.75}
                              fill="var(--card)"
                              stroke={series.color}
                              strokeWidth={isHovered || isSeriesHovered ? 2.75 : 2.25}
                              opacity={revealed ? 1 : 0}
                              style={{
                                transition: revealed
                                  ? `opacity 500ms var(--ease-macos) ${delayMs + 400 + Math.min(dotIdx * 60, 650)}ms, r 180ms var(--ease-macos) 0ms, stroke-width 180ms var(--ease-macos) 0ms, filter 180ms ease-out 0ms`
                                  : "none",
                                filter: isHovered
                                  ? `drop-shadow(0 0 5px color-mix(in srgb, ${series.color} 55%, transparent))`
                                  : undefined,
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

            {/* Nhãn trục X (T1–T12) + tiêu đề trục X + vùng bắt hover cho từng tháng. */}
            {months.map((m, i) => {
              const x = xAt(i);
              const isHovered = hoveredIdx === i;
              return (
                <g key={m.month}>
                  <text
                    x={x}
                    y={baseY + 20}
                    textAnchor="middle"
                    className={cn(
                      "text-xs tabular-nums transition-colors duration-150",
                      isHovered ? "fill-foreground font-semibold" : "fill-muted-foreground",
                    )}
                  >
                    {showMonthLabel(i) ? m.label : ""}
                  </text>
                  <rect
                    x={x - stepW / 2}
                    y={PAD.top - 8}
                    width={stepW}
                    height={PLOT_H + 34}
                    fill="transparent"
                    tabIndex={0}
                    role="img"
                    aria-label={`${m.label}: ${items
                      .map((s) => `${s.label} ${formatNumber(SERIES_ACCESSOR[s.key](m))}`)
                      .join(", ")}`}
                    className="cursor-pointer focus-visible:outline-none"
                    onPointerEnter={() => setHoverState({ idx: i, visible: true })}
                    onPointerDown={() => setHoverState({ idx: i, visible: true })}
                    onFocus={() => setHoverState({ idx: i, visible: true })}
                    onBlur={() => setHoverState((prev) => ({ ...prev, visible: false }))}
                  />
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

          {/* Tooltip bám mượt hiển thị chi tiết 3 mảng của tháng đang hover. */}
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
                {items.map((series) => {
                  const val = SERIES_ACCESSOR[series.key](displayPoint);
                  return (
                    <li
                      key={series.key}
                      className="flex items-center justify-between gap-3 tabular-nums"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          className="size-2 shrink-0 rounded-full"
                          style={{ backgroundColor: series.color }}
                        />
                        <span className="text-muted-foreground">{series.label}</span>
                      </span>
                      <strong className="text-foreground font-semibold">
                        {t(series.unit === "PROVINCE" ? "provinceUnit" : "customerUnit", {
                          count: formatNumber(val),
                        })}
                      </strong>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div className="border-border border-t pt-3">
          <ul
            className="divide-border/75 divide-y divide-dashed text-[11px]"
            onMouseLeave={() => setHoveredSeries(null)}
          >
            {items.map((item) => {
              const isRowHovered = hoveredSeries === item.key;
              const isRowDimmed = hoveredSeries !== null && !isRowHovered;
              return (
                <li
                  key={item.key}
                  onMouseEnter={() => setHoveredSeries(item.key)}
                  className={cn(
                    "-mx-2 flex cursor-pointer items-center justify-between gap-3 rounded-lg px-2 py-2 transition-all duration-150 first:pt-1 last:pb-1",
                    isRowHovered && "bg-muted/50",
                    isRowDimmed && "opacity-45",
                  )}
                >
                  <span className="inline-flex min-w-0 items-center gap-2">
                    <span
                      className={cn(
                        "size-2.5 shrink-0 rounded-xs transition-transform duration-150",
                        isRowHovered && "scale-125",
                      )}
                      style={{ backgroundColor: item.color }}
                      aria-hidden
                    />
                    <span className="text-foreground leading-snug wrap-break-word">
                      {item.label}
                    </span>
                  </span>
                  <span className="shrink-0 text-right whitespace-nowrap tabular-nums">
                    <strong className="text-foreground font-semibold">
                      <AnimatedNumber
                        value={item.count}
                        format={(val) =>
                          t(item.unit === "PROVINCE" ? "provinceUnit" : "customerUnit", {
                            count: formatNumber(Math.round(val)),
                          })
                        }
                      />
                    </strong>{" "}
                    <span className="text-muted-foreground">({formatDecimal(item.percent)}%)</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
