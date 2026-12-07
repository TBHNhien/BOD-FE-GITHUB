"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { niceAxisMax, shortenSameYearLabels } from "@/shared/utils/chart-axis.utils";
import { formatNumber } from "@/shared/utils/format.utils";
import type { ChartAxisKind } from "./chart-axis";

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
  labels: readonly string[];
  bars?: readonly ComboBarSeries[];
  lines?: readonly ComboLineSeries[];
  /** Hiển thị số trên trục Y trái (VD đổi VND → tỷ). */
  formatTick?: (value: number) => string;
  /** Trần cố định của trục Y trái (VD tiến độ % = 100) thay vì tự co theo dữ liệu — tránh mốc lẻ khi số đều 0. */
  yMax?: number;
  /** Có truyền thì hiện số trên đầu mỗi cột (chuỗi cột đầu tiên). */
  formatBarValue?: (value: number) => string;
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

const WIDTH = 640;
const TIP_ROW_H = 22;

const finiteNumbers = (values: readonly (number | null)[]): number[] =>
  values.filter((value): value is number => value !== null && Number.isFinite(value));

const formatTipValue = (value: number | null | undefined) =>
  value === null || value === undefined || !Number.isFinite(value)
    ? "—"
    : formatNumber(Math.round(value * 100) / 100);

/**
 * Cột nhóm + đường (1 hoặc 2 trục Y) thuần SVG. Nhãn trục `text-base`, số trên cột `text-sm` trong viewBox 640 — đủ đọc khi co lại.
 * Rê chuột, chạm hoặc Tab vào một cột tháng → hộp số chi tiết của mọi chuỗi trong tháng đó.
 */
