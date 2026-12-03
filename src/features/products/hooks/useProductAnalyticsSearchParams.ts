"use client";

import { parseAsInteger, parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  canGoNextQuarter,
  canGoNextYear,
  clampQuarter,
  DASHBOARD_UI_PERIOD_VALUES,
  getBusinessTodayParts,
  shiftQuarter,
  type DashboardSearchParams,
  type DashboardUiPeriod,
} from "@/features/dashboard";
import type { ProductAnalyticsFilterParams } from "../types/product-analytics.type";
import { parsePositiveId } from "../utils/product-analytics.utils";

const { year: defaultYear, quarter: defaultQuarter } = getBusinessTodayParts();

export const productAnalyticsSearchParsers = {
  period: parseAsStringLiteral(DASHBOARD_UI_PERIOD_VALUES).withDefault("quarter"),
  year: parseAsInteger.withDefault(defaultYear),
  quarter: parseAsInteger.withDefault(defaultQuarter),
  search: parseAsString.withDefault(""),
  status: parseAsString.withDefault(""),
  pricingModel: parseAsString.withDefault(""),
  ownerUserId: parseAsString.withDefault(""),
  industryId: parseAsString.withDefault(""),
};

export const useProductAnalyticsSearchParams = () => {
  const [raw, setParams] = useQueryStates(productAnalyticsSearchParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const periodParams: DashboardSearchParams = {
    period: raw.period,
    year: raw.year,
    quarter: clampQuarter(raw.quarter),
  };

  const analyticsParams: ProductAnalyticsFilterParams = {
    periodType: periodParams.period === "quarter" ? "Quarter" : "Year",
    year: periodParams.year,
    ...(periodParams.period === "quarter" ? { quarter: periodParams.quarter } : {}),
    search: raw.search.trim() || undefined,
    status: raw.status || undefined,
    pricingModel: raw.pricingModel || undefined,
    ownerUserId: parsePositiveId(raw.ownerUserId),
    industryId: parsePositiveId(raw.industryId),
  };

  const activeFilterCount = [raw.status, raw.pricingModel, raw.ownerUserId, raw.industryId].filter(
    Boolean,
  ).length;

  const setPeriod = (next: DashboardUiPeriod) => {
    if (next === "month") return;
    void setParams({
      period: next,
      ...(next === "year" ? { quarter: null } : {}),
    });
  };

  const goToCurrent = () => {
    const current = getBusinessTodayParts();
    if (periodParams.period === "quarter") {
      void setParams({ year: current.year, quarter: current.quarter });
      return;
    }
    void setParams({ year: current.year });
  };

  const stepPeriod = (delta: -1 | 1) => {
    if (periodParams.period === "quarter") {
      const next = shiftQuarter({ year: periodParams.year, quarter: periodParams.quarter }, delta);
      if (delta > 0 && !canGoNextQuarter(periodParams)) return;
      void setParams({ year: next.year, quarter: next.quarter });
      return;
    }
    if (delta > 0 && !canGoNextYear(periodParams.year)) return;
    void setParams({ year: periodParams.year + delta });
  };

  const canStepNext =
    periodParams.period === "quarter"
      ? canGoNextQuarter({ year: periodParams.year, quarter: periodParams.quarter })
      : canGoNextYear(periodParams.year);

  return {
    params: raw,
    periodParams,
    analyticsParams,
    activeFilterCount,
    setParams,
    setPeriod,
    goToCurrent,
    stepPeriod,
    canStepNext,
  };
};
