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
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { breakLabelNote } from "@/shared/utils/label.utils";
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
    <ChartColumnIncreasing className="bg-card absolute -right-0.5 -bottom-0.5 size-3 rounded-xs" />
  </span>
);

const ICONS: Record<HrKpiKey, ComponentType<{ className?: string }>> = {
  headcount: Users,
  hires: UserPlus,
  leavers: UserMinus,
  attritionRate: RefreshCw,
  avgCost: Wallet,
  productivity: PeopleGrowthIcon,
};

/** Màu icon trơn theo ngữ cảnh (không đổ nền gradient). */
const ICON_COLORS: Record<HrKpiKey, string> = {
  headcount: "text-chart-4",
  hires: "text-success",
  leavers: "text-warning",
  attritionRate: "text-success",
  avgCost: "text-primary",
  productivity: "text-success",
};

/** KPI mà giảm là tốt. */
const LOWER_IS_BETTER: readonly HrKpiKey[] = ["leavers", "attritionRate"];

const signed = (value: number): string =>
  `${value >= 0 ? "+" : "−"}${formatDecimal(Math.abs(value))}`;

interface HrKpiStripProps {
  kpis: HrDashboardData["kpis"];
}

/** Hàng ô KPI nhân sự; số lấy từ BE, `delta` null (kỳ trước chưa có số) thì không hiện mũi tên. */
export const HrKpiStrip = ({ kpis }: HrKpiStripProps) => {
  const t = useTranslations("overview.hr");

  const formatValue = (kpi: HrKpi): string => {
    if (kpi.value === null) return "—";
    if (kpi.key === "attritionRate") {
      return `${formatDecimal(kpi.value)}%`;
    }
    if (kpi.key === "productivity" || kpi.key === "avgCost") return formatVndCurrency(kpi.value);
    return formatNumber(kpi.value);
  };

  const formatDelta = (kpi: HrKpi, delta: number): string =>
    kpi.deltaUnit === "points"
      ? t("delta.pointsPercent", { value: signed(delta) })
      : formatSignedPercent(delta);

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 2xl:grid-cols-6">
      {kpis.map((kpi) => {
        const Icon = ICONS[kpi.key];
        const delta = kpi.delta;
        const isGood =
          delta === null || (LOWER_IS_BETTER.includes(kpi.key) ? delta <= 0 : delta >= 0);
        const TrendIcon = delta !== null && delta < 0 ? ArrowDownRight : ArrowUpRight;
        return (
          <article
            key={kpi.key}
            data-mock={kpi.mock ? "" : undefined}
            className={cn(
              "bg-card flex flex-col items-start rounded-2xl border p-3 shadow-2xs",
              kpi.mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
            )}
          >
            <div className="flex w-full items-start gap-2">
              <span
                className={cn(
                  "mt-0.5 flex shrink-0 items-center justify-center",
                  ICON_COLORS[kpi.key],
                )}
              >
                <Icon className="size-4" />
              </span>
              <p className="text-muted-foreground min-w-0 flex-1 text-xs leading-snug font-medium whitespace-pre-line">
                {breakLabelNote(t(`kpi.${kpi.key}`))}
              </p>
            </div>
            <p className="text-foreground mt-2 text-2xl leading-tight font-bold tracking-tight tabular-nums">
              {formatValue(kpi)}
            </p>
            {kpi.deltaUnit !== "none" && delta !== null && (
              <p
                className={cn(
                  "mt-1 inline-flex items-center gap-0.5 text-xs font-bold tabular-nums",
                  isGood ? "text-success" : "text-destructive",
                )}
              >
                <TrendIcon className="size-3.5 shrink-0" />
                {formatDelta(kpi, delta)}
              </p>
            )}
          </article>
        );
      })}
    </div>
  );
};
