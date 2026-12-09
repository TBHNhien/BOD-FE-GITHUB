import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";

export const PB_PALETTE = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-2)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

export interface LegendRow {
  key?: string;
  label: string;
  value: number;
  /** Chuỗi hiển thị bên phải chú giải (đã format). */
  text: string;
  color?: string;
  /** Chỉ hiện ở chú giải (VD dòng "Tổng"), không vẽ phần vòng và không có ô màu. */
  legendOnly?: boolean;
  /** Chỉ vẽ phần vòng (VD phần "còn lại"), không ghi chú giải. */
  hideInLegend?: boolean;
}

interface LegendDonutCardProps {
  title: string;
  titleIcon?: LucideIcon;
  rows: readonly LegendRow[];
  center: ReactNode;
  ariaLabel: string;
  className?: string;
  mock?: boolean;
}

/** Vòng + chú giải bên phải (xếp dọc khi card hẹp nhờ container query). Dùng cho mọi biểu đồ cơ cấu của Project Base. */
export const LegendDonutCard = ({
  title,
  titleIcon,
  rows,
  center,
  ariaLabel,
  className,
  mock = false,
}: LegendDonutCardProps) => {
  const colored = rows.map((row, i) => ({
    ...row,
    color: row.color ?? PB_PALETTE[i % PB_PALETTE.length],
  }));

  return (
    <SectionCard mock={mock} title={title} titleIcon={titleIcon} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
          <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent
              ariaLabel={ariaLabel}
              segments={colored.filter((row) => !row.legendOnly)}
              center={center}
            />
          </div>
          <DonutLegend
            items={colored
              .filter((row) => !row.hideInLegend)
              .map((row) => ({
                key: row.key ?? row.label,
                label: row.label,
                color: row.legendOnly ? undefined : row.color,
                value: row.text,
              }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
