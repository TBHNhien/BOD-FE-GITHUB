"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { useCompactChartWidth } from "@/shared/components";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { niceAxisMax } from "@/shared/utils/chart-axis.utils";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { formatBillionValue } from "@/shared/utils/format.utils";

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
 * Finance 360° → Hiệu Quả: mỗi tháng MỘT cột chồng lũy kế (yêu cầu BOD 18/12), từ dưới lên:
 * Chi phí (cam, 0 → chi phí) · Đã thu (xanh nhạt, chi phí → đã thu) · Lợi nhuận ước tính
 * (xanh đậm, tới Giá trị dự án). Mỗi ranh giới đọc đúng số trên trục; khi Đã thu ≤ Chi phí,
 * Đã thu là vạch ngang trong phần cam. Lỗ (chi phí > giá trị): phần cam vượt vạch Giá trị dự án.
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
  const svgRef = useRef<SVGSVGElement>(null);
  const { viewWidth, compact } = useCompactChartWidth(svgRef);
  const tickClass = compact ? "text-xs" : "text-base";
  const titleClass = compact ? "text-xs" : "text-sm";
  const plotW = viewWidth - PAD.left - PAD.right;
  const plotH = HEIGHT - PAD.top - PAD.bottom;
  const step = plotW / Math.max(1, points.length);
  const groupW = Math.min(step * 0.72, 40);
  const toY = (v: number) => PAD.top + ((ceiling - v) / ceiling) * plotH;
  const baseY = toY(0);
  const ticks = [0, 1, 2, 3, 4].map((i) => (ceiling / 4) * i);
  const valueY = projectValue !== null && projectValue > 0 ? toY(projectValue) : null;

  return (
    <div className="@container">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${viewWidth} ${HEIGHT}`}
        role="img"
        aria-label={ariaLabel}
        className="mx-auto h-auto w-full max-w-2xl overflow-visible"
      >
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
              className={cn("fill-muted-foreground tabular-nums", tickClass)}
            >
              {formatBillionValue(Math.round(tick * 1000) / 1000)}
            </text>
          </g>
        ))}

        <text
          x={0}
          y={16}
          textAnchor="start"
          className={cn("fill-foreground font-semibold", titleClass)}
        >
          {tAxis("billionVnd")}
        </text>
        <text
          x={(PAD.left + viewWidth - PAD.right) / 2}
          y={HEIGHT - 6}
          textAnchor="middle"
          className={cn("fill-foreground font-semibold", titleClass)}
        >
          {tAxis("month")}
        </text>

        {points.map((point, i) => {
          const cx = PAD.left + step * i + step / 2;
          const stackX = cx - groupW / 2;
          const cost = point.cost;
          const collected = point.collected;
          const costTop = cost ?? 0;
          const isLoss = cost !== null && projectValue !== null && cost > projectValue;
          const showProfit = cost !== null && projectValue !== null && !isLoss;
          const collectedTop = collected !== null ? Math.max(costTop, collected) : costTop;
          const profitFrom =
            projectValue !== null ? Math.min(projectValue, collectedTop) : collectedTop;
          const collectedInsideCost =
            collected !== null && collected > 0 && cost !== null && collected <= cost;
          const tooltip = [
            point.label,
            cost !== null ? `${legend.cost}: ${formatBillionVnd(cost)}` : null,
            showProfit ? `${legend.profit}: ${formatBillionVnd(projectValue - cost)}` : null,
            collected !== null ? `${legend.collected}: ${formatBillionVnd(collected)}` : null,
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
                  width={groupW}
                  height={baseY - toY(cost)}
                  fill={CUMULATIVE_COLORS.cost}
                  shapeRendering="crispEdges"
                />
              )}
              {collected !== null && collectedTop > costTop && (
                <rect
                  x={stackX}
                  y={toY(collectedTop)}
                  width={groupW}
                  height={toY(costTop) - toY(collectedTop)}
                  fill={CUMULATIVE_COLORS.collected}
                  shapeRendering="crispEdges"
                  fillOpacity={COLLECTED_OPACITY}
                />
              )}
              {showProfit && projectValue - profitFrom > 0 && (
                <rect
                  x={stackX}
                  y={toY(projectValue)}
                  width={groupW}
                  height={toY(profitFrom) - toY(projectValue)}
                  fill={CUMULATIVE_COLORS.profit}
                  shapeRendering="crispEdges"
                />
              )}
              {collectedInsideCost && (
                <line
                  x1={stackX}
                  x2={stackX + groupW}
                  y1={toY(collected)}
                  y2={toY(collected)}
                  stroke={CUMULATIVE_COLORS.collected}
                  strokeWidth={2}
                />
              )}
              <text
                x={cx}
                y={HEIGHT - 40}
                textAnchor="middle"
                className={cn("fill-muted-foreground", tickClass)}
              >
                {!compact || step >= 28 || (points.length - 1 - i) % 2 === 0 ? point.label : ""}
              </text>
            </g>
          );
        })}

        {valueY !== null && (
          <line
            x1={PAD.left}
            x2={viewWidth - PAD.right}
            y1={valueY}
            y2={valueY}
            stroke="var(--foreground)"
            strokeOpacity={0.55}
            strokeDasharray="6 4"
            strokeWidth={1.5}
          />
        )}
        <line
          x1={PAD.left}
          x2={viewWidth - PAD.right}
          y1={baseY}
          y2={baseY}
          stroke="var(--border)"
        />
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
            className="size-2.5 rounded-xs"
            style={{
              backgroundColor: `color-mix(in oklab, ${CUMULATIVE_COLORS.collected} 40%, transparent)`,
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
