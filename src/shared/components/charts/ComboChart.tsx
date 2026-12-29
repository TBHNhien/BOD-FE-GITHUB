"use client";

import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import {
  buildAreaPath,
  niceAxisMax,
  polylineLength,
  shortenSameYearLabels,
} from "@/shared/utils/chart-axis.utils";
import { cn } from "@/shared/utils/cn";
import { formatChartBillionValue, formatNumber } from "@/shared/utils/format.utils";
import type { ChartAxisKind } from "./chart-axis";
import { useChartReveal } from "./use-chart-reveal";
import { useChartViewWidth } from "./use-chart-view-width";
import { tl } from "@/shared/utils/literal.utils";

export interface ComboBarSeries {
  label: string;
  color: string;
  values: readonly (number | null)[];
}

export interface ComboLineSeries {
  label: string;
  color: string;
  values: readonly (number | null)[];
  dashed?: boolean;
}

interface ComboChartProps {
  /** Persistent selection for charts that drive period details. */
  selectedIndex?: number;
  /** Optional neutral colour for bars outside the persistent selection. */
  inactiveBarColor?: string;
  onSelectIndex?: (index: number) => void;
  labels: readonly string[];
  bars?: readonly ComboBarSeries[];
  lines?: readonly ComboLineSeries[];
  /** Hiển thị số trên trục Y trái (VD đổi VND → tỷ). */
  formatTick?: (value: number) => string;
  /** Trần cố định của trục Y trái (VD tiến độ % = 100) thay vì tự co theo dữ liệu — tránh mốc lẻ khi số đều 0. */
  yMax?: number;
  /** Có truyền thì hiện số trên đầu mỗi cột (chuỗi cột đầu tiên). */
  formatBarValue?: (value: number) => string;
  /** Đánh dấu cột khác 0 quá thấp để nhìn thấy, đồng thời bỏ cột bằng 0. */
  showSmallBars?: boolean;
  /** Trục Y phải (tùy chọn) — khi khai báo, các đường `lines` vẽ theo thang đo độc lập bên phải. */
  rightAxis?: ChartAxisKind;
  /** Hiển thị số trên trục Y phải (VD `${Math.round(v)}%`). */
  formatRightTick?: (value: number) => string;
  height?: number;
  ariaLabel: string;
  /** Trục ngang — bắt buộc, cho người xem biết cột/đường đang chạy theo gì. */
  xAxis: ChartAxisKind;
  /** Trục đứng trái — bắt buộc, nêu rõ đơn vị của số trên trục. */
  yAxis: ChartAxisKind;
}

const TIP_ROW_H = 22;

const finiteNumbers = (values: readonly (number | null)[]): number[] =>
  values.filter((value): value is number => value !== null && Number.isFinite(value));

const formatTipValue = (value: number | null | undefined, axis: ChartAxisKind) => {
  if (value === null || value === undefined || !Number.isFinite(value)) return "0";
  if (axis === "billionVnd") return formatChartBillionValue(value);
  return formatNumber(Math.round(value * 100) / 100);
};

/**
 * Cột nhóm + đường (1 hoặc 2 trục Y) thuần SVG. Nhãn trục `text-base`, số trên cột `text-sm` trong viewBox rộng tối đa 640, hẹp theo thẻ để chữ vẫn đọc được trên điện thoại.
 * - Cột mọc mượt từ gốc trục 0 kèm stagger nhẹ T1 → T12 (`--ease-macos`).
 * - Đường line vẽ lướt từ trái sang phải kèm vùng gradient dịu bên dưới.
 * - Rê chuột, chạm hoặc Tab → vạch gióng dọc (crosshair) + tooltip bám mượt theo từng tháng.
 */
