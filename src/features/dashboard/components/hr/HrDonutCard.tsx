"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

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
import { formatNumber } from "@/shared/utils/format.utils";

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
  /** Dòng tổng hợp bổ sung vào cột phải của bảng chú thích (không tô lát vòng, VD Nghỉ Việc · Lương Trung Bình). */
  extraLegendItems?: readonly DonutLegendItem[];
  /**
   * Danh sách `row.code` đặt sang cột phải để tách 2 nhóm ngữ nghĩa (VD Thâm niên: trái = Năm, phải = Tháng).
   * Bỏ trống = rải đều 2 cột trái → phải, trên → dưới (hoặc tách lát / `extraLegendItems` nếu có).
   */
  rightColumnCodes?: readonly string[];
  /** Dòng chốt dưới biểu đồ (VD "Bình quân nhân sự: …"). */
  footer?: ReactNode;
  /** Số ở tâm vòng khi khác tổng các phần (VD Quân số nhập tay); mặc định = tổng các phần. */
  centerValue?: number;
}

/**
 * Thẻ Biểu Đồ Tròn màn 1.2 Nhân Sự — đồng bộ chuẩn họp BOD 16/12:
 * vòng cố định ở trên, đường nét liền phân cách, chú giải 2 cột bên dưới (vạch đứt dọc & ngang).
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
  rightColumnCodes,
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
    share: calculateDonutShare(row.headcount, total),
  }));

  const rightCodeSet = rightColumnCodes ? new Set(rightColumnCodes) : null;
  const columnGroups:
    readonly [readonly DonutLegendItem[], readonly DonutLegendItem[]] | undefined =
    extraLegendItems && extraLegendItems.length > 0
      ? [legendItems, extraLegendItems]
      : rightCodeSet
        ? [
            legendItems.filter((item) => !rightCodeSet.has(item.key)),
            legendItems.filter((item) => rightCodeSet.has(item.key)),
          ]
        : undefined;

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
            <div className="border-border w-full border-t pt-3">
              <DonutLegend
                columns={2}
                columnGroups={columnGroups}
                hoveredLabel={hoveredLabel}
                onHoverChange={setHoveredLabel}
                items={columnGroups ? undefined : legendItems}
              />
            </div>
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
