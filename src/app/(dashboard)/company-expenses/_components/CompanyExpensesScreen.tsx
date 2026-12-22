"use client";

import { CompanyExpenseListView } from "@/features/company-expenses";

/**
 * Tab Chi phí doanh nghiệp. Thẻ "Tổng Doanh Thu Và Cơ Hội" (`RevenueCostTotalsCard` của data-entry) tạm ẩn
 * theo yêu cầu BOD 22/12/2026 — doanh thu đã tính từ Dự án / MebiOS / CĐS. Muốn hiện lại: truyền
 * `renderTotals={({ year }) => <RevenueCostTotalsCard year={year} />}`.
 */
export const CompanyExpensesScreen = () => <CompanyExpenseListView />;