export const ComboChart = ({
  labels,
  bars = [],
  lines = [],
  formatTick = (value) => String(Math.round(value * 100) / 100),
  yMax,
  formatBarValue,
  rightAxis,
  formatRightTick = (value) => String(Math.round(value * 100) / 100),
  height = 236,
  ariaLabel,
  xAxis,
  yAxis,
}: ComboChartProps) => {
  const tAxis = useTranslations("common.chartAxis");
  const [active, setActive] = useState<number | null>(null);
  const hasRightAxis = Boolean(rightAxis) && lines.length > 0;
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
  const ceiling = yMax ?? niceAxisMax(maxVal);
  const floor = minVal < 0 ? -niceAxisMax(-minVal) : 0;
  // Không ép span >= 1: số < 1 tỷ (trần 0,4) sẽ đẩy mốc 0,75/1 lên trên vùng vẽ, đè chữ đơn vị.
  const span = ceiling - floor || 1;

  const rightValues = hasRightAxis ? finiteNumbers(lines.flatMap((s) => s.values)) : [];
  const rightCeiling = hasRightAxis ? niceAxisMax(Math.max(0, ...rightValues)) : ceiling;
  const rightMin = hasRightAxis ? Math.min(0, ...rightValues) : floor;
  const rightFloor = rightMin < 0 ? -niceAxisMax(-rightMin) : 0;
  const shownLabels = shortenSameYearLabels(labels);
  const rightSpan = rightCeiling - rightFloor || 1;

  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, labels.length);
  const toY = (v: number) => PAD.top + ((ceiling - v) / span) * plotH;
  const toLineY = (v: number) =>
    hasRightAxis ? PAD.top + ((rightCeiling - v) / rightSpan) * plotH : toY(v);
  const zeroY = toY(0);
  const groupW = Math.min(step * 0.72, 40);
  const barW = bars.length > 0 ? groupW / bars.length : 0;
  const ticks = [0, 1, 2, 3, 4].map((i) => floor + (span / 4) * i);
  const rightTicks = hasRightAxis
    ? [0, 1, 2, 3, 4].map((i) => rightFloor + (rightSpan / 4) * i)
    : [];

  const unit = yAxis === "none" ? "" : tAxis(yAxis);
  /** Các dòng số của tháng `i`: cột theo trục trái; đường theo trục phải nếu có. */
  const tipRows = (i: number) => [
    ...bars.map((s) => ({
      label: s.label,
      color: s.color,
      value: formatTipValue(s.values[i]),
    })),
    ...lines.map((s) => ({
      label: s.label,
      color: s.color,
      value:
        hasRightAxis && s.values[i] !== null && s.values[i] !== undefined
          ? formatRightTick(s.values[i])
          : formatTipValue(s.values[i]),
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
    const x = right + w > WIDTH - 2 ? cx - groupW / 2 - 8 - w : right;
    const y = PAD.top;
    return (
      <g pointerEvents="none" aria-hidden>
        <rect x={x} y={y} width={w} height={h} rx={8} fill="var(--card)" stroke="var(--border)" />
        <text x={x + 10} y={y + 20} className="fill-foreground text-sm font-semibold">
          {title}
        </text>
        {rows.map((row, r) => {
          const ry = y + 20 + TIP_ROW_H * (r + 1);
          return (
            <g key={row.label}>
              <rect x={x + 10} y={ry - 9} width={9} height={9} rx={2} fill={row.color} />
              <text x={x + 25} y={ry} className="fill-muted-foreground text-sm">
                {row.label}
              </text>
              <text
                x={x + w - 10}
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

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${height}`}
      role="group"
      aria-label={ariaLabel}
      className="mx-auto h-auto w-full max-w-2xl"
      onPointerLeave={() => setActive(null)}
    >
      {active !== null && (
        <rect
          x={PAD.left + step * active}
          y={PAD.top}
          width={step}
          height={plotH}
          fill="var(--muted)"
          opacity={0.6}
          pointerEvents="none"
        />
      )}
      {ticks.map((tick) => (
        <g key={tick}>
          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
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
            {formatTick(tick)}
          </text>
        </g>
      ))}

      {hasRightAxis &&
        rightTicks.map((tick) => (
          <text
            key={`right-${tick}`}
            x={WIDTH - PAD.right + 6}
            y={toLineY(tick) + 5}
            textAnchor="start"
            className="fill-muted-foreground text-base tabular-nums"
          >
            {formatRightTick(tick)}
          </text>
        ))}

      {yAxis !== "none" && (
        <text x={0} y={16} textAnchor="start" className="fill-foreground text-sm font-semibold">
          {tAxis(yAxis)}
        </text>
      )}
      {hasRightAxis && rightAxis && rightAxis !== "none" && (
        <text x={WIDTH} y={16} textAnchor="end" className="fill-foreground text-sm font-semibold">
          {tAxis(rightAxis)}
        </text>
      )}
      {xAxis !== "none" && (
        <text
          x={(PAD.left + WIDTH - PAD.right) / 2}
          y={height - 6}
          textAnchor="middle"
          className="fill-foreground text-sm font-semibold"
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
          className="fill-muted-foreground text-base"
        >
          {label}
        </text>
      ))}

      {bars.map((series, s) =>
        series.values.map((v, i) => {
          if (v === null || !Number.isFinite(v)) return null;
          const x = PAD.left + step * i + step / 2 - groupW / 2 + barW * s;
          const y = v >= 0 ? toY(v) : zeroY;
          return (
            <rect
              key={`${series.label}-${i}`}
              x={x}
              y={y}
              width={Math.max(2, barW - 1.5)}
              height={Math.max(1, Math.abs(toY(v) - zeroY))}
              rx={2}
              fill={series.color}
            />
          );
        }),
      )}

      {formatBarValue &&
        bars[0]?.values.map((v, i) => {
          if (v === null || !Number.isFinite(v)) return null;
          return (
            <text
              key={`bar-value-${i}`}
              x={PAD.left + step * i + step / 2 - groupW / 2 + barW / 2}
              y={(v >= 0 ? toY(v) : zeroY) - 5}
              textAnchor="middle"
              className="fill-foreground text-sm font-semibold tabular-nums"
            >
              {formatBarValue(v)}
            </text>
          );
        })}

      {lines.map((series) => {
        const segments: string[] = [];
        let current: string[] = [];
        series.values.forEach((value, index) => {
          if (value === null || !Number.isFinite(value)) {
            if (current.length > 0) segments.push(current.join(" "));
            current = [];
            return;
          }
          current.push(`${PAD.left + step * index + step / 2},${toLineY(value)}`);
        });
        if (current.length > 0) segments.push(current.join(" "));
        return (
          <g key={series.label}>
            {segments.map((points) => (
              <polyline
                key={points}
                fill="none"
                stroke={series.color}
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={series.dashed ? "5 4" : undefined}
                points={points}
              />
            ))}
            {!series.dashed &&
              series.values.map((v, i) => {
                if (v === null || !Number.isFinite(v)) return null;
                return (
                  <circle
                    key={`${series.label}-pt-${i}`}
                    cx={PAD.left + step * i + step / 2}
                    cy={toLineY(v)}
                    r={2.5}
                    fill="var(--card)"
                    stroke={series.color}
                    strokeWidth={1.5}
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
          role="img"
          aria-label={`${tipTitle(i)}: ${tipRows(i)
            .map((r) => `${r.label} ${r.value}`)
            .join(", ")}`}
          className="cursor-pointer outline-none"
          onPointerEnter={() => setActive(i)}
          onClick={() => setActive(i)}
          onFocus={() => setActive(i)}
          onBlur={() => setActive(null)}
        />
      ))}

      {active !== null && renderTip(active)}
    </svg>
  );
};
