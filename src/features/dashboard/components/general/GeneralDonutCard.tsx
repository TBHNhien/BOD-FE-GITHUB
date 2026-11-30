"use client";

import { DonutChart, EmptyState, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatVndCurrency } from "@/shared/utils/format.utils";

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-2)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

export interface GeneralDonutRow {
  key: string;
  label: string;
  /** VND. */
  amount: number;
  hint?: string;
}

interface GeneralDonutCardProps {
  title: string;
  subtitle: string;
  centerLabel: string;
  ariaLabel: string;
  rows: readonly GeneralDonutRow[];
  mock?: boolean;
  /** Donut nhỏ + chú giải dọc "nhãn / giá trị (%)" (card hẹp, theo ảnh cơ cấu doanh thu). */
  compact?: boolean;
  emptyTitle?: string;
  emptyDescription?: string;
  className?: string;
}

/** Vòng doanh thu + chú giải hairline (giá trị, %) — dùng cho cơ cấu doanh thu (mock) và ARR theo sản phẩm (thật). */
export const GeneralDonutCard = ({
  title,
  subtitle,
  centerLabel,
  ariaLabel,
  rows,
  mock = false,
  compact = false,
  emptyTitle,
  emptyDescription,
  className,
}: GeneralDonutCardProps) => {
  const total = rows.reduce((sum, row) => sum + row.amount, 0);

  return (
    <SectionCard mock={mock} title={title} subtitle={subtitle} className={className}>
      {total <= 0 ? (
        <EmptyState title={emptyTitle} description={emptyDescription} />
      ) : (
        <div className="@container">
          <div
            className={cn(
              "flex flex-col items-center gap-5",
              compact ? "@2xs:flex-row @2xs:gap-4" : "@md:flex-row",
            )}
          >
            <DonutChart
              size={compact ? 120 : undefined}
              thickness={compact ? 16 : undefined}
              ariaLabel={ariaLabel}
              segments={rows.map((row, i) => ({
                label: row.label,
                value: row.amount,
                color: PALETTE[i % PALETTE.length],
              }))}
              center={
                <>
                  <span
                    className={cn(
                      "text-foreground font-extrabold tracking-tight tabular-nums",
                      compact ? "text-base" : "text-xl",
                    )}
                  >
                    {formatVndCurrency(total)}
                  </span>
                  <span className="text-muted-foreground text-xs">{centerLabel}</span>
                </>
              }
            />
            {compact ? (
              <ul className="w-full min-w-0 flex-1 space-y-3">
                {rows.map((row, i) => (
                  <li key={row.key} className="flex items-start gap-2.5 text-sm">
                    <span
                      className="mt-1.5 size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
                    />
                    <span className="min-w-0">
                      <span className="text-foreground block">{row.label}</span>
                      <span className="text-foreground block font-semibold tabular-nums">
                        {formatVndCurrency(row.amount)}{" "}
                        <span className="text-muted-foreground text-xs font-medium">
                          ({formatDecimal((row.amount / total) * 100)}%)
                        </span>
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="divide-border/70 w-full min-w-0 flex-1 divide-y">
                {rows.map((row, i) => (
                  <li key={row.key} className="flex items-center gap-2.5 py-2 text-sm">
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: PALETTE[i % PALETTE.length] }}
                    />
                    <span className="min-w-0 flex-1">
                      <span className="text-foreground block">{row.label}</span>
                      {Boolean(row.hint) && (
                        <span className="text-muted-foreground block text-xs tabular-nums">
                          {row.hint}
                        </span>
                      )}
                    </span>
                    <span className="text-foreground font-semibold tabular-nums">
                      {formatVndCurrency(row.amount)}
                    </span>
                    <span className="text-muted-foreground w-14 text-right text-xs tabular-nums">
                      {formatDecimal((row.amount / total) * 100)}%
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </SectionCard>
  );
};
