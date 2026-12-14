"use client";

import { useState, type ReactNode } from "react";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { UsersRound, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AnimatedNumber,
  DonutChart,
  DonutLegend,
  type DonutLegendItem,
  SectionCard,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

const DEFAULT_PALETTE = CHART_PALETTE;

export interface HrDonutRow {
  code: string;
  label: string;
  headcount: number;
}

interface HrDonutCardProps {
  title: string;
  subtitle: string;
  centerLabel: string;
  ariaLabel: string;
  titleIcon?: LucideIcon;
  rows: readonly HrDonutRow[];
  /** Sắp giảm dần theo số người (VD cơ cấu theo phòng ban). */
  sortDesc?: boolean;
  /** Màu từng phần theo thứ tự (token); mặc định bảng màu chung. */
  palette?: readonly string[];
  mock?: boolean;
  className?: string;
  /** Dòng tổng hợp bổ sung vào cùng bảng chú thích (không tô lát vòng, VD Nghỉ Việc · Lương TB). */
  extraLegendItems?: readonly DonutLegendItem[];
  /** Dòng chốt dưới biểu đồ (VD "Bình quân nhân sự: …"). */
  footer?: ReactNode;
  /** Số ở tâm vòng khi khác tổng các phần (VD Quân số nhập tay); mặc định = tổng các phần. */
  centerValue?: number;
}

/**
 * BỐ CỤC RIÊNG có chủ đích (BOD 1.2 Nhân Sự), KHÁC các donut dùng chung (`StructureDonutCard`, `LegendDonutCard`…):
 * vòng luôn ở trên, chú giải `số (xx,x%)` bên dưới chia đôi 6-6 (1 cột khi card hẹp). Đừng đồng bộ về bố cục chung.
 * Xem AGENTS.md "Donut Layout Exceptions Rule".
 */
export const HrDonutCard = ({
  title,
  subtitle,
  centerLabel,
  ariaLabel,
  titleIcon,
  rows,
  sortDesc = false,
  palette = DEFAULT_PALETTE,
  mock = false,
  className,
  extraLegendItems,
  footer,
  centerValue,
}: HrDonutCardProps) => {
  const tCommon = useTranslations("common");
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const total = rows.reduce((sum, row) => sum + row.headcount, 0);
  const shown = sortDesc ? [...rows].sort((a, b) => b.headcount - a.headcount) : rows;
  const colorOf = (index: number) => palette[index % palette.length];
  const legendItems: DonutLegendItem[] = shown.map((row, i) => ({
    key: row.code,
    label: row.label,
    color: colorOf(i),
    value: formatNumber(row.headcount),
    share: `${formatDecimal((row.headcount / total) * 100)}%`,
  }));
  const half = Math.ceil(legendItems.length / 2);

  return (
    // Canh trên (không centerBody) để vòng của các thẻ cùng hàng thẳng nhau dù thẻ có/không có chân.
    <SectionCard
      mock={mock}
      title={title}
      titleIcon={titleIcon}
      subtitle={subtitle}
      className={cn("h-full", className)}
    >
      {total <= 0 ? (
        <p className="text-muted-foreground py-8 text-center text-sm">{tCommon("emptyTitle")}</p>
      ) : (
        <div className="@container">
          <div className="flex flex-col items-center gap-4">
            {/* Cỡ vòng cố định: các thẻ cùng hàng có vòng bằng nhau dù chú giải dài ngắn khác nhau. */}
            <div className="w-40 shrink-0">
              <DonutChart
                fluid
                size={170}
                thickness={32}
                showPercent
                ariaLabel={ariaLabel}
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                segments={shown.map((row, i) => ({
                  label: row.label,
                  value: row.headcount,
                  color: colorOf(i),
                  tooltipValue: formatNumber(row.headcount),
                }))}
                center={
                  <>
                    <UsersRound aria-hidden className="text-success size-5" />
                    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      <AnimatedNumber
                        value={centerValue ?? total}
                        format={(n) => formatNumber(Math.round(n))}
                      />
                    </span>
                    <span className="text-muted-foreground text-xs">{centerLabel}</span>
                  </>
                }
              />
            </div>
            <div className="grid w-full grid-cols-1 gap-x-4 gap-y-2 @min-[17rem]:grid-cols-2">
              <DonutLegend
                className="w-full grid-cols-[minmax(0,1fr)_auto]"
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                items={legendItems.slice(0, half)}
              />
              <DonutLegend
                className="w-full grid-cols-[minmax(0,1fr)_auto]"
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                items={legendItems.slice(half)}
              />
            </div>
            {extraLegendItems && extraLegendItems.length > 0 && (
              <DonutLegend
                className="w-full grid-cols-[minmax(0,1fr)_auto]"
                items={extraLegendItems}
              />
            )}
          </div>
        </div>
      )}
      {Boolean(footer) && (
        <div className="bg-muted/40 border-border mt-4 rounded-xl border px-3 py-2.5 text-center text-xs">
          {footer}
        </div>
      )}
    </SectionCard>
  );
};
