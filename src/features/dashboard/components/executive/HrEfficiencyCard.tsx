"use client";

import { Clock, UserMinus, UserPlus, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { DonutChart, SectionCard } from "@/shared/components";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { HrSnapshot } from "../../types/executive.type";
import { CHART_COLORS, DonutLegend } from "./chart-parts";
import { MiniStatRow } from "./MiniStatRow";

interface HrEfficiencyCardProps {
  hr: HrSnapshot;
}

const signedCount = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatNumber(Math.abs(value))}`;

/** MOCK: module Nhân sự (HR) chưa có trên BE. Legend donut hiển thị % như ảnh 1.1. */
export const HrEfficiencyCard = ({ hr }: HrEfficiencyCardProps) => {
  const t = useTranslations("overview.executive.hr");
  const tKpi = useTranslations("overview.executive.kpi");

  const allocationTotal = hr.allocation.reduce((sum, item) => sum + item.value, 0);
  const utilizationSign = hr.utilizationDeltaPoints >= 0 ? "+" : "−";

  return (
    <SectionCard mock title={t("title")} subtitle={t("subtitle")}>
      <MiniStatRow
        items={[
          {
            label: t("total"),
            value: formatNumber(hr.total),
            icon: <Users />,
            delta: formatSignedPercent(hr.totalDeltaPercent),
            deltaValue: hr.totalDeltaPercent,
          },
          {
            label: t("utilization"),
            value: `${formatNumber(hr.utilizationPercent)}%`,
            icon: <Clock />,
            delta: `${utilizationSign}${formatDecimal(Math.abs(hr.utilizationDeltaPoints))} ${tKpi("pointsUnit")}`,
            deltaValue: hr.utilizationDeltaPoints,
          },
          {
            label: t("newHires"),
            value: formatNumber(hr.newHires),
            icon: <UserPlus />,
            delta: signedCount(hr.newHiresDelta),
            deltaValue: hr.newHiresDelta,
          },
          {
            label: t("leavers"),
            value: formatNumber(hr.leavers),
            icon: <UserMinus />,
            delta: signedCount(hr.leaversDelta),
            deltaValue: hr.leaversDelta,
            invertDelta: true,
          },
        ]}
      />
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
            value: `${formatNumber(Math.round((item.value / Math.max(1, allocationTotal)) * 100))}%`,
            color: CHART_COLORS[i % CHART_COLORS.length],
          }))}
        />
      </div>
    </SectionCard>
  );
};
