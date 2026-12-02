import type { DashboardPeriod } from "../types/dashboard.type";
import type { HrCostCategoryKey, HrCostRatioItem } from "../types/hr.type";

export interface DerivedHrCostItem {
  key: HrCostCategoryKey;
  percent: number;
  amountVnd: number;
}

export interface DerivedHrCostMetrics {
  totalCostVnd: number;
  costPerEmployeePeriodVnd: number;
  costPerEmployeeMonthlyVnd: number;
  items: DerivedHrCostItem[];
}

/**
 * Suy ra chi phí bình quân / nhân sự và cơ cấu đãi ngộ từ tổng chi phí nhân sự hiện hành (ưu tiên số THẬT
 * từ hạng mục `PERSONNEL`, fallback số mẫu) + tổng nhân sự trên cùng màn hình để tổng các hạng mục luôn khớp 100%.
 */
export const deriveHrCostMetrics = (
  effectiveCostVnd: number,
  headcount: number,
  period: DashboardPeriod,
  ratios: readonly HrCostRatioItem[],
): DerivedHrCostMetrics => {
  const safeCost = effectiveCostVnd > 0 ? effectiveCostVnd : 0;
  const months = period === "quarter" ? 3 : 12;
  const costPerEmployeePeriodVnd = headcount > 0 ? safeCost / headcount : 0;
  const costPerEmployeeMonthlyVnd = costPerEmployeePeriodVnd / months;

  const totalRatio = ratios.reduce((sum, r) => sum + r.percent, 0);
  if (ratios.length === 0 || totalRatio <= 0) {
    return {
      totalCostVnd: safeCost,
      costPerEmployeePeriodVnd,
      costPerEmployeeMonthlyVnd,
      items: [],
    };
  }

  let allocated = 0;
  const items: DerivedHrCostItem[] = ratios.map((item, idx) => {
    const isLast = idx === ratios.length - 1;
    const normalizedPercent = (item.percent / totalRatio) * 100;
    const amountVnd = isLast
      ? Math.max(0, safeCost - allocated)
      : Math.round((safeCost * normalizedPercent) / 100);
    allocated += amountVnd;
    return {
      key: item.key,
      percent: Math.round(normalizedPercent * 10) / 10,
      amountVnd,
    };
  });

  return {
    totalCostVnd: safeCost,
    costPerEmployeePeriodVnd,
    costPerEmployeeMonthlyVnd,
    items,
  };
};
