"use client";

import { DashboardPeriodFilter, getBusinessTodayParts } from "@/features/dashboard";

const PLAN_YEAR_RANGE = { min: 2020, max: 2100 };
const YEAR_MODE = ["year"] as const;

export const AopFilters = ({
  year = 2027,
  onYearChange,
}: {
  year?: number;
  onYearChange?: (year: number) => void;
}) => (
  <DashboardPeriodFilter
    variant="pill"
    hideLabel
    modes={YEAR_MODE}
    yearRange={PLAN_YEAR_RANGE}
    params={{ period: "year", year, month: 1, quarter: 1 }}
    canStepNext={year < 2100}
    onPeriodChange={() => {}}
    onStep={(delta) => onYearChange?.(Math.max(2020, Math.min(2100, year + delta)))}
    onSelectMonth={() => {}}
    onSelectQuarter={() => {}}
    onSelectYear={(value) => onYearChange?.(value)}
    onGoCurrent={() => onYearChange?.(getBusinessTodayParts().year)}
  />
);
