"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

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

/** Tách `"1,2 tỷ (30%)"` → giá trị + phần trăm để `DonutLegend` tô `(xx%)` màu nhạt đúng chuẩn. */
const splitShare = (text: string) => {
  const match = /^(.*) \(([^()]*%)\)$/.exec(text);
  return match ? { value: match[1], share: match[2] } : { value: text, share: undefined };
};

/**
 * Cùng bố cục thẻ Doanh Thu (`StructureDonutCard legendLayout="below-split"`): vòng ở trên (`w-40`),
 * đường nét liền, chú giải `DonutLegend columns={2}` bên dưới; mỗi mục `giá trị (xx%)` cùng dòng.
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
    tooltipValue: splitShare(row.text).value,
  }));

  const sliceTotal = colored
    .filter((row) => !row.legendOnly)
    .reduce((sum, row) => sum + Math.max(0, row.value), 0);
  const legendItems = colored
    .filter((row) => !row.hideInLegend)
    .map((row) => {
      const { value, share } = splitShare(row.text);
      return {
        key: row.key ?? row.label,
        label: row.label,
        color: row.legendOnly ? undefined : row.color,
        value,
        share:
          share ??
          (!row.legendOnly && row.value >= 0
            ? calculateDonutShare(row.value, sliceTotal)
            : undefined),
      };
    });

  return (
    <SectionCard
      mock={mock}
      title={title}
      titleIcon={titleIcon}
      className={cn("h-full", className)}
    >
      <div className="@container">
        <div className="grid grid-cols-1 items-center justify-items-center gap-4">
          <div className="mx-auto w-40 shrink-0">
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
          <div className="border-border w-full border-t pt-3">
            <DonutLegend
              columns={2}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              items={legendItems}
            />
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
