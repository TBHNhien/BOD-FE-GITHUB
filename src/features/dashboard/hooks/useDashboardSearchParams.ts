"use client";

import { useMemo } from "react";
import { parseAsInteger, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  DASHBOARD_PERIOD_TYPE,
  type ExecutiveDashboardFilterParams,
} from "../types/dashboard.type";
import {
  canGoNextQuarter,
  canGoNextYear,
  clampQuarter,
  getBusinessTodayParts,
  shiftQuarter,
  type DashboardUiPeriod,
} from "../utils/dashboard-period.utils";

export const DASHBOARD_UI_PERIOD_VALUES = ["quarter", "year"] as const;

const { year: defaultYear, quarter: defaultQuarter } = getBusinessTodayParts();

export const dashboardSearchParsers = {
  period: parseAsStringLiteral(DASHBOARD_UI_PERIOD_VALUES).withDefault("quarter"),
  year: parseAsInteger.withDefault(defaultYear),
  quarter: parseAsInteger.withDefault(defaultQuarter),
};

export type DashboardSearchParams = {
  period: DashboardUiPeriod;
  year: number;
  quarter: number;
};

/** Map URL state → query BE; chỉ gửi field hợp lệ theo `period`. */
export const toFilterParams = (params: DashboardSearchParams): ExecutiveDashboardFilterParams => {
  if (params.period === "quarter") {
    return {
      periodType: DASHBOARD_PERIOD_TYPE.Quarter,
      year: params.year,
      quarter: clampQuarter(params.quarter),
    };
  }
  return { periodType: DASHBOARD_PERIOD_TYPE.Year, year: params.year };
};

export const useDashboardSearchParams = () => {
  const [rawParams, setParams] = useQueryStates(dashboardSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const params = useMemo<DashboardSearchParams>(
    () => ({
      period: rawParams.period,
      year: rawParams.year,
      quarter: clampQuarter(rawParams.quarter),
    }),
    [rawParams.period, rawParams.year, rawParams.quarter],
  );

  const filterParams = useMemo(() => toFilterParams(params), [params]);

  const setPeriod = (next: DashboardUiPeriod) => {
    void setParams({
      period: next,
      ...(next === "year" ? { quarter: null } : {}),
    });
  };

  const goToCurrent = () => {
    const current = getBusinessTodayParts();
    if (params.period === "quarter") {
      void setParams({ year: current.year, quarter: current.quarter });
      return;
    }
    void setParams({ year: current.year });
  };

  const stepPeriod = (delta: -1 | 1) => {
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
    params.period === "quarter"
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
