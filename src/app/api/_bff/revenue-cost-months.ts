import type { RevenueCostYear } from "@/features/data-entry";
import type { DataEntryState } from "./data-entry-model";

/** Năm hợp lệ từ query `year` (2000–2100), mặc định năm hiện tại. */
export const parseYear = (raw: string | null): number => {
  const year = Number(raw);
  return Number.isInteger(year) && year >= 2000 && year <= 2100 ? year : new Date().getFullYear();
};

export const monthKey = (year: number, month: number) =>
  `${year}-${String(month).padStart(2, "0")}`;

export const yearRange = (year: number) => ({
  fromMonth: monthKey(year, 1),
  toMonth: monthKey(year, 12),
});

const sumKnown = (values: (number | null)[]): number | null =>
  values.some((v) => v !== null) ? values.reduce<number>((sum, v) => sum + (v ?? 0), 0) : null;

/**
 * 12 tháng từ section FINANCE: tổng doanh thu nhập tay (revenueTotal), chi phí tổng do BE tự tính
 * (costTotal = Chi phí doanh nghiệp (không cộng giá vốn), chỉ có khi đọc qua feed Điều Hành), số dự án (tab Tài chính),
 * và tổng các khoản doanh thu thành phần để FE so lệch.
 */
export const toRevenueCostYear = (state: DataEntryState, year: number): RevenueCostYear => ({
  year,
  months: Array.from({ length: 12 }, (_, i) => {
    const f = state.financeByMonth[monthKey(year, i + 1)];
    return {
      month: i + 1,
      revenueTotal: f?.totals.revenue ?? null,
      opportunityTotal: f?.totals.opportunity ?? null,
      costTotal: f?.costTotal ?? null,
      revenueProject: f?.revenue.project ?? null,
      costProject: f?.costOfGoods.project ?? null,
      revenueParts: f
        ? sumKnown([
            f.revenue.project,
            f.revenue.saas,
            f.revenue.service,
            f.revenue.training,
            f.revenue.other,
          ])
        : null,
    };
  }),
});
