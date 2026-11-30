"use client";

import type { LucideIcon } from "lucide-react";
import { ProgressBar, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

export interface GeneralShareRow {
  code: string;
  label: string;
  count: number;
  icon?: LucideIcon;
}

interface GeneralShareCardProps {
  title: string;
  subtitle: string;
  rows: readonly GeneralShareRow[];
  /** Nhãn dòng tổng (hiện khi truyền). */
  totalLabel?: string;
  className?: string;
}

/** Danh sách xếp hạng một hàng: icon + nhãn, thanh tỷ trọng, số lượng (%), ngăn hairline (phân khúc — mock). */
export const GeneralShareCard = ({
  title,
  subtitle,
  rows,
  totalLabel,
  className,
}: GeneralShareCardProps) => {
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  return (
    <SectionCard mock title={title} subtitle={subtitle} className={className}>
      <ul className="divide-border/70 divide-y">
        {rows.map((row) => {
          const percent = total > 0 ? Math.round((row.count / total) * 100) : 0;
          const Icon = row.icon;
          return (
            <li
              key={row.code}
              className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] items-center gap-3 py-3 text-sm first:pt-0 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_auto]"
            >
              <span className="text-foreground inline-flex min-w-0 items-center gap-2.5">
                {Icon && <Icon className="text-primary size-4.5 shrink-0" />}
                <span className="min-w-0">{row.label}</span>
              </span>
              <ProgressBar value={percent} ariaLabel={row.label} />
              <span className="text-foreground text-right font-semibold tabular-nums">
                {formatNumber(row.count)}
                <span className="text-muted-foreground ml-1.5 text-xs font-medium">
                  ({percent}%)
                </span>
              </span>
            </li>
          );
        })}
        {Boolean(totalLabel) && (
          <li className="flex items-center justify-between pt-3 text-sm font-bold">
            <span className="text-foreground">{totalLabel}</span>
            <span className="text-foreground tabular-nums">{formatNumber(total)}</span>
          </li>
        )}
      </ul>
    </SectionCard>
  );
};
