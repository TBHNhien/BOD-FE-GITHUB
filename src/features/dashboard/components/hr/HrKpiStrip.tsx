"use client";

import type { ComponentType } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  ChartColumnIncreasing,
  RefreshCw,
  UserMinus,
  UserPlus,
  Users,
  UsersRound,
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

/** Icon "người + cột tăng" cho hiệu suất nhân sự (theo ảnh 4-TQ-ref). */
const PeopleGrowthIcon = ({ className }: { className?: string }) => (
  <span className={cn("relative inline-flex", className)}>
    <Users className="size-full" />
    <ChartColumnIncreasing className="bg-card absolute -right-1.5 -bottom-1.5 size-3 rounded-xs" />
  </span>
);

const ICONS: Record<HrKpiKey, ComponentType<{ className?: string }>> = {
  headcount: Users,
  hires: UserPlus,
  leavers: UserMinus,
  attritionRate: RefreshCw,
  coreStaff: UsersRound,
  productivity: PeopleGrowthIcon,
};

/** Tông nền từng ô theo ảnh 4-TQ-ref. */
const TINTS: Record<HrKpiKey, string> = {
  headcount: "bg-chart-4/10",
  hires: "bg-success-soft/70",
  leavers: "bg-warning-soft/70",
  attritionRate: "bg-success-soft/70",
  coreStaff: "bg-success-soft/70",
  productivity: "bg-success-soft/70",
};

/** KPI mà giảm là tốt. */
const LOWER_IS_BETTER: readonly HrKpiKey[] = ["leavers", "attritionRate"];

const signed = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface HrKpiStripProps {
  kpis: HrDashboardData["kpis"];
}

/** 6 ô KPI một hàng (ảnh 4-TQ-ref); viền đứt vàng = dữ liệu mẫu (BE chưa có module nhân sự). */
export const HrKpiStrip = ({ kpis }: HrKpiStripProps) => {
  const t = useTranslations("overview.hr");

  const formatValue = (kpi: HrKpi): string => {
    if (kpi.key === "attritionRate" || kpi.key === "coreStaff") {
      return `${formatDecimal(kpi.value)}%`;
    }
    if (kpi.key === "productivity") return formatVndCurrency(kpi.value);
    return formatNumber(kpi.value);
  };

  const formatDelta = (kpi: HrKpi): string =>
    kpi.deltaUnit === "points"
      ? t("delta.pointsPercent", { value: signed(kpi.delta) })
      : formatSignedPercent(kpi.delta);

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {kpis.map((kpi) => {
        const Icon = ICONS[kpi.key];
        const isGood = LOWER_IS_BETTER.includes(kpi.key) ? kpi.delta <= 0 : kpi.delta >= 0;
        const TrendIcon = kpi.delta >= 0 ? ArrowUpRight : ArrowDownRight;
        return (
          <article
            key={kpi.key}
            data-mock
            className={cn(
              "border-warning/60 flex items-center gap-3 rounded-2xl border border-dashed px-4 py-4 shadow-2xs",
              TINTS[kpi.key],
            )}
          >
            <span className="bg-card text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs leading-snug font-medium">
                {t(`kpi.${kpi.key}`)}
              </p>
              <p className="text-foreground text-2xl font-bold tracking-tight tabular-nums">
                {formatValue(kpi)}
              </p>
              {kpi.deltaUnit !== "none" && (
                <p
                  className={cn(
                    "inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums",
                    isGood ? "text-success" : "text-destructive",
                  )}
                >
                  <TrendIcon className="size-3.5 shrink-0" />
                  {formatDelta(kpi)}
                </p>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
};
