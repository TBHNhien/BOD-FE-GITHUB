"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import { AnimatedNumber, DonutChart, DonutLegend, SectionCard } from "@/shared/components";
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
}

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
}: StructureDonutCardProps) => {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const hasAnyValue = items.some((item) => item.valueBillion !== null && item.valueBillion > 0);
  const total = items.reduce((sum, item) => sum + (item.valueBillion ?? 0), 0);

  return (
    <SectionCard mock={mock} titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div className="grid grid-cols-1 items-center justify-items-center gap-4 sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4">
          <div className="mx-auto w-36 max-w-40 sm:@min-[18rem]:w-full">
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
          <div
            className={cn(
              "flex w-full min-w-0 items-center",
              splitDivider &&
                "sm:@min-[18rem]:border-border sm:@min-[18rem]:border-l sm:@min-[18rem]:border-dashed sm:@min-[18rem]:pl-4",
            )}
          >
            <DonutLegend
              className="w-full grid-cols-[minmax(0,1fr)_auto]"
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              onItemClick={onItemClick}
              items={items.map((item, i) => ({
                key: item.key,
                label: item.label,
                color: colors[i % colors.length],
                value: item.valueBillion !== null ? formatBillionVnd(item.valueBillion) : "—",
                share: item.valueBillion !== null ? `${item.percent ?? 0}%` : undefined,
              }))}
            />
          </div>
        </div>
      </div>
    </SectionCard>
  );
};
