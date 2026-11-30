"use client";

import { DonutChart, SectionCard } from "@/shared/components";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import type { RevenueStructureItem } from "../../types/executive.type";
import { CHART_COLORS, DonutLegend } from "../executive/chart-parts";

interface RevenueStructureStackedCardProps {
  title: string;
  subtitle: string;
  centerLabel: string;
  items: readonly RevenueStructureItem[];
}

/** MOCK: cơ cấu doanh thu BE chưa trả. Biến thể xếp dọc (biểu đồ trên, chú giải dưới) cho cột hẹp 1/3. */
export const RevenueStructureStackedCard = ({
  title,
  subtitle,
  centerLabel,
  items,
}: RevenueStructureStackedCardProps) => {
  const total = items.reduce((sum, item) => sum + item.valueBillion, 0);

  return (
    <SectionCard mock title={title} subtitle={subtitle}>
      <div className="flex flex-col items-center gap-5">
        <DonutChart
          ariaLabel={title}
          segments={items.map((item, i) => ({
            label: item.label,
            value: item.valueBillion,
            color: CHART_COLORS[i % CHART_COLORS.length],
          }))}
          center={
            <>
              <span className="text-foreground text-2xl font-extrabold tracking-[-0.03em] tabular-nums">
                {formatBillionVnd(total)}
              </span>
              <span className="text-muted-foreground text-xs">{centerLabel}</span>
            </>
          }
        />
        <div className="w-full">
          <DonutLegend
            items={items.map((item, i) => ({
              label: item.label,
              value: `${formatDecimal(item.percent)}%`,
              color: CHART_COLORS[i % CHART_COLORS.length],
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
