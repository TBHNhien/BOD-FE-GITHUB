"use client";

import { UsersRound, type LucideIcon } from "lucide-react";
import { DonutChart, SectionCard } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-2)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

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
  className?: string;
}

/** Vòng bên trái, chú giải bên phải (`số (%)`); card hẹp thì xếp dọc nhờ container query. */
export const HrDonutCard = ({
  title,
  subtitle,
  centerLabel,
  ariaLabel,
  titleIcon,
  rows,
  sortDesc = false,
  className,
}: HrDonutCardProps) => {
  const total = rows.reduce((sum, row) => sum + row.headcount, 0);
  const shown = sortDesc ? [...rows].sort((a, b) => b.headcount - a.headcount) : rows;

  return (
    <SectionCard mock title={title} titleIcon={titleIcon} subtitle={subtitle} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center gap-5 @min-[24rem]:flex-row">
          <DonutChart
            size={150}
            thickness={30}
            showPercent
            ariaLabel={ariaLabel}
            segments={shown.map((row, i) => ({
              label: row.label,
              value: row.headcount,
              color: PALETTE[i % PALETTE.length],
            }))}
            center={
              <>
                <UsersRound aria-hidden className="text-success size-5" />
                <span className="text-foreground text-xl font-extrabold tracking-tight tabular-nums">
                  {formatNumber(total)}
                </span>
                <span className="text-muted-foreground text-xs">{centerLabel}</span>
              </>
            }
          />
          <ul className="w-full min-w-0 flex-1 space-y-2">
            {shown.map((row, i) => (
              <li key={row.code} className="flex items-center gap-2 text-sm">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
                />
                <span className="text-foreground min-w-0 flex-1 leading-snug">{row.label}</span>
                <span className="text-foreground shrink-0 text-right font-semibold tabular-nums">
                  {formatNumber(row.headcount)}
                  <span className="text-muted-foreground ml-1 text-xs font-medium">
                    ({total > 0 ? formatDecimal((row.headcount / total) * 100) : "0,0"}%)
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SectionCard>
  );
};
