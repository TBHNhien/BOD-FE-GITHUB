"use client";

import { calculateDonutShare } from "@/shared/utils/donut.utils";

import { useState } from "react";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import type { LucideIcon } from "lucide-react";
import { AnimatedNumber, DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { GeneralAmount, GeneralRevenueCode } from "../../types/general.type";

const COLORS: Record<GeneralRevenueCode, string> = {
  project: CHART_PALETTE[0],
  saas: CHART_PALETTE[1],
  other: CHART_PALETTE[2],
};

interface GeneralMixDonutCardProps {
  title: string;
  titleIcon: LucideIcon;
  centerLabel: string;
  ariaLabel: string;
  items: readonly GeneralAmount<GeneralRevenueCode>[];
  labelOf: (code: GeneralRevenueCode) => string;
  mock?: boolean;
  className?: string;
}

/** Vòng cơ cấu (doanh thu / giá trị hợp đồng) theo Dự án – SaaS – Dịch vụ khác; chưa có dữ liệu hiện "—". */
export const GeneralMixDonutCard = ({
  title,
  titleIcon,
  centerLabel,
  ariaLabel,
  items,
  labelOf,
  mock = false,
  className,
}: GeneralMixDonutCardProps) => {
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const total = items.reduce((sum, i) => sum + (i.amountBillion ?? 0), 0);
  const hasCompleteValues = items.every((item) => item.amountBillion !== null);
  const hasAnyValue = items.some((i) => i.amountBillion !== null && i.amountBillion > 0);

  return (
    <SectionCard mock={mock} titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center justify-center gap-4 sm:@min-[20rem]:flex-row sm:@min-[20rem]:gap-6">
          <div className="w-1/2 max-w-40 min-w-36 shrink-0">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasAnyValue}
              ariaLabel={ariaLabel}
              hoveredLabel={hoveredLabel}
              onHoverChange={setHoveredLabel}
              segments={items.map((i) => ({
                label: labelOf(i.code),
                value: i.amountBillion ?? 0,
                color: COLORS[i.code],
                tooltipValue:
                  i.amountBillion !== null ? formatBillionVnd(i.amountBillion) : undefined,
              }))}
              center={
                <>
                  <span className="text-foreground text-base font-extrabold tracking-tight tabular-nums">
                    {hasAnyValue ? <AnimatedNumber value={total} format={formatBillionVnd} /> : "—"}
                  </span>
                  <span className="text-muted-foreground max-w-20 text-xs leading-tight">
                    {centerLabel}
                  </span>
                </>
              }
            />
          </div>
          <DonutLegend
            hoveredLabel={hoveredLabel}
            onHoverChange={setHoveredLabel}
            items={items.map((i) => ({
              key: i.code,
              label: labelOf(i.code),
              color: COLORS[i.code],
              value: i.amountBillion !== null ? formatBillionVnd(i.amountBillion) : "—",
              share: hasCompleteValues ? calculateDonutShare(i.amountBillion, total) : undefined,
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
