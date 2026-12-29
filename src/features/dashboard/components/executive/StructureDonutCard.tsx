"use client";

import { formatDonutShare, hasDonutValue } from "@/shared/utils/donut.utils";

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
import {
  formatBillionValue,
  formatBillionVnd,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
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
  /** Giữ data-mock nhưng cho phép dùng bề mặt chuẩn ở AOP. */
  highlightMock?: boolean;
  /** Kẻ đường gạch đứt dọc ngăn cách tỷ lệ 6:6 giữa vòng Donut và cột chú giải. */
  splitDivider?: boolean;
  /** Click legend (VD: drill-down Tỉnh). */
  onItemClick?: (key: string) => void;
  /**
   * `below-split` (mặc định — chuẩn họp BOD 16/12): vòng ở trên, đường nét liền phân cách,
   * chú giải bên dưới chia 2 cột ngăn bởi vạch đứt dọc và vạch đứt ngang giữa các dòng.
   * `side`: giữ tương thích nếu có màn cũ muốn đặt vòng bên trái.
   */
  legendLayout?: "side" | "below-split";
  /** Bỏ chữ "tỷ" sau từng số khi đơn vị đã ghi trên tiêu đề nhóm (BOD 17/12, màn 1.1: "Tài Chính (đơn vị: tỷ VNĐ)"). */
  unitless?: boolean;
  /** Đang tải, lỗi tải hoặc không có quyền xem: hiện "—" vì chưa biết số, không được ghi 0. */
  unavailable?: boolean;
  /** Chỉ bật cho Cơ Cấu Dự Chi AOP: ẩn chú giải bằng 0 hoặc thiếu dữ liệu. */
  hideEmptyLegendItems?: boolean;
}

/** Cơ cấu doanh thu / chi phí theo hạng mục — chuẩn Card Biểu Đồ Tròn 2 cột (họp BOD 16/12). */
export const StructureDonutCard = ({
  title,
  centerLabel,
  titleIcon,
  items: sourceItems,
  colors,
  className,
  mock = false,
  highlightMock = true,
  splitDivider = false,
  onItemClick,
  legendLayout = "below-split",
  unitless = false,
  unavailable = false,
  hideEmptyLegendItems = false,
}: StructureDonutCardProps) => {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const formatValue = unitless ? formatBillionValue : formatBillionVnd;
  // Mặc định giữ chú giải bằng 0; chỉ Cơ Cấu Dự Chi AOP ẩn mục rỗng.
  const isEmpty = sourceItems.length === 0;
  const items: readonly RevenueStructureItem[] = isEmpty
    ? [{ key: "empty", label: centerLabel, valueBillion: unavailable ? null : 0, percent: 0 }]
    : sourceItems;
  const hasAnyValue = items.some((item) => hasDonutValue(item.valueBillion));
  const total = items.reduce((sum, item) => sum + (item.valueBillion ?? 0), 0);
  const isBelowSplit = legendLayout === "below-split";
  const legendItems: DonutLegendItem[] = items.flatMap((item, i) => {
    if (hideEmptyLegendItems && (unavailable || !hasDonutValue(item.valueBillion))) return [];
    return [
      {
        key: item.key,
        label: item.label,
        color: colors[i % colors.length],
        value: unavailable ? "—" : formatValue(item.valueBillion),
        share: unavailable ? undefined : formatDonutShare(item.percent),
      },
    ];
  });
  const hasLegend = legendItems.length > 0;
  const legendProps = {
    hoveredLabel,
    onHoverChange: setHoveredLabel,
    onItemClick: isEmpty ? undefined : onItemClick,
  };

  return (
    <SectionCard
      mock={mock}
      highlightMock={highlightMock}
      titleIcon={titleIcon}
      title={title}
      className={cn("h-full", className)}
    >
      <div className="@container">
        <div
          className={cn(
            "grid grid-cols-1 items-center justify-items-center gap-4",
            !isBelowSplit &&
              hasLegend &&
              "sm:@min-[18rem]:grid-cols-2 sm:@min-[18rem]:justify-items-stretch sm:@min-[18rem]:gap-4",
          )}
        >
          <div className={cn("mx-auto w-40 shrink-0", !isBelowSplit && "sm:@min-[18rem]:w-full")}>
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
                    {unavailable ? "—" : <AnimatedNumber value={total} format={formatValue} />}
                  </span>
                  <span className="text-muted-foreground text-xs">{centerLabel}</span>
                </>
              }
            />
          </div>
          {hasLegend &&
            (isBelowSplit ? (
              <div className="border-border w-full border-t pt-3">
                <DonutLegend columns={2} items={legendItems} {...legendProps} />
              </div>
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
            ))}
        </div>
      </div>
    </SectionCard>
  );
};
