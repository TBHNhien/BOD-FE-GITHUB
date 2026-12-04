"use client";

import { useMemo } from "react";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  DASHBOARD_PERIOD_TYPE,
  type ExecutiveDashboardFilterParams,
} from "../types/dashboard.type";
import {
  canGoNextMonth,
  canGoNextQuarter,
  canGoNextYear,
  clampMonth,
  clampQuarter,
  getBusinessTodayParts,
  shiftMonth,
  shiftQuarter,
  type DashboardUiPeriod,
} from "../utils/dashboard-period.utils";

export const DASHBOARD_UI_PERIOD_VALUES = ["quarter", "year"] as const;
export const OVERVIEW_UI_PERIOD_VALUES = ["month", "quarter", "year"] as const;
export const MONTH_YEAR_PERIOD_VALUES = ["month", "year"] as const;

const { year: defaultYear, quarter: defaultQuarter, month: defaultMonth } = getBusinessTodayParts();

export const dashboardSearchParsers = {
  period: parseAsStringLiteral(OVERVIEW_UI_PERIOD_VALUES).withDefault("quarter"),
  year: parseAsInteger.withDefault(defaultYear),
  quarter: parseAsInteger.withDefault(defaultQuarter),
  month: parseAsInteger.withDefault(defaultMonth),
};

export type DashboardSearchParams = {
  period: DashboardUiPeriod;
  year: number;
  quarter: number;
  month?: number;
};

export interface UseDashboardSearchParamsOptions {
  allowedPeriods?: readonly DashboardUiPeriod[];
  defaultPeriod?: DashboardUiPeriod;
}

/** Map URL state → query BE; chỉ gửi field hợp lệ theo `period`. */
export const toFilterParams = (params: DashboardSearchParams): ExecutiveDashboardFilterParams => {
  if (params.period === "month") {
    return {
      periodType: DASHBOARD_PERIOD_TYPE.Month,
      year: params.year,
      month: clampMonth(params.month ?? defaultMonth),
    };
  }
  if (params.period === "quarter") {
    return {
      periodType: DASHBOARD_PERIOD_TYPE.Quarter,
      year: params.year,
      quarter: clampQuarter(params.quarter),
    };
  }
  return { periodType: DASHBOARD_PERIOD_TYPE.Year, year: params.year };
};

export const useDashboardSearchParams = (options?: UseDashboardSearchParamsOptions) => {
  const allowed = options?.allowedPeriods ?? OVERVIEW_UI_PERIOD_VALUES;
  const fallbackPeriod = options?.defaultPeriod ?? "quarter";

  const [rawParams, setParams] = useQueryStates(dashboardSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const effectivePeriod: DashboardUiPeriod = allowed.includes(rawParams.period)
    ? rawParams.period
    : fallbackPeriod;

  const params = useMemo<DashboardSearchParams>(
    () => ({
      period: effectivePeriod,
      year: rawParams.year,
      quarter: clampQuarter(rawParams.quarter),
      month: clampMonth(rawParams.month),
    }),
    [effectivePeriod, rawParams.year, rawParams.quarter, rawParams.month],
  );

  const filterParams = useMemo(() => toFilterParams(params), [params]);

  const setPeriod = (next: DashboardUiPeriod) => {
    void setParams({
      period: next,
      ...(next === "year" ? { quarter: null, month: null } : {}),
      ...(next === "quarter" ? { month: null } : {}),
      ...(next === "month" ? { quarter: null } : {}),
    });
  };

  const goToCurrent = () => {
    const current = getBusinessTodayParts();
    if (params.period === "month") {
      void setParams({ year: current.year, month: current.month });
      return;
    }
    if (params.period === "quarter") {
      void setParams({ year: current.year, quarter: current.quarter });
      return;
    }
    void setParams({ year: current.year });
  };

  const stepPeriod = (delta: -1 | 1) => {
    if (params.period === "month") {
      const m = clampMonth(params.month ?? defaultMonth);
      const next = shiftMonth({ year: params.year, month: m }, delta);
      if (delta > 0 && !canGoNextMonth({ year: params.year, month: m })) return;
      void setParams({ year: next.year, month: next.month });
      return;
    }
    if (params.period === "quarter") {
      const next = shiftQuarter({ year: params.year, quarter: params.quarter }, delta);
      if (delta > 0 && !canGoNextQuarter(params)) return;
      void setParams({ year: next.year, quarter: next.quarter });
      return;
    }
    if (delta > 0 && !canGoNextYear(params.year)) return;
    void setParams({ year: params.year + delta });
  };

  const canStepNext =
    params.period === "month"
      ? canGoNextMonth({ year: params.year, month: clampMonth(params.month ?? defaultMonth) })
      : params.period === "quarter"
        ? canGoNextQuarter({ year: params.year, quarter: params.quarter })
        : canGoNextYear(params.year);

  return {
    params,
    setParams,
    setPeriod,
    filterParams,
    goToCurrent,
    stepPeriod,
    canStepNext,
  };
};
