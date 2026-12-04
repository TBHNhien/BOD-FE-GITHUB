"use client";

import { UsersRound, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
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
  /**
   * `count`: `Tên (số)` một dòng. `countPercent`: tên một dòng, dòng dưới `số (xx,x%)` — kiểu "Cơ cấu thâm niên" của sếp.
   */
  detail?: "count" | "countPercent";
  mock?: boolean;
  className?: string;
}

/** Vòng bên trái, chú giải bên phải ngay cạnh vòng. */
export const HrDonutCard = ({
  title,
  subtitle,
  centerLabel,
  ariaLabel,
  titleIcon,
  rows,
  sortDesc = false,
  palette = DEFAULT_PALETTE,
  detail = "count",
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
        <div className="flex items-center gap-4">
          <div className="w-1/2 max-w-44 min-w-24 shrink">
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
          <ul
            className={
              detail === "count" ? "w-full min-w-0 flex-1 space-y-2" : "min-w-0 flex-1 space-y-3"
            }
          >
            {shown.map((row, i) => (
              <li key={row.code} className="flex items-start gap-2 text-xs">
                <span
                  className="mt-0.5 size-2.5 shrink-0 rounded-xs"
                  style={{ backgroundColor: colorOf(i) }}
                />
                {detail === "count" ? (
                  <span className="text-foreground min-w-0 leading-snug">
                    {row.label}{" "}
                    <span className="font-semibold tabular-nums">
                      ({formatNumber(row.headcount)})
                    </span>
                  </span>
                ) : (
                  <span className="min-w-0 leading-snug">
                    <span className="text-foreground block">{row.label}</span>
                    <span className="text-foreground block font-semibold tabular-nums">
                      {formatNumber(row.headcount)} (
                      {total > 0 ? formatDecimal((row.headcount / total) * 100) : "0,0"}%)
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </SectionCard>
  );
};
