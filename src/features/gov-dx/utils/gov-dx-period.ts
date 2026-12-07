import type { DashboardSearchParams } from "@/features/dashboard";
import { GOV_DX_PROVINCES, type GovDxMonthRecord, type GovDxProvinceSeed } from "../gov-dx.mock";

export interface GovDxPeriodRange {
  from: string;
  to: string;
  expectedMonths: number;
}

export interface GovDxProvinceSummary {
  provinceId: number;
  provinceCode: string;
  provinceName: string;
  shortName: string;
  revenue: number;
  percentage: number;
  monthCount: number;
}

export interface GovDxSnapshot {
  from: string;
  to: string;
  expectedMonths: number;
  totalRevenue: number;
  provinceCount: number;
  provinces: GovDxProvinceSummary[];
}

const padMonth = (month: number): string => String(month).padStart(2, "0");

const periodStartOf = (year: number, month: number): string => `${year}-${padMonth(month)}-01`;

export const govDxPeriodRange = (params: DashboardSearchParams): GovDxPeriodRange => {
  if (params.period === "month") {
    const start = periodStartOf(params.year, params.month ?? 1);
    return { from: start, to: start, expectedMonths: 1 };
  }
  if (params.period === "quarter") {
    const startMonth = (params.quarter - 1) * 3 + 1;
    return {
      from: periodStartOf(params.year, startMonth),
      to: periodStartOf(params.year, startMonth + 2),
      expectedMonths: 3,
    };
  }
  return {
    from: periodStartOf(params.year, 1),
    to: periodStartOf(params.year, 12),
    expectedMonths: 12,
  };
};

export const monthsInRange = (
  months: readonly GovDxMonthRecord[],
  range: GovDxPeriodRange,
): GovDxMonthRecord[] =>
  months
    .filter((month) => month.periodStart >= range.from && month.periodStart <= range.to)
    .sort((a, b) => a.periodStart.localeCompare(b.periodStart));

const roundShare = (revenue: number, total: number): number =>
  total > 0 ? Math.round((revenue / total) * 1000) / 10 : 0;

export const buildGovDxSnapshot = (params: DashboardSearchParams): GovDxSnapshot => {
  const range = govDxPeriodRange(params);
  const rows = GOV_DX_PROVINCES.map((province) => {
    const months = monthsInRange(province.months, range);
    const revenue = months.reduce((sum, month) => sum + month.revenue, 0);
    return { province, revenue, monthCount: months.length };
  }).filter((row) => row.revenue > 0 || row.monthCount > 0);

  const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  const provinces = rows
    .map((row) => ({
      provinceId: row.province.provinceId,
      provinceCode: row.province.provinceCode,
      provinceName: row.province.provinceName,
      shortName: row.province.shortName,
      revenue: row.revenue,
      percentage: roundShare(row.revenue, totalRevenue),
      monthCount: row.monthCount,
    }))
    .sort((a, b) => b.revenue - a.revenue);

  return {
    ...range,
    totalRevenue,
    provinceCount: provinces.length,
    provinces,
  };
};

export const findGovDxProvince = (id: string): GovDxProvinceSeed | undefined =>
  GOV_DX_PROVINCES.find((province) => String(province.provinceId) === id);

/** Các mốc tháng trong kỳ, kể cả tháng chưa nhập (doanh thu 0). */
export const periodMonthSlots = (range: GovDxPeriodRange): string[] => {
  const slots: string[] = [];
  let cursor = range.from;
  while (cursor <= range.to) {
    slots.push(cursor);
    const [yearText, monthText] = cursor.split("-");
    const year = Number(yearText);
    const month = Number(monthText);
    const nextMonth = month === 12 ? 1 : month + 1;
    const nextYear = month === 12 ? year + 1 : year;
    cursor = periodStartOf(nextYear, nextMonth);
  }
  return slots;
};
