"use client";

import type { LucideIcon } from "lucide-react";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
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
  /** Click legend (VD: drill-down Tỉnh). */
  onItemClick?: (key: string) => void;
}

/** Cơ cấu doanh thu / chi phí theo hạng mục. Vòng bên trái, chú giải bên phải khi card đủ rộng. */
export const StructureDonutCard = ({
  title,
  centerLabel,
  titleIcon,
  items,
  colors,
  className,
  mock = false,
  onItemClick,
}: StructureDonutCardProps) => {
  const hasAnyValue = items.some((item) => item.valueBillion !== null && item.valueBillion > 0);
  const total = items.reduce((sum, item) => sum + (item.valueBillion ?? 0), 0);

  return (
    // Nội dung bám mép trên (không canh giữa dọc) để vòng các thẻ cùng hàng thẳng nhau dù chú giải dài ngắn khác nhau.
    <SectionCard mock={mock} titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-3.5 @min-[24rem]:gap-6">
          {/* Vòng giữ 2/5 bề rộng thẻ (tối đa 10rem), không co; chú giải chỉ dùng phần còn lại và tự cắt chữ. */}
          <div className="w-36 shrink-0 @min-[18rem]:w-2/5 @min-[18rem]:max-w-40 @min-[18rem]:self-start">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasAnyValue}
              ariaLabel={title}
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
                    {hasAnyValue ? formatBillionVnd(total) : "—"}
                  </span>
                  <span className="text-muted-foreground text-xs">{centerLabel}</span>
                </>
              }
            />
          </div>
          <DonutLegend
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
    </SectionCard>
  );
};
