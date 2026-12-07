"use client";

import { CompanyExpenseListView } from "@/features/company-expenses";
import { RevenueCostTotalsCard } from "@/features/data-entry";

/** Ghép lưới Tổng doanh thu – Tổng chi phí (data-entry) vào tab Chi phí doanh nghiệp ở tầng app, tránh vòng import feature. */
export const CompanyExpensesScreen = () => (
  <CompanyExpenseListView
    renderTotals={({ year, companyExpenseByMonth }) => (
      <RevenueCostTotalsCard year={year} companyExpenseByMonth={companyExpenseByMonth} />
    )}
  />
);
