import { todayInBusinessZone } from "@/shared/utils/date.utils";

export type DashboardUiPeriod = "month" | "quarter" | "year";

export interface MonthRef {
  year: number;
  month: number;
}

export interface QuarterRef {
  year: number;
  quarter: number;
}

export interface YearRef {
  year: number;
}

const QUARTER_RANGES: Record<
  number,
  { fromMonth: string; fromDay: string; toMonth: string; toDay: string }
> = {
  1: { fromMonth: "01", fromDay: "01", toMonth: "03", toDay: "31" },
  2: { fromMonth: "04", fromDay: "01", toMonth: "06", toDay: "30" },
  3: { fromMonth: "07", fromDay: "01", toMonth: "09", toDay: "30" },
  4: { fromMonth: "10", fromDay: "01", toMonth: "12", toDay: "31" },
};

export const getBusinessTodayParts = () => {
  const today = todayInBusinessZone();
  const year = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7));
  const quarter = Math.floor((month - 1) / 3) + 1;
  return { today, year, month, quarter };
};

export const clampQuarter = (quarter: number) => Math.min(4, Math.max(1, quarter));

export const clampMonth = (month: number) => Math.min(12, Math.max(1, month));

export const shiftMonth = ({ year, month }: MonthRef, delta: number): MonthRef => {
  const absolute = year * 12 + (clampMonth(month) - 1) + delta;
  return {
    year: Math.floor(absolute / 12),
    month: (absolute % 12) + 1,
  };
};

export const isFutureMonth = (ref: MonthRef): boolean => {
  const current = getBusinessTodayParts();
  return ref.year > current.year || (ref.year === current.year && ref.month > current.month);
};

export const isCurrentMonth = (ref: MonthRef): boolean => {
  const current = getBusinessTodayParts();
  return ref.year === current.year && ref.month === current.month;
};

export const canGoNextMonth = (ref: MonthRef): boolean => !isFutureMonth(shiftMonth(ref, 1));

export const getQuarterDateRange = (year: number, quarter: number) => {
  const q = clampQuarter(quarter);
  const range = QUARTER_RANGES[q];
  return {
    fromDate: `${year}-${range.fromMonth}-${range.fromDay}`,
    toDate: `${year}-${range.toMonth}-${range.toDay}`,
  };
};

export const getYearDateRange = (year: number) => ({
  fromDate: `${year}-01-01`,
  toDate: `${year}-12-31`,
});

export const shiftQuarter = ({ year, quarter }: QuarterRef, delta: number): QuarterRef => {
  const absolute = year * 4 + (clampQuarter(quarter) - 1) + delta;
  return {
    year: Math.floor(absolute / 4),
    quarter: (absolute % 4) + 1,
  };
};

export const isFutureQuarter = (ref: QuarterRef): boolean => {
  const current = getBusinessTodayParts();
  return ref.year > current.year || (ref.year === current.year && ref.quarter > current.quarter);
};

export const isCurrentQuarter = (ref: QuarterRef): boolean => {
  const current = getBusinessTodayParts();
  return ref.year === current.year && ref.quarter === current.quarter;
};

export const canGoNextQuarter = (ref: QuarterRef): boolean =>
  !isFutureQuarter(shiftQuarter(ref, 1));

export const isFutureYear = (year: number): boolean => year > getBusinessTodayParts().year;

export const isCurrentYear = (year: number): boolean => year === getBusinessTodayParts().year;

export const canGoNextYear = (year: number): boolean => !isFutureYear(year + 1);

export const formatPeriodDay = (iso: string, withYear: boolean): string => {
  const [, month, day] = iso.split("-");
  if (!month || !day) return iso;
  if (!withYear) return `${day}/${month}`;
  return `${day}/${month}/${iso.slice(0, 4)}`;
};

export const formatDateRangeLabel = (fromDate: string, toDate: string): string => {
  const sameYear = fromDate.slice(0, 4) === toDate.slice(0, 4);
  return `${formatPeriodDay(fromDate, !sameYear)} – ${formatPeriodDay(toDate, true)}`;
};
