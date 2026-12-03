"use client";

import { useTranslations } from "next-intl";
import type { ChartAxisKind } from "@/shared/components/charts/chart-axis";

interface BarSeries {
  values: readonly number[];
  color: string;
}

interface MrrGrowthChartProps {
  labels: readonly string[];
  /** Cột nhóm — trục Y trái (tỷ đồng). */
  bars: readonly BarSeries[];
  /** Đường — trục Y phải (%). */
  lineValues: readonly number[];
  lineColor: string;
  ariaLabel: string;
  /** Tên trục — bắt buộc (luật Chart Axis Labels). */
  leftAxis: Exclude<ChartAxisKind, "none">;
  rightAxis: Exclude<ChartAxisKind, "none">;
  bottomAxis: Exclude<ChartAxisKind, "none">;
}

const WIDTH = 640;
const HEIGHT = 264;
const PAD = { left: 50, right: 54, top: 44, bottom: 54 };
const TICKS = [0, 1, 2, 3, 4];

const niceCeil = (value: number): number => {
  const magnitude = 10 ** Math.floor(Math.log10(Math.max(1e-9, value)));
  const step = [1, 2, 5, 10].find((s) => value / magnitude <= s) ?? 10;
  return step * magnitude;
};

/** Cột nhóm + đường hai trục thuần SVG (ComboChart chung chỉ có một trục). Nhãn trục dùng `text-base` trong viewBox 640 (co lại còn ~10px trên thẻ hẹp) — đủ đọc. */
export const MrrGrowthChart = ({
  labels,
  bars,
  lineValues,
  lineColor,
  ariaLabel,
  leftAxis,
  rightAxis,
  bottomAxis,
}: MrrGrowthChartProps) => {
  const tAxis = useTranslations("common.chartAxis");
  const leftMax = niceCeil(Math.max(1e-6, ...bars.flatMap((b) => b.values)));
  const rightMax = niceCeil(Math.max(1, ...lineValues));
  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, labels.length);
  const groupW = Math.min(step * 0.7, 30);
  const barW = groupW / Math.max(1, bars.length);
  const cx = (i: number) => PAD.left + step * i + step / 2;
  const yAt = (ratio: number) => PAD.top + (1 - ratio) * plotH;

  return (
    <svg
      viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
      role="img"
      aria-label={ariaLabel}
      className="mx-auto h-auto w-full max-w-2xl"
    >
      {TICKS.map((i) => {
        const ratio = i / (TICKS.length - 1);
        return (
          <g key={i}>
            <line
              x1={PAD.left}
              x2={WIDTH - PAD.right}
              y1={yAt(ratio)}
              y2={yAt(ratio)}
              stroke="var(--border)"
              strokeDasharray="3 4"
            />
            <text
              x={PAD.left - 6}
              y={yAt(ratio) + 5}
              textAnchor="end"
              className="fill-muted-foreground text-base tabular-nums"
            >
              {Math.round(leftMax * ratio * 100) / 100}
            </text>
            <text
              x={WIDTH - PAD.right + 6}
              y={yAt(ratio) + 5}
              textAnchor="start"
              className="fill-muted-foreground text-base tabular-nums"
            >
              {`${Math.round(rightMax * ratio)}%`}
            </text>
          </g>
        );
      })}

      <text x={0} y={16} textAnchor="start" className="fill-foreground text-sm font-semibold">
        {tAxis(leftAxis)}
      </text>
      <text x={WIDTH} y={16} textAnchor="end" className="fill-foreground text-sm font-semibold">
        {tAxis(rightAxis)}
      </text>
      <text
        x={(PAD.left + WIDTH - PAD.right) / 2}
        y={HEIGHT - 6}
        textAnchor="middle"
        className="fill-foreground text-sm font-semibold"
      >
        {tAxis(bottomAxis)}
      </text>

      {labels.map((label, i) => (
        <text
          key={label}
          x={cx(i)}
          y={HEIGHT - 30}
          textAnchor="middle"
          className="fill-muted-foreground text-base"
        >
          {label}
        </text>
      ))}

      {bars.map((series, s) =>
        series.values.map((value, i) => {
          const y = yAt(value / leftMax);
          return (
            <rect
              key={`bar-${s}-${labels[i]}`}
              x={cx(i) - groupW / 2 + barW * s}
              y={y}
              width={Math.max(2, barW - 1)}
              height={Math.max(1, PAD.top + plotH - y)}
              rx={2}
              fill={series.color}
            />
          );
        }),
      )}

      <polyline
        fill="none"
        stroke={lineColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={lineValues.map((v, i) => `${cx(i)},${yAt(v / rightMax)}`).join(" ")}
      />
      {lineValues.map((v, i) => (
        <circle
          key={`pt-${labels[i]}`}
          cx={cx(i)}
          cy={yAt(v / rightMax)}
          r={2.5}
          fill="var(--card)"
          stroke={lineColor}
          strokeWidth={1.5}
        />
      ))}
    </svg>
  );
};
