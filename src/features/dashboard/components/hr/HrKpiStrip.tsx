"use client";

import {
  ArrowDownRight,
  ArrowUpRight,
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
import { cn } from "@/shared/utils/cn";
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

/** 7 ô KPI một hàng (icon trên, nhãn, số, delta) — dạng dọc như thiết kế; viền đứt vàng = dữ liệu mẫu. */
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
    if (kpi.deltaUnit === "points") {
      return t(kpi.key === "fillRate" ? "delta.pointsPercent" : "delta.points", {
        value: signed(kpi.delta),
      });
    }
    const count = `${kpi.delta >= 0 ? "+" : "−"}${formatNumber(Math.abs(kpi.delta))}`;
    if (kpi.deltaPercent === undefined) return count;
    return t("delta.withPercent", { count, percent: formatSignedPercent(kpi.deltaPercent) });
  };

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 xl:grid-cols-7">
      {kpis.map((kpi) => {
        const Icon = ICONS[kpi.key];
        const isGood = kpi.key === "leavers" ? kpi.delta <= 0 : kpi.delta >= 0;
        const TrendIcon = kpi.delta >= 0 ? ArrowUpRight : ArrowDownRight;
        return (
          <article
            key={kpi.key}
            data-mock
            className="border-warning/60 bg-warning-soft/25 flex flex-col items-center gap-1 rounded-2xl border border-dashed px-3 py-4 text-center shadow-2xs"
          >
            <div className="bg-brand-soft text-primary flex size-10 items-center justify-center rounded-full">
              <Icon className="size-5" />
            </div>
            <p className="text-muted-foreground mt-1 text-xs leading-snug font-medium">
              {t(`kpi.${kpi.key}`)}
            </p>
            <p className="text-foreground text-2xl font-bold tracking-[-0.025em] tabular-nums">
              {formatValue(kpi)}
            </p>
            <p
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums",
                isGood ? "text-success" : "text-destructive",
              )}
            >
              <TrendIcon className="size-3.5 shrink-0" />
              {formatDelta(kpi)}
            </p>
          </article>
        );
      })}
    </div>
  );
};
