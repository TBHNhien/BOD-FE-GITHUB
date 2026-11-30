"use client";

import { ProgressBar, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";

export interface GeneralShareRow {
  code: string;
  label: string;
  count: number;
}

interface GeneralShareCardProps {
  title: string;
  subtitle: string;
  rows: readonly GeneralShareRow[];
  /** Nhãn dòng tổng (hiện khi truyền). */
  totalLabel?: string;
  className?: string;
}

/** Danh sách xếp hạng: nhãn, số lượng, % và thanh tiến độ, ngăn hairline (dùng cho phân khúc & khu vực — mock). */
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
          return (
            <li key={row.code} className="space-y-1.5 py-3 first:pt-0">
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="text-foreground">{row.label}</span>
                <span className="text-foreground font-semibold tabular-nums">
                  {formatNumber(row.count)}
                  <span className="text-muted-foreground ml-1.5 text-xs font-medium">
                    ({percent}%)
                  </span>
                </span>
              </div>
              <ProgressBar value={percent} ariaLabel={row.label} />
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
