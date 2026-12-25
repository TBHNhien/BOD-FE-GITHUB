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
  /** Phần trăm từ BE; null giữ trạng thái thiếu dữ liệu, không tự tính. */
  share?: string | null;
  /** Chỉ hiện ở chú giải (VD dòng "Tổng"), không vẽ phần vòng và không có ô màu. */
  legendOnly?: boolean;
  /** Chỉ vẽ phần vòng (VD phần "còn lại"), không ghi chú giải. */
  hideInLegend?: boolean;
}

interface LegendDonutCardProps {
  title: string;
  titleIcon?: LucideIcon;
  wrapTitle?: boolean;
  rows: readonly LegendRow[];
  center: ReactNode;
  emptyMessage?: string;
  ariaLabel: string;
  className?: string;
  mock?: boolean;
  legendLayout?: "side" | "below-split";
}

/** Tách `"1,2 tỷ (30%)"` → giá trị + phần trăm để `DonutLegend` tô `(xx%)` màu nhạt đúng chuẩn. */
const splitShare = (text: string) => {
  const match = /^(.*) \(([^()]*%)\)$/.exec(text);
  return match ? { value: match[1], share: match[2] } : { value: text, share: undefined };
};

/**
 * `below-split`: vòng 160px trên, chú giải chung chia 2 cột bên dưới.
 * `side`: vòng + chú giải theo chuẩn lưới 12 cột BOD (10/12/2026):
 * - ≤ 10 dòng chú giải: chia cứng `6:6` (vòng trái, 1 cột chú giải phải).
 * - > 10 dòng chú giải: tự chẻ chú giải làm 2 cột (`6:3:3`).
 */
export const LegendDonutCard = ({
  title,
  titleIcon,
  wrapTitle,
  rows,
  center,
  emptyMessage,
  ariaLabel,
  className,
  mock = false,
  legendLayout = "below-split",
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
  const getShare = (row: LegendRow) => {
    if (row.share !== undefined) return row.share ?? undefined;
    if (row.legendOnly || row.value < 0) return undefined;
    const share = splitShare(row.text).share;
    if (share !== undefined) return share;
    if (row.text.includes("%")) return undefined;
    return calculateDonutShare(row.value, sliceTotal);
  };
  const legendItems = colored
    .filter((row) => !row.hideInLegend)
    .map((row) => ({
      key: row.key ?? row.label,
      label: row.label,
      color: row.legendOnly ? undefined : row.color,
      value: splitShare(row.text).value,
      share: getShare(row),
    }));

  const useTwoColLegend = legendItems.length > 10;
  const isBelowSplit = legendLayout === "below-split";
  // 1–2 mục mà chia 2 cột thì cột quá hẹp, mất tên (VD chỉ có một gói) → 1 cột full-width như thẻ nhiều mục.
  const isFewItems = legendItems.length <= 2;
  let columns: 1 | 2 | undefined;
  let legendClassName: string | undefined = "w-full grid-cols-[minmax(0,1fr)_auto]";
  if (isBelowSplit) {
    columns = isFewItems ? 1 : 2;
    if (!isFewItems) legendClassName = undefined;
  }

  return (
    <SectionCard
      mock={mock}
      title={title}
      titleIcon={titleIcon}
      wrapTitle={wrapTitle}
      className={cn("h-full", className)}
    >
      <div className="@container">
        <div
          className={cn(
            "grid grid-cols-1 items-center justify-items-center gap-4",
            !isBelowSplit &&
              (useTwoColLegend
                ? "@min-[28rem]:grid-cols-12 @min-[28rem]:justify-items-stretch @min-[28rem]:gap-4"
                : "sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4"),
          )}
        >
          <div
            className={cn(
              isBelowSplit ? "mx-auto w-40 shrink-0" : "mx-auto w-36 max-w-40",
              !isBelowSplit &&
                (useTwoColLegend
                  ? "@min-[28rem]:col-span-6 @min-[28rem]:w-full"
                  : "sm:@min-[18rem]:w-full"),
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
              center={emptyMessage ? undefined : center}
            />
          </div>
          <div
            className={cn(
              "w-full min-w-0",
              isBelowSplit
                ? "border-border border-t pt-3"
                : useTwoColLegend && "@min-[28rem]:col-span-6",
            )}
          >
            {emptyMessage ? (
              <p className="text-muted-foreground text-center text-sm">{emptyMessage}</p>
            ) : (
              <DonutLegend
                columns={columns}
                className={legendClassName}
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                items={legendItems}
              />
            )}
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
