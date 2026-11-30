"use client";

import { useTranslations } from "next-intl";
import { ComboChart, SectionCard } from "@/shared/components";
import type { HrDashboardData } from "../../types/hr.type";

interface HrTurnoverCardProps {
  monthly: HrDashboardData["monthly"];
  className?: string;
}

const Legend = ({ items }: { items: readonly { label: string; color: string }[] }) => (
  <div className="text-muted-foreground mb-2 flex flex-wrap items-center gap-4 text-xs font-medium">
    {items.map((item) => (
      <span key={item.label} className="inline-flex items-center gap-1.5">
        <span className="size-2.5 rounded-xs" style={{ backgroundColor: item.color }} />
        {item.label}
      </span>
    ))}
  </div>
);

/** Quy mô (~90) và tuyển/nghỉ (~3) lệch cỡ → tách 2 biểu đồ trong cùng card, ngăn bằng hairline. */
export const HrTurnoverCard = ({ monthly, className }: HrTurnoverCardProps) => {
  const t = useTranslations("overview.hr.turnover");
  const labels = monthly.map((m) => m.label);

  const headcount = { label: t("headcount"), color: "var(--chart-1)" };
  const hires = { label: t("hires"), color: "var(--chart-2)" };
  const leavers = { label: t("leavers"), color: "var(--chart-3)" };
  const attrition = { label: t("attrition"), color: "var(--chart-4)" };

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")} className={className}>
      <Legend items={[headcount]} />
      <ComboChart
        labels={labels}
        bars={[{ ...headcount, values: monthly.map((m) => m.headcount) }]}
        height={170}
        ariaLabel={t("aria")}
      />
      <div className="border-border mt-4 border-t pt-4">
        <Legend items={[hires, leavers, attrition]} />
        <ComboChart
          labels={labels}
          bars={[
            { ...hires, values: monthly.map((m) => m.hires) },
            { ...leavers, values: monthly.map((m) => m.leavers) },
          ]}
          lines={[{ ...attrition, values: monthly.map((m) => m.attritionPercent) }]}
          height={170}
          ariaLabel={t("aria")}
        />
      </div>
    </SectionCard>
  );
};
