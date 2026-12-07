"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { DonutChart, DonutLegend, SectionCard } from "@/shared/components";

const PALETTE = [
  "var(--chart-1)",
  "var(--chart-3)",
  "var(--chart-2)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

export interface GovDxLegendRow {
  label: string;
  value: number;
  text: string;
  color?: string;
}

interface GovDxLegendDonutCardProps {
  title: string;
  titleIcon?: LucideIcon;
  rows: readonly GovDxLegendRow[];
  center: ReactNode;
  ariaLabel: string;
  className?: string;
}

/** Donut + DonutLegend — cùng pattern LegendDonutCard của Dự án, local trong gov-dx. */
export const GovDxLegendDonutCard = ({
  title,
  titleIcon,
  rows,
  center,
  ariaLabel,
  className,
}: GovDxLegendDonutCardProps) => {
  const colored = rows.map((row, i) => ({
    ...row,
    color: row.color ?? PALETTE[i % PALETTE.length],
  }));

  return (
    <SectionCard title={title} titleIcon={titleIcon} className={className}>
      <div className="@container">
        <div className="flex flex-col items-center justify-center gap-4 @min-[23rem]:flex-row @min-[23rem]:gap-6">
          <div className="w-36 shrink-0 @min-[23rem]:w-2/5 @min-[23rem]:max-w-40 @min-[23rem]:min-w-28 @min-[23rem]:shrink">
            <DonutChart
              fluid
              size={160}
              thickness={32}
              showPercent
              ariaLabel={ariaLabel}
              segments={colored.map((row) => ({
                label: row.label,
                value: row.value,
                color: row.color,
              }))}
              center={center}
            />
          </div>
          <DonutLegend
            items={colored.map((row) => ({
              key: row.label,
              label: row.label,
              color: row.color,
              value: row.text,
            }))}
          />
        </div>
      </div>
    </SectionCard>
  );
};
