import type { ProjectRevenueCostYear } from "@/features/data-entry";
import type { DataEntryState } from "./data-entry-model";

/** Năm hợp lệ từ query `year` (2000–2100), mặc định năm hiện tại. */
export const parseYear = (raw: string | null): number => {
  const year = Number(raw);
  return Number.isInteger(year) && year >= 2000 && year <= 2100 ? year : new Date().getFullYear();
};

export const monthKey = (year: number, month: number) =>
  `${year}-${String(month).padStart(2, "0")}`;

/** 12 tháng doanh thu / giá vốn dự án lấy từ section FINANCE đã nhập. */
export const toProjectRevenueCostYear = (
  state: DataEntryState,
  year: number,
): ProjectRevenueCostYear => ({
  year,
  months: Array.from({ length: 12 }, (_, i) => {
    const finance = state.financeByMonth[monthKey(year, i + 1)];
    return {
      month: i + 1,
      revenue: finance?.revenue.project ?? null,
      cost: finance?.costOfGoods.project ?? null,
    };
  }),
});
