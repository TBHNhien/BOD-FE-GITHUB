"use client";

import type { LucideIcon } from "lucide-react";
import { DonutChart, SectionCard } from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import type { GeneralAmount, GeneralRevenueCode } from "../../types/general.type";

const COLORS: Record<GeneralRevenueCode, string> = {
  project: "var(--chart-1)",
  saas: "var(--chart-4)",
  other: "var(--chart-5)",
};

interface GeneralMixDonutCardProps {
  title: string;
  titleIcon: LucideIcon;
  centerLabel: string;
  ariaLabel: string;
  items: readonly GeneralAmount<GeneralRevenueCode>[];
  labelOf: (code: GeneralRevenueCode) => string;
  className?: string;
}

/** MOCK: vòng cơ cấu (doanh thu / giá trị hợp đồng) theo Dự án – SaaS – Dịch vụ khác; % ngay trên vòng, chú giải bên phải. */
export const GeneralMixDonutCard = ({
  title,
  titleIcon,
  centerLabel,
  ariaLabel,
  items,
  labelOf,
  className,
}: GeneralMixDonutCardProps) => {
  const total = items.reduce((sum, i) => sum + i.amountBillion, 0);

  return (
    <SectionCard mock titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center gap-5 @min-[26rem]:flex-row">
          <DonutChart
            size={160}
            thickness={32}
            showPercent
            ariaLabel={ariaLabel}
            segments={items.map((i) => ({
              label: labelOf(i.code),
              value: i.amountBillion,
              color: COLORS[i.code],
            }))}
            center={
              <>
                <span className="text-foreground text-base font-extrabold tracking-tight tabular-nums">
                  {formatBillionVnd(total)}
                </span>
                <span className="text-muted-foreground px-2 text-xs leading-tight">
                  {centerLabel}
                </span>
              </>
            }
          />
          <ul className="w-full min-w-0 flex-1 space-y-2.5 text-xs">
            {items.map((i) => (
              <li key={i.code} className="flex items-center justify-between gap-2">
                <span className="text-foreground inline-flex items-center gap-2">
                  <span
                    className="size-2.5 shrink-0 rounded-xs"
                    style={{ background: COLORS[i.code] }}
                  />
                  {labelOf(i.code)}
                </span>
                <span className="text-foreground font-semibold tabular-nums">
                  {formatBillionVnd(i.amountBillion)} ({Math.round((i.amountBillion / total) * 100)}
                  %)
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
