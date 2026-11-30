"use client";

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
  rows: readonly HrDonutRow[];
  className?: string;
}

/** Vòng + chú giải hairline (số người, %) — dùng chung cho cơ cấu phòng ban, hoạt động, cấp bậc, thâm niên. */
export const HrDonutCard = ({
  title,
  subtitle,
  centerLabel,
  ariaLabel,
  rows,
  className,
}: HrDonutCardProps) => {
  const total = rows.reduce((sum, row) => sum + row.headcount, 0);

  return (
    <SectionCard mock title={title} subtitle={subtitle} className={className}>
      <div className="flex flex-col items-center gap-5">
        <DonutChart
          ariaLabel={ariaLabel}
          segments={rows.map((row, i) => ({
            label: row.label,
            value: row.headcount,
            color: PALETTE[i % PALETTE.length],
          }))}
          center={
            <>
              <span className="text-foreground text-2xl font-extrabold tracking-[-0.025em] tabular-nums">
                {formatNumber(total)}
              </span>
              <span className="text-muted-foreground text-xs">{centerLabel}</span>
            </>
          }
        />
        <ul className="divide-border/70 w-full divide-y">
          {rows.map((row, i) => (
            <li key={row.code} className="flex items-center gap-2.5 py-2 text-sm">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
              />
              <span className="text-foreground min-w-0 flex-1">{row.label}</span>
              <span className="text-foreground font-semibold tabular-nums">
                {formatNumber(row.headcount)}
              </span>
              <span className="text-muted-foreground w-14 text-right text-xs tabular-nums">
                {total > 0 ? formatDecimal((row.headcount / total) * 100) : "0,0"}%
              </span>
            </li>
          ))}
        </ul>
      </div>
    </SectionCard>
  );
};
