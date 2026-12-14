"use client";

import { useState, type ReactNode } from "react";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import type { LucideIcon } from "lucide-react";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

export const PB_PALETTE = CHART_PALETTE;

export interface LegendRow {
  key?: string;
  label: string;
  value: number;
  /** Chuỗi hiển thị bên phải chú giải (đã format). */
  text: string;
  color?: string;
  /** Chỉ hiện ở chú giải (VD dòng "Tổng"), không vẽ phần vòng và không có ô màu. */
  legendOnly?: boolean;
  /** Chỉ vẽ phần vòng (VD phần "còn lại"), không ghi chú giải. */
  hideInLegend?: boolean;
}

interface LegendDonutCardProps {
  title: string;
  titleIcon?: LucideIcon;
  rows: readonly LegendRow[];
  center: ReactNode;
  ariaLabel: string;
  className?: string;
  mock?: boolean;
}

/**
 * Vòng + chú giải bên phải theo chuẩn lưới 12 cột BOD (10/12/2026):
 * - ≤ 10 dòng chú giải: chia cứng `6:6` (vòng trái, 1 cột chú giải phải).
 * - > 10 dòng chú giải: tự chẻ chú giải làm 2 cột (`6:3:3`).
 */
export const LegendDonutCard = ({
  title,
  titleIcon,
  rows,
  center,
  ariaLabel,
  className,
  mock = false,
}: LegendDonutCardProps) => {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const colored = rows.map((row, i) => ({
    ...row,
    color: row.color ?? PB_PALETTE[i % PB_PALETTE.length],
    tooltipValue: row.text.split(" (")[0],
  }));

  const legendItems = colored
    .filter((row) => !row.hideInLegend)
    .map((row) => ({
      key: row.key ?? row.label,
      label: row.label,
      color: row.legendOnly ? undefined : row.color,
      value: row.text,
    }));

  const useTwoColLegend = legendItems.length > 10;
  const midpoint = Math.ceil(legendItems.length / 2);

  return (
    <SectionCard mock={mock} title={title} titleIcon={titleIcon} className={className}>
      <div className="@container">
        <div
          className={cn(
            "grid grid-cols-1 items-center justify-items-center gap-4",
            useTwoColLegend
              ? "@min-[28rem]:grid-cols-12 @min-[28rem]:justify-items-stretch @min-[28rem]:gap-4"
              : "sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4",
          )}
        >
          <div
            className={cn(
              "mx-auto w-36 max-w-40",
              useTwoColLegend
                ? "@min-[28rem]:col-span-6 @min-[28rem]:w-full"
                : "sm:@min-[18rem]:w-full",
            )}
          >
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent
              ariaLabel={ariaLabel}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              segments={colored.filter((row) => !row.legendOnly)}
              center={center}
            />
          </div>
          {useTwoColLegend ? (
            <div className="grid w-full grid-cols-1 gap-x-4 gap-y-2 @min-[28rem]:col-span-6 @min-[28rem]:grid-cols-2">
              <DonutLegend
                className="w-full grid-cols-[minmax(0,1fr)_auto]"
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                items={legendItems.slice(0, midpoint)}
              />
              <DonutLegend
                className="w-full grid-cols-[minmax(0,1fr)_auto]"
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                items={legendItems.slice(midpoint)}
              />
            </div>
          ) : (
            <DonutLegend
              className="w-full grid-cols-[minmax(0,1fr)_auto]"
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              items={legendItems}
            />
          )}
        </div>
      </div>
    </SectionCard>
  );
};
