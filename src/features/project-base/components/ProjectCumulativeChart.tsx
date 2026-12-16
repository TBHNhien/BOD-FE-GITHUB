"use client";

import { useTranslations } from "next-intl";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { niceAxisMax } from "@/shared/utils/chart-axis.utils";
import { formatBillionVnd } from "@/shared/utils/format.utils";

const WIDTH = 640;
const HEIGHT = 260;
// Có tên trục đứng → PAD.top >= 44 (luật Vertical Axis Clearance).
const PAD = { left: 52, right: 16, top: 44, bottom: 64 };

/** Màu theo biên bản BOD 16/12: Chi phí cam · Lợi nhuận ước tính xanh lá đậm · Đã thu xanh lá nhạt. */
export const CUMULATIVE_COLORS = {
  cost: CHART_PALETTE[1],
  profit: CHART_PALETTE[0],
  collected: CHART_PALETTE[0],
} as const;
const COLLECTED_OPACITY = 0.4;

export interface CumulativePoint {
  label: string;
  /** Chi phí lũy kế tới cuối tháng (tỷ); `null` = tháng chưa có số, không vẽ. */
  cost: number | null;
  /** Đã thu lũy kế tới cuối tháng (tỷ). */
  collected: number | null;
}

/**
 * Finance 360° → Hiệu Quả: cột chồng lũy kế theo tháng (biên bản BOD 16/12).
 * - Có lãi: cột = Chi phí (cam) + Lợi nhuận ước tính (xanh đậm) → đỉnh cột = Giá trị dự án.
 * - Lỗ (chi phí lũy kế > giá trị): cả cột cam, cao bằng chi phí nên vượt vạch Giá trị dự án.
 * - Đã thu: cột hẹp xanh nhạt đặt cạnh. Vạch đứt ngang = Giá trị dự án.
 * Lợi nhuận ước tính = Giá trị − Chi phí do FE tính để vẽ (BE chưa trả theo tháng).
 */
export const ProjectCumulativeChart = ({
  points,
  projectValue,
  ariaLabel,
  legend,
}: {
  points: readonly CumulativePoint[];
  /** Giá trị dự án (tỷ); `null` khi chưa có hợp đồng → chỉ vẽ chi phí. */
  projectValue: number | null;
  ariaLabel: string;
  legend: { cost: string; profit: string; collected: string; value: string };
}) => {
  const tAxis = useTranslations("common.chartAxis");
  const maxVal = Math.max(
    0,
    projectValue ?? 0,
    ...points.flatMap((p) => [p.cost ?? 0, p.collected ?? 0]),
  );
  const ceiling = niceAxisMax(maxVal);
  const plotW = WIDTH - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, points.length);
  const groupW = Math.min(step * 0.72, 40);
  const stackW = groupW * 0.62;
  const collectedW = groupW - stackW - 2;
  const toY = (v: number) => PAD.top + ((ceiling - v) / ceiling) * plotH;
  const baseY = toY(0);
  const ticks = [0, 1, 2, 3, 4].map((i) => (ceiling / 4) * i);
  const valueY = projectValue !== null && projectValue > 0 ? toY(projectValue) : null;

  return (
    <div className="@container">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label={ariaLabel}
        className="mx-auto h-auto w-full max-w-2xl overflow-visible"
      >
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
              {String(Math.round(tick * 1000) / 1000).replace(".", ",")}
            </text>
          </g>
        ))}

        <text x={0} y={16} textAnchor="start" className="fill-foreground text-sm font-semibold">
          {tAxis("billionVnd")}
        </text>
        <text
          x={(PAD.left + WIDTH - PAD.right) / 2}
          y={HEIGHT - 6}
          textAnchor="middle"
          className="fill-foreground text-sm font-semibold"
        >
          {tAxis("month")}
        </text>

        {points.map((point, i) => {
          const cx = PAD.left + step * i + step / 2;
          const stackX = cx - groupW / 2;
          const cost = point.cost;
          const isLoss = cost !== null && projectValue !== null && cost > projectValue;
          const showProfit = cost !== null && projectValue !== null && !isLoss;
          const tooltip = [
            point.label,
            cost !== null ? `${legend.cost}: ${formatBillionVnd(cost)}` : null,
            showProfit ? `${legend.profit}: ${formatBillionVnd(projectValue - cost)}` : null,
            point.collected !== null
              ? `${legend.collected}: ${formatBillionVnd(point.collected)}`
              : null,
          ]
            .filter(Boolean)
            .join("\n");
          return (
            <g key={point.label}>
              <title>{tooltip}</title>
              {cost !== null && cost > 0 && (
                <rect
                  x={stackX}
                  y={toY(cost)}
                  width={stackW}
                  height={baseY - toY(cost)}
                  rx={2}
                  fill={CUMULATIVE_COLORS.cost}
                />
              )}
              {showProfit && projectValue - cost > 0 && (
                <rect
                  x={stackX}
                  y={toY(projectValue)}
                  width={stackW}
                  height={toY(cost) - toY(projectValue)}
                  rx={2}
                  fill={CUMULATIVE_COLORS.profit}
                />
              )}
              {point.collected !== null && point.collected > 0 && (
                <rect
                  x={stackX + stackW + 2}
                  y={toY(point.collected)}
                  width={collectedW}
                  height={baseY - toY(point.collected)}
                  rx={2}
                  fill={CUMULATIVE_COLORS.collected}
                  fillOpacity={COLLECTED_OPACITY}
                  stroke={CUMULATIVE_COLORS.collected}
                  strokeOpacity={0.6}
                />
              )}
              <text
                x={cx}
                y={HEIGHT - 40}
                textAnchor="middle"
                className="fill-muted-foreground text-base"
              >
                {point.label}
              </text>
            </g>
          );
        })}

        {valueY !== null && (
          <line
            x1={PAD.left}
            x2={WIDTH - PAD.right}
            y1={valueY}
            y2={valueY}
            stroke="var(--foreground)"
            strokeOpacity={0.55}
            strokeDasharray="6 4"
            strokeWidth={1.5}
          />
        )}
        <line x1={PAD.left} x2={WIDTH - PAD.right} y1={baseY} y2={baseY} stroke="var(--border)" />
      </svg>

      {/* Thẻ đủ rộng: một hàng. Thẻ hẹp (một hàng sẽ phải cuộn ngang): 2×2. */}
      <div className="text-muted-foreground mx-auto mt-2 grid w-fit max-w-full grid-cols-2 gap-x-6 gap-y-1.5 text-[11px] @min-[23rem]:flex @min-[23rem]:w-full @min-[23rem]:justify-between @min-[23rem]:gap-x-3 @min-[23rem]:whitespace-nowrap">
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-xs"
            style={{ backgroundColor: CUMULATIVE_COLORS.cost }}
          />
          {legend.cost}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-xs"
            style={{ backgroundColor: CUMULATIVE_COLORS.profit }}
          />
          {legend.profit}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span
            className="size-2.5 rounded-xs border"
            style={{
              backgroundColor: `color-mix(in oklab, ${CUMULATIVE_COLORS.collected} 40%, transparent)`,
              borderColor: CUMULATIVE_COLORS.collected,
            }}
          />
          {legend.collected}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span aria-hidden className="border-foreground/55 w-3.5 border-t-2 border-dashed" />
          {legend.value}
        </span>
      </div>
    </div>
  );
};
