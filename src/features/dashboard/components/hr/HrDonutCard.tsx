"use client";

import { UsersRound, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

const DEFAULT_PALETTE = [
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
  /** Màu từng phần theo thứ tự (token); mặc định bảng màu chung. */
  palette?: readonly string[];
  mock?: boolean;
  className?: string;
}

/** Vòng bên trái, chú giải `số (xx,x%)` bên phải; xếp dọc khi card hẹp. */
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
}: HrDonutCardProps) => {
  const tCommon = useTranslations("common");
  const total = rows.reduce((sum, row) => sum + row.headcount, 0);
  const shown = sortDesc ? [...rows].sort((a, b) => b.headcount - a.headcount) : rows;
  const colorOf = (index: number) => palette[index % palette.length];

  return (
    <SectionCard
      mock={mock}
      centerBody
      title={title}
      titleIcon={titleIcon}
      subtitle={subtitle}
      className={className}
    >
      {total <= 0 ? (
        <p className="text-muted-foreground py-8 text-center text-sm">{tCommon("emptyTitle")}</p>
      ) : (
        <div className="@container">
          <div className="flex flex-col items-center justify-center gap-4 @min-[18rem]:flex-row @min-[18rem]:gap-6">
            <div className="w-1/2 max-w-44 min-w-28 shrink">
              <DonutChart
                fluid
                size={170}
                thickness={32}
                showPercent
                ariaLabel={ariaLabel}
                segments={shown.map((row, i) => ({
                  label: row.label,
                  value: row.headcount,
                  color: colorOf(i),
                }))}
                center={
                  <>
                    <UsersRound aria-hidden className="text-success size-5" />
                    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                      {formatNumber(total)}
                    </span>
                    <span className="text-muted-foreground text-xs">{centerLabel}</span>
                  </>
                }
              />
            </div>
            <DonutLegend
              items={shown.map((row, i) => ({
                key: row.code,
                label: row.label,
                color: colorOf(i),
                value: formatNumber(row.headcount),
                share: `${formatDecimal((row.headcount / total) * 100)}%`,
              }))}
            />
          </div>
        </div>
      )}
    </SectionCard>
  );
};
