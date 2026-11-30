"use client";

import {
  CalendarDays,
  Gauge,
  Heart,
  UserMinus,
  UserPlus,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { KpiTile } from "@/shared/components";
import {
  formatDecimal,
  formatNumber,
  formatSignedPercent,
  formatVndCurrency,
} from "@/shared/utils/format.utils";
import type { HrDashboardData, HrKpi, HrKpiKey } from "../../types/hr.type";

const ICONS: Record<HrKpiKey, LucideIcon> = {
  headcount: Users,
  hires: UserPlus,
  leavers: UserMinus,
  fillRate: Gauge,
  cost: Wallet,
  workDays: CalendarDays,
  engagement: Heart,
};

const signed = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface HrKpiStripProps {
  kpis: HrDashboardData["kpis"];
}

export const HrKpiStrip = ({ kpis }: HrKpiStripProps) => {
  const t = useTranslations("overview.hr");

  const formatValue = (kpi: HrKpi): string => {
    if (kpi.key === "cost") return formatVndCurrency(kpi.value);
    if (kpi.key === "fillRate") return `${formatDecimal(kpi.value)}%`;
    if (kpi.key === "engagement") return `${formatDecimal(kpi.value)}/10`;
    return formatNumber(kpi.value);
  };

  const formatDelta = (kpi: HrKpi): string => {
    if (kpi.deltaUnit === "percent") return formatSignedPercent(kpi.delta);
    if (kpi.deltaUnit === "points") return t("delta.points", { value: signed(kpi.delta) });
    return `${kpi.delta >= 0 ? "+" : "−"}${formatNumber(Math.abs(kpi.delta))}`;
  };

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {kpis.map((kpi) => {
        const Icon = ICONS[kpi.key];
        return (
          <KpiTile
            key={kpi.key}
            mock
            label={t(`kpi.${kpi.key}`)}
            value={formatValue(kpi)}
            icon={<Icon className="size-5" />}
            delta={formatDelta(kpi)}
            deltaValue={kpi.delta}
            invertDelta={kpi.key === "leavers"}
          />
        );
      })}
    </div>
  );
};