export const ComboChart = ({
  labels: rawLabels,
  selectedIndex,
  inactiveBarColor,
  onSelectIndex,
  bars = [],
  lines = [],
  formatTick,
  yMax,
  formatBarValue,
  showSmallBars = false,
  rightAxis,
  formatRightTick = (value) => String(Math.round(value * 100) / 100),
  height = 236,
  ariaLabel,
  xAxis,
  yAxis,
}: ComboChartProps) => {
  const labels = rawLabels.map((label) => tl(label));
  const tAxis = useTranslations("common.chartAxis");
  const chartId = useId().replace(/:/g, "");
  const { ref: svgRef, revealed } = useChartReveal<SVGSVGElement>();
  const viewWidth = useChartViewWidth(svgRef);
  const [hoverState, setHoverState] = useState<{ idx: number; visible: boolean }>({
    idx: 0,
    visible: false,
  });

  const hasRightAxis = Boolean(rightAxis) && lines.length > 0;
  // Thẻ hẹp: tên trục lên `text-base` để còn ~11px như số trên trục.
  const axisTitleClass = cn(
    "fill-foreground font-semibold",
    viewWidth < 640 ? "text-base" : "text-sm",
  );
  // Có tên trục đứng thì PAD.top >= 44 (chữ đơn vị y=16, dấu nặng/ngoặc tiếng Việt xuống y=20, số tick cao nhất vươn tới y=37 → cách thoáng 17px).
  const PAD = {
    left: 52,
    right: hasRightAxis ? 52 : 16,
    top: yAxis === "none" && (!hasRightAxis || rightAxis === "none") ? 18 : 44,
    bottom: xAxis === "none" ? 32 : 64,
  };
  const leftValues = finiteNumbers(
    hasRightAxis ? bars.flatMap((s) => s.values) : [...bars, ...lines].flatMap((s) => s.values),
  );
  const maxVal = Math.max(0, ...leftValues);
  const minVal = Math.min(0, ...leftValues);
  const ceiling = yMax ?? (maxVal === 0 && minVal < 0 && showSmallBars ? 0 : niceAxisMax(maxVal));
  const floor = minVal < 0 ? -niceAxisMax(-minVal) : 0;
  // Không ép span >= 1: số < 1 tỷ (trần 0,4) sẽ đẩy mốc 0,75/1 lên trên vùng vẽ, đè chữ đơn vị.
  const span = ceiling - floor || 1;
  const formatLeftTick =
    formatTick ??
    (yAxis === "billionVnd"
      ? (value: number) => formatChartBillionValue(value, span / 4)
      : (value: number) => String(Math.round(value * 100) / 100));
  const ticks = [0, 1, 2, 3, 4].map((i) => floor + (span / 4) * i);
  if (showSmallBars) {
    // Giữ nhãn có nhiều chữ số thập phân trong khung SVG trên điện thoại.
    PAD.left = Math.max(PAD.left, ...ticks.map((tick) => formatLeftTick(tick).length * 10 + 6));
  }

  const rightValues = hasRightAxis ? finiteNumbers(lines.flatMap((s) => s.values)) : [];
  const rightCeiling = hasRightAxis ? niceAxisMax(Math.max(0, ...rightValues)) : ceiling;
  const rightMin = hasRightAxis ? Math.min(0, ...rightValues) : floor;
  const rightFloor = rightMin < 0 ? -niceAxisMax(-rightMin) : 0;
  const shownLabels = shortenSameYearLabels(labels);
  const rightSpan = rightCeiling - rightFloor || 1;

  const plotW = viewWidth - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, labels.length);
  const toY = (v: number) => PAD.top + ((ceiling - v) / span) * plotH;
  const toLineY = (v: number) =>
    hasRightAxis ? PAD.top + ((rightCeiling - v) / rightSpan) * plotH : toY(v);
  const zeroY = toY(0);
  const lineBaseY = Math.max(PAD.top, Math.min(PAD.top + plotH, toLineY(0)));
  const groupW = Math.min(step * 0.72, 40);
  const barW = bars.length > 0 ? groupW / bars.length : 0;
  // Cột quá sát nhau thì chỉ ghi nhãn cách quãng (mỗi ký tự ~9 đơn vị ở `text-base`).
  const longestLabel = Math.max(0, ...shownLabels.map((label) => label.length));
  const labelStride = Math.max(1, Math.ceil((longestLabel * 9 + 4) / step));
  const rightTicks = hasRightAxis
    ? [0, 1, 2, 3, 4].map((i) => rightFloor + (rightSpan / 4) * i)
    : [];

  const active = hoverState.visible && hoverState.idx < labels.length ? hoverState.idx : null;
  const highlightedIndex = selectedIndex ?? active;
  const displayIdx = Math.min(hoverState.idx, Math.max(0, labels.length - 1));
  const isTipVisible = active !== null && labels.length > 0;

  const unit = yAxis === "none" ? "" : tAxis(yAxis);
  /** Các dòng số của tháng `i`: cột theo trục trái; đường theo trục phải nếu có. */
  const tipRows = (i: number) => [
    ...bars.map((s) => ({
      label: s.label,
      color: s.color,
      value: formatTipValue(s.values[i], yAxis),
    })),
    ...lines.map((s) => ({
      label: s.label,
      color: s.color,
      value:
        hasRightAxis && s.values[i] !== null && s.values[i] !== undefined
          ? formatRightTick(s.values[i])
          : formatTipValue(s.values[i], yAxis),
    })),
  ];
  const tipTitle = (i: number) => (unit ? `${labels[i]} · ${unit}` : labels[i]);

  const renderTip = (i: number) => {
    const rows = tipRows(i);
    const title = tipTitle(i);
    const longest = Math.max(title.length, ...rows.map((r) => r.label.length + r.value.length + 3));
    const w = Math.min(280, Math.max(140, longest * 7.5 + 40));
    const h = 30 + rows.length * TIP_ROW_H;
    const cx = PAD.left + step * i + step / 2;
    // Đặt bên phải nhóm cột; tràn mép phải thì lật sang trái.
    const right = cx + groupW / 2 + 8;
    const rawX = right + w > viewWidth - 2 ? cx - groupW / 2 - 8 - w : right;
    const x = Math.max(2, Math.min(viewWidth - w - 2, rawX));
    const y = PAD.top;
    return (
      <g
        pointerEvents="none"
        aria-hidden
        style={{
          transform: `translate(${x}px, ${y}px)`,
          opacity: isTipVisible ? 1 : 0,
          transition: "transform 200ms var(--ease-macos), opacity 160ms ease-out",
          filter: "drop-shadow(0 8px 18px rgba(23, 37, 30, 0.12))",
        }}
      >
        <rect x={0} y={0} width={w} height={h} rx={10} fill="var(--card)" stroke="var(--border)" />
        <text x={10} y={20} className="fill-foreground text-sm font-semibold">
          {title}
        </text>
        {rows.map((row, r) => {
          const ry = 20 + TIP_ROW_H * (r + 1);
          return (
            <g key={row.label}>
              <rect x={10} y={ry - 9} width={9} height={9} rx={2} fill={row.color} />
              <text x={25} y={ry} className="fill-muted-foreground text-sm">
                {row.label}
              </text>
              <text
                x={w - 10}
                y={ry}
                textAnchor="end"
                className="fill-foreground text-sm font-semibold tabular-nums"
              >
                {row.value}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  const areaTopOpacity = bars.length > 0 ? 0.13 : 0.22;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${viewWidth} ${height}`}
      role="group"
      aria-label={ariaLabel}
      className="mx-auto h-auto w-full max-w-2xl overflow-visible"
      onPointerLeave={() => setHoverState((prev) => ({ ...prev, visible: false }))}
    >
      {lines.length > 0 && (
        <defs>
          {lines.map((series, idx) =>
            series.dashed ? null : (
              <linearGradient
                key={`grad-${series.label}`}
                id={`${chartId}-line-${idx}`}
                gradientUnits="userSpaceOnUse"
                x1={0}
                y1={PAD.top}
                x2={0}
                y2={lineBaseY}
              >
                <stop offset="0%" stopColor={series.color} stopOpacity={areaTopOpacity} />
                <stop offset="75%" stopColor={series.color} stopOpacity={areaTopOpacity * 0.18} />
                <stop offset="100%" stopColor={series.color} stopOpacity={0} />
              </linearGradient>
            ),
          )}
        </defs>
      )}

      {labels.length > 0 && (
        <>
          <rect
            x={0}
            y={PAD.top}
            width={step}
            height={plotH}
            rx={4}
            fill="var(--muted)"
            pointerEvents="none"
            style={{
              transform: `translateX(${PAD.left + step * displayIdx}px)`,
              opacity: isTipVisible ? 0.34 : 0,
              transition: "transform 200ms var(--ease-macos), opacity 160ms ease-out",
            }}
          />
          <line
            x1={0}
            x2={0}
            y1={PAD.top}
            y2={PAD.top + plotH}
            stroke="var(--muted-foreground)"
            strokeOpacity={0.45}
            strokeDasharray="3 3"
            pointerEvents="none"
            style={{
              transform: `translateX(${PAD.left + step * displayIdx + step / 2}px)`,
              opacity: isTipVisible ? 1 : 0,
              transition: "transform 200ms var(--ease-macos), opacity 160ms ease-out",
            }}
          />
        </>
      )}

      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={PAD.left}
            x2={viewWidth - PAD.right}
            y1={toY(tick)}
            y2={toY(tick)}
            stroke="var(--border)"
            strokeDasharray="3 4"
          />
          <text
            x={PAD.left - 6}
            y={toY(tick) + 5}
            textAnchor="end"
            className="fill-muted-foreground text-base tabular-nums"
          >
            {formatLeftTick(tick)}
          </text>
        </g>
      ))}

      {hasRightAxis &&
        rightTicks.map((tick) => (
          <text
            key={`right-${tick}`}
            x={viewWidth - PAD.right + 6}
            y={toLineY(tick) + 5}
            textAnchor="start"
            className="fill-muted-foreground text-base tabular-nums"
          >
            {formatRightTick(tick)}
          </text>
        ))}

      {yAxis !== "none" && (
        <text x={0} y={16} textAnchor="start" className={axisTitleClass}>
          {tAxis(yAxis)}
        </text>
      )}
      {hasRightAxis && rightAxis && rightAxis !== "none" && (
        <text x={viewWidth} y={16} textAnchor="end" className={axisTitleClass}>
          {tAxis(rightAxis)}
        </text>
      )}
      {xAxis !== "none" && (
        <text
          x={(PAD.left + viewWidth - PAD.right) / 2}
          y={height - 6}
          textAnchor="middle"
          className={axisTitleClass}
        >
          {tAxis(xAxis)}
        </text>
      )}

      {shownLabels.map((label, i) => (
        <text
          key={labels[i]}
          x={PAD.left + step * i + step / 2}
          y={xAxis === "none" ? height - 9 : height - 40}
          textAnchor="middle"
          className={cn(
            "text-base transition-colors duration-150",
            highlightedIndex === i ? "fill-foreground font-semibold" : "fill-muted-foreground",
          )}
        >
          {i % labelStride === 0 && label}
        </text>
      ))}

      {bars.map((series, s) =>
        series.values.map((v, i) => {
          if (v === null || !Number.isFinite(v)) return null;
          if (showSmallBars && v === 0) return null;
          const x = PAD.left + step * i + step / 2 - groupW / 2 + barW * s;
          const targetY = v >= 0 ? toY(v) : zeroY;
          const scaledHeight = Math.abs(toY(v) - zeroY);
          const width = Math.max(2, barW - 1.5);
          const staggerMs = Math.min(i * 45, 520);
          const isHoveredMonth = highlightedIndex === i;
          const isDimmed = highlightedIndex !== null && !isHoveredMonth;
          const isInactive = selectedIndex !== undefined && selectedIndex !== i;
          const barColor = isInactive ? (inactiveBarColor ?? series.color) : series.color;
          const barOpacity = isDimmed && !(isInactive && inactiveBarColor) ? 0.38 : 1;
          if (showSmallBars && scaledHeight < 4) {
            const markerY = zeroY + (v < 0 ? 2 : -2);
            return (
              <line
                key={`${series.label}-${i}`}
                x1={x}
                x2={x + width}
                y1={markerY}
                y2={markerY}
                stroke={barColor}
                strokeWidth={2}
                vectorEffect="non-scaling-stroke"
                opacity={revealed ? barOpacity : 0}
                style={{ transition: "opacity 180ms ease-out, stroke 180ms ease-out" }}
              />
            );
          }
          return (
            <rect
              key={`${series.label}-${i}`}
              x={x}
              y={targetY}
              width={width}
              height={Math.max(1, scaledHeight)}
              rx={2}
              fill={barColor}
              opacity={barOpacity}
              style={{
                transform: revealed ? "scaleY(1)" : "scaleY(0)",
                transformBox: "view-box",
                transformOrigin: `0px ${zeroY}px`,
                transition: `transform 1350ms var(--ease-macos) ${staggerMs}ms, y 1350ms var(--ease-macos) ${staggerMs}ms, height 1350ms var(--ease-macos) ${staggerMs}ms, opacity 180ms ease-out 0ms, fill 180ms ease-out 0ms, filter 180ms ease-out 0ms`,
                filter: isHoveredMonth
                  ? `drop-shadow(0 2px 6px color-mix(in srgb, ${series.color} 35%, transparent))`
                  : undefined,
              }}
            />
          );
        }),
      )}

      {formatBarValue &&
        bars[0]?.values.map((v, i) => {
          if (v === null || !Number.isFinite(v)) return null;
          const isDimmed = highlightedIndex !== null && highlightedIndex !== i;
          return (
            <text
              key={`bar-value-${i}`}
              x={PAD.left + step * i + step / 2 - groupW / 2 + barW / 2}
              y={(v >= 0 ? toY(v) : zeroY) - 5}
              textAnchor="middle"
              opacity={revealed ? (isDimmed ? 0.38 : 1) : 0}
              className="fill-foreground text-sm font-semibold tabular-nums"
              style={{
                transition: `opacity ${active !== null ? "180ms ease-out 0ms" : `600ms var(--ease-macos) ${650 + Math.min(i * 45, 500)}ms`}`,
              }}
            >
              {formatBarValue(v)}
            </text>
          );
        })}

      {lines.map((series, seriesIdx) => {
        const segments: { x: number; y: number }[][] = [];
        let current: { x: number; y: number }[] = [];
        series.values.forEach((value, index) => {
          if (value === null || !Number.isFinite(value)) {
            if (current.length > 0) segments.push(current);
            current = [];
            return;
          }
          current.push({ x: PAD.left + step * index + step / 2, y: toLineY(value) });
        });
        if (current.length > 0) segments.push(current);
        const seriesDelay = 180 + seriesIdx * 220;

        return (
          <g key={series.label}>
            {!series.dashed &&
              segments.map((pts, segIdx) => {
                if (pts.length < 2) return null;
                const d = buildAreaPath(pts, lineBaseY);
                return (
                  <path
                    key={`area-${segIdx}`}
                    d={d}
                    fill={`url(#${chartId}-line-${seriesIdx})`}
                    opacity={revealed ? 1 : 0}
                    pointerEvents="none"
                    style={{
                      transition: revealed
                        ? `opacity 1400ms var(--ease-macos) ${seriesDelay + 420}ms`
                        : "none",
                    }}
                  />
                );
              })}

            {segments.map((pts, segIdx) => {
              const pointsAttr = pts.map((p) => `${p.x},${p.y}`).join(" ");
              if (series.dashed) {
                return (
                  <polyline
                    key={`dashed-${segIdx}`}
                    fill="none"
                    stroke={series.color}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray="5 4"
                    opacity={revealed ? 1 : 0}
                    points={pointsAttr}
                    style={{
                      transition: revealed
                        ? `opacity 1100ms var(--ease-macos) ${seriesDelay + 240}ms`
                        : "none",
                    }}
                  />
                );
              }
              const dashLen = Math.ceil(polylineLength(pts)) + 2;
              return (
                <polyline
                  key={`solid-${segIdx}`}
                  fill="none"
                  stroke={series.color}
                  strokeWidth={2.25}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray={dashLen}
                  strokeDashoffset={revealed ? 0 : dashLen}
                  points={pointsAttr}
                  style={{
                    transition: revealed
                      ? `stroke-dashoffset 1900ms var(--ease-macos) ${seriesDelay}ms`
                      : "none",
                  }}
                />
              );
            })}

            {!series.dashed &&
              series.values.map((v, i) => {
                if (v === null || !Number.isFinite(v)) return null;
                const isHoveredMonth = highlightedIndex === i;
                return (
                  <circle
                    key={`${series.label}-pt-${i}`}
                    cx={PAD.left + step * i + step / 2}
                    cy={toLineY(v)}
                    r={isHoveredMonth ? 5 : 2.75}
                    fill="var(--card)"
                    stroke={series.color}
                    strokeWidth={isHoveredMonth ? 2.5 : 1.75}
                    opacity={revealed ? 1 : 0}
                    style={{
                      transition: revealed
                        ? `opacity 550ms var(--ease-macos) ${seriesDelay + 500 + Math.min(i * 65, 700)}ms, r 180ms var(--ease-macos) 0ms, stroke-width 180ms var(--ease-macos) 0ms, filter 180ms ease-out 0ms`
                        : "none",
                      filter: isHoveredMonth
                        ? `drop-shadow(0 0 5px color-mix(in srgb, ${series.color} 55%, transparent))`
                        : undefined,
                    }}
                  />
                );
              })}
          </g>
        );
      })}

      {/* Vùng bắt hover/chạm/Tab cho từng tháng — trong suốt, nằm trên cột để cả cột thấp cũng dễ trỏ. */}
      {labels.map((label, i) => (
        <rect
          key={`hit-${label}`}
          x={PAD.left + step * i}
          y={PAD.top}
          width={step}
          height={plotH}
          fill="transparent"
          tabIndex={0}
          role={onSelectIndex ? "button" : "img"}
          aria-pressed={onSelectIndex ? selectedIndex === i : undefined}
          aria-label={`${tipTitle(i)}: ${tipRows(i)
            .map((r) => `${r.label} ${r.value}`)
            .join(", ")}`}
          className="focus-visible:stroke-ring cursor-pointer outline-none focus-visible:stroke-2"
          onPointerEnter={() => setHoverState({ idx: i, visible: true })}
          onClick={() => {
            setHoverState({ idx: i, visible: true });
            onSelectIndex?.(i);
          }}
          onKeyDown={(event) => {
            if (onSelectIndex && (event.key === "Enter" || event.key === " ")) {
              event.preventDefault();
              onSelectIndex(i);
            }
          }}
          onFocus={() => setHoverState({ idx: i, visible: true })}
          onBlur={() => setHoverState((prev) => ({ ...prev, visible: false }))}
        />
      ))}

      {labels.length > 0 && renderTip(displayIdx)}
    </svg>
  );
};
