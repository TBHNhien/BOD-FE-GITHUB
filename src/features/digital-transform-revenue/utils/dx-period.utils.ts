import type { DxRevenuePeriodParams } from "../types/digital-transform-revenue.type";

/** Month picker `YYYY-MM` → BE `YYYY-MM-01`. */
export const toPeriodStart = (yearMonth: string): string => {
  const trimmed = yearMonth.trim();
  if (/^\d{4}-\d{2}-01$/.test(trimmed)) return trimmed;
  if (/^\d{4}-\d{2}$/.test(trimmed)) return `${trimmed}-01`;
  return trimmed;
};

/** BE `YYYY-MM-01` → month picker `YYYY-MM`. */
export const toYearMonth = (periodStart: string): string => periodStart.slice(0, 7);

export const monthPeriodParams = (year: number, month: number): DxRevenuePeriodParams => {
  const mm = String(month).padStart(2, "0");
  const start = `${year}-${mm}-01`;
  return { from: start, to: start };
};

export const yearPeriodParams = (year: number): DxRevenuePeriodParams => ({ year });

export const quarterPeriodParams = (year: number, quarter: number): DxRevenuePeriodParams => ({
  year,
  quarter,
});

/** Map period UI overview (month|year) → query summary/list. */
export const fromOverviewPeriod = (input: {
  period: "month" | "quarter" | "year";
  year: number;
  month?: number;
  quarter?: number;
}): DxRevenuePeriodParams => {
  if (input.period === "month") {
    return monthPeriodParams(input.year, input.month ?? 1);
  }
  if (input.period === "quarter") {
    return quarterPeriodParams(input.year, input.quarter ?? 1);
  }
  return yearPeriodParams(input.year);
};
