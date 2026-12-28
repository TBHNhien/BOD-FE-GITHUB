"use client";

import {
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
} from "@/features/dashboard";

const PLAN_YEAR = 2027;
const PLAN_YEAR_RANGE = { min: PLAN_YEAR, max: PLAN_YEAR };
const YEAR_MODE = ["year"] as const;

export const AopFilters = ({
  view,
  month = 1,
  onViewChange,
  onMonthChange,
}: {
  view?: "year" | "month";
  month?: number;
  onViewChange?: (view: "year" | "month") => void;
  onMonthChange?: (month: number) => void;
}) => (
  <DashboardPeriodFilter
    variant="pill"
    modes={view ? MONTH_YEAR_PERIOD_VALUES : YEAR_MODE}
    yearRange={PLAN_YEAR_RANGE}
    params={{ period: view ?? "year", year: PLAN_YEAR, month, quarter: 1 }}
    canStepNext={view === "month" && month < 12}
    onPeriodChange={(period) => {
      if (period === "year" || period === "month") onViewChange?.(period);
    }}
    onStep={(delta) => {
      if (view === "month") onMonthChange?.(Math.max(1, Math.min(12, month + delta)));
    }}
    onSelectMonth={(_, selectedMonth) => onMonthChange?.(selectedMonth)}
    onSelectQuarter={() => {}}
    onSelectYear={() => {}}
    onGoCurrent={() => {
      const today = getBusinessTodayParts();
      if (view === "month" && today.year === PLAN_YEAR) onMonthChange?.(today.month);
    }}
  />
);
