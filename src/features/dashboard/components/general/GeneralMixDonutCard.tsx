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
  const total = items.reduce((sum, i) => sum + (i.amountBillion ?? 0), 0);
  const hasAnyValue = items.some((i) => i.amountBillion !== null && i.amountBillion > 0);

  return (
    <SectionCard mock={mock} titleIcon={titleIcon} title={title} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center gap-4 @min-[20rem]:flex-row">
          <div className="w-1/2 max-w-40 min-w-36 shrink-0">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent={hasAnyValue}
              ariaLabel={ariaLabel}
              segments={items.map((i) => ({
                label: labelOf(i.code),
                value: i.amountBillion ?? 0,
                color: COLORS[i.code],
              }))}
              center={
                <>
                  <span className="text-foreground text-base font-extrabold tracking-tight tabular-nums">
                    {hasAnyValue ? formatBillionVnd(total) : "—"}
                  </span>
                  <span className="text-muted-foreground max-w-20 text-xs leading-tight">
                    {centerLabel}
                  </span>
                </>
              }
            />
          </div>
          <ul className="w-full min-w-0 flex-1 space-y-2 text-xs">
            {items.map((i) => {
              const pct =
                i.amountBillion !== null && total > 0
                  ? Math.round((i.amountBillion / total) * 100)
                  : null;
              return (
                <li key={i.code} className="flex items-center justify-between gap-2">
                  <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                    <span
                      className="size-2.5 shrink-0 rounded-xs"
                      style={{ background: COLORS[i.code] }}
                    />
                    {labelOf(i.code)}
                  </span>
                  <span className="text-foreground shrink-0 font-semibold tabular-nums">
                    {i.amountBillion !== null ? (
                      <>
                        {formatBillionVnd(i.amountBillion)}{" "}
                        <span className="text-muted-foreground font-medium">({pct ?? 0}%)</span>
                      </>
                    ) : (
                      "—"
                    )}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
