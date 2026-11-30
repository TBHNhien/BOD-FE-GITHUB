"use client";

import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { HrSnapshot } from "../../types/executive.type";
import { CHART_COLORS, DonutLegend } from "./chart-parts";

interface HrEfficiencyCardProps {
  hr: HrSnapshot;
}

/** MOCK: module Nhân sự (HR) chưa có trên BE. */
export const HrEfficiencyCard = ({ hr }: HrEfficiencyCardProps) => {
  const t = useTranslations("overview.executive.hr");

  const stats = [
    { label: t("total"), value: formatNumber(hr.total) },
    { label: t("utilization"), value: `${formatNumber(hr.utilizationPercent)}%` },
    { label: t("newHires"), value: formatNumber(hr.newHires) },
    { label: t("leavers"), value: formatNumber(hr.leavers) },
  ];

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <dl className="border-border divide-border grid grid-cols-2 divide-x border-y py-3 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="px-4 first:pl-0">
            <dt className="text-muted-foreground text-xs font-medium">{stat.label}</dt>
            <dd className="text-foreground text-lg font-semibold tracking-tight tabular-nums">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-foreground mt-4 text-sm font-semibold">{t("allocation")}</p>
      <div className="mt-3 flex flex-col items-center gap-6 sm:flex-row">
        <DonutChart
          ariaLabel={t("allocation")}
          size={128}
          thickness={18}
          segments={hr.allocation.map((item, i) => ({
            label: item.label,
            value: item.value,
            color: CHART_COLORS[i % CHART_COLORS.length],
          }))}
          center={
            <>
              <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                {formatNumber(hr.total)}
              </span>
              <span className="text-muted-foreground text-xs">{t("centerLabel")}</span>
            </>
          }
        />
        <DonutLegend
          items={hr.allocation.map((item, i) => ({
            label: item.label,
            value: formatNumber(item.value),
            color: CHART_COLORS[i % CHART_COLORS.length],
          }))}
        />
      </div>
    </SectionCard>
  );
};
