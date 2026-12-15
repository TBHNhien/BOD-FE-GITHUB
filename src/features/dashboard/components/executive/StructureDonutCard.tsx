"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
  AnimatedNumber,
  DonutChart,
  DonutLegend,
  SectionCard,
  type DonutLegendItem,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatVndCurrency } from "@/shared/utils/format.utils";
import type { RevenueStructureItem } from "../../types/executive.type";

interface StructureDonutCardProps {
  title: string;
  centerLabel: string;
  titleIcon: LucideIcon;
  items: readonly RevenueStructureItem[];
  /** Màu từng phần theo thứ tự (token). */
  colors: readonly string[];
  className?: string;
  /** Chỉ bật khi thẻ đang hiện số mẫu (BE chưa có API) — xem No Mock Fallback Rule. */
  mock?: boolean;
  /** Kẻ đường gạch đứt dọc ngăn cách tỷ lệ 6:6 giữa vòng Donut và cột chú giải. */
  splitDivider?: boolean;
  /** Click legend (VD: drill-down Tỉnh). */
  onItemClick?: (key: string) => void;
  /**
   * `side` (mặc định): vòng | chú giải 6:6. `below-split`: vòng ở trên, chú giải bên dưới chia 2 cột
   * ngăn bởi vạch đứt, đọc theo hàng (1 | 2, 3 | 4…) — ngoại lệ BOD cho màn 1.3 Kinh Doanh để tên hiện đủ.
   */
  legendLayout?: "side" | "below-split";
}

interface SplitLegendProps {
  items: readonly DonutLegendItem[];
  hoveredLabel: string | null;
  onHoverChange: (label: string | null) => void;
  onItemClick?: (key: string) => void;
}

const SPLIT_COLUMN_CLASS = "w-full grid-cols-[minmax(0,1fr)_auto]";

/** Chú giải dưới vòng: card hẹp 1 cột theo thứ tự; từ 17rem chia 2 cột đọc theo hàng (chẵn trái, lẻ phải). */
const SplitLegend = ({ items, ...legendProps }: SplitLegendProps) => (
  <div className="w-full min-w-0">
    <DonutLegend
      className={cn(SPLIT_COLUMN_CLASS, "@min-[17rem]:hidden")}
      items={items}
      {...legendProps}
    />
    <div className="hidden grid-cols-2 @min-[17rem]:grid">
      <DonutLegend
        className={cn(SPLIT_COLUMN_CLASS, "pr-4")}
        items={items.filter((_, i) => i % 2 === 0)}
        {...legendProps}
      />
      <DonutLegend
        className={cn(SPLIT_COLUMN_CLASS, "border-border border-l border-dashed pl-4")}
        items={items.filter((_, i) => i % 2 === 1)}
        {...legendProps}
      />
    </div>
  </div>
);

/** Cơ cấu doanh thu / chi phí theo hạng mục. Chia cột cứng 6:6 để thẳng hàng trên cả mobile lẫn desktop. */
export const StructureDonutCard = ({
  title,
  centerLabel,
  titleIcon,
  items,
  colors,
  className,
  mock = false,
  splitDivider = false,
  onItemClick,
  legendLayout = "side",
}: StructureDonutCardProps) => {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const hasAnyValue = items.some((item) => item.valueBillion !== null && item.valueBillion > 0);
  const total = items.reduce((sum, item) => sum + (item.valueBillion ?? 0), 0);
  const isBelowSplit = legendLayout === "below-split";
  const legendItems: DonutLegendItem[] = items.map((item, i) => ({
    key: item.key,
    label: item.label,
    color: colors[i % colors.length],
    value: item.valueBillion !== null ? formatBillionVnd(item.valueBillion) : "—",
  }));
  const legendProps = {
    hoveredLabel,
    onHoverChange: setHoveredLabel,
    onItemClick,
  };

  return (
    <SectionCard mock={mock} titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div
          className={cn(
            "grid grid-cols-1 items-center justify-items-center gap-4",
            !isBelowSplit &&
              "sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4",
          )}
        >
          <div className={cn("mx-auto w-36 max-w-40", !isBelowSplit && "sm:@min-[18rem]:w-full")}>
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasAnyValue}
              ariaLabel={title}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              segments={items.map((item, i) => ({
                label: item.label,
                value: item.valueBillion ?? 0,
                color: colors[i % colors.length],
                tooltipValue:
                  item.valueBillion !== null
                    ? formatVndCurrency(item.valueBillion * 1_000_000_000)
                    : undefined,
              }))}
              center={
                <>
                  <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                    {hasAnyValue ? <AnimatedNumber value={total} format={formatBillionVnd} /> : "—"}
                  </span>
                  <span className="text-muted-foreground text-xs">{centerLabel}</span>
                </>
              }
            />
          </div>
          {isBelowSplit ? (
            <SplitLegend items={legendItems} {...legendProps} />
          ) : (
            <div
              className={cn(
                "flex w-full min-w-0 items-center",
                splitDivider &&
                  "sm:@min-[18rem]:border-border sm:@min-[18rem]:border-l sm:@min-[18rem]:border-dashed sm:@min-[18rem]:pl-4",
              )}
            >
              <DonutLegend
                className="w-full grid-cols-[minmax(0,1fr)_auto]"
                items={legendItems}
                {...legendProps}
              />
            </div>
          )}
        </div>
      </div>
    </SectionCard>
  );
};
