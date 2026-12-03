import type { BlockDataStatus, DashboardPeriod } from "../types/dashboard.type";
import type { HrCostCategoryKey, HrCostRatioItem, HrPersonnelCostSummary } from "../types/hr.type";

export interface DerivedHrCostItem {
  key: HrCostCategoryKey;
  percent: number;
  amountVnd: number;
}

export interface DerivedHrCostMetrics {
  totalCostVnd: number | null;
  costPerEmployeePeriodVnd: number | null;
  costPerEmployeeMonthlyVnd: number | null;
  items: DerivedHrCostItem[] | null;
  dataStatus: BlockDataStatus;
}

export interface ResolvedHrPersonnelCost {
  amountVnd: number | null;
  shareOfTotalCostPercent: number | null;
  shareOfRevenuePercent: number | null;
  dataStatus: BlockDataStatus;
}

/**
 * Thứ tự ưu tiên chi phí nhân sự (mục 4.6 kế hoạch BE):
 * 1. `hr.personnelCost` đã nhập trong Nhập số liệu
 * 2. `CompanyExpense` nhóm `Code = PERSONNEL` từ BE thật
 * 3. Không có cả hai ⇒ `null` + `dataStatus: "none"` (hiển thị "—").
 * KHÔNG cộng trùng cả hai.
 */
export const resolveHrPersonnelCost = ({
  entered,
  bePersonnelVnd,
  bePersonnelSharePercent,
  beTotalCompanyExpenseVnd,
  effectiveRevenueVnd,
}: {
  entered?: HrPersonnelCostSummary;
  bePersonnelVnd: number | null;
  bePersonnelSharePercent: number | null;
  beTotalCompanyExpenseVnd: number | null;
  effectiveRevenueVnd: number;
}): ResolvedHrPersonnelCost => {
  if (entered && entered.dataStatus !== "none" && entered.totalVnd !== null) {
    const amountVnd = entered.totalVnd;
    let shareOfTotalCostPercent: number | null = null;
    if (beTotalCompanyExpenseVnd !== null && beTotalCompanyExpenseVnd > 0) {
      const nonPersonnelExpense = Math.max(0, beTotalCompanyExpenseVnd - (bePersonnelVnd ?? 0));
      const adjustedTotalCost = nonPersonnelExpense + amountVnd;
      shareOfTotalCostPercent =
        adjustedTotalCost > 0 ? (amountVnd / adjustedTotalCost) * 100 : null;
    }
    const shareOfRevenuePercent =
      effectiveRevenueVnd > 0 ? (amountVnd / effectiveRevenueVnd) * 100 : null;

    return {
      amountVnd,
      shareOfTotalCostPercent,
      shareOfRevenuePercent,
      dataStatus: entered.dataStatus,
    };
  }

  if (bePersonnelVnd !== null) {
    return {
      amountVnd: bePersonnelVnd,
      shareOfTotalCostPercent: bePersonnelSharePercent,
      shareOfRevenuePercent:
        effectiveRevenueVnd > 0 ? (bePersonnelVnd / effectiveRevenueVnd) * 100 : null,
      dataStatus: "actual",
    };
  }

  return {
    amountVnd: null,
    shareOfTotalCostPercent: null,
    shareOfRevenuePercent: null,
    dataStatus: "none",
  };
};

/**
 * Chi phí bình quân / nhân sự và cơ cấu đãi ngộ 4 mục:
 * - Nếu có `entered.breakdown` từ Nhập số liệu ⇒ dùng trực tiếp 4 khoản đã gộp (khớp 100% tay).
 * - Nếu chỉ có tổng `PERSONNEL` từ BE ⇒ chia tạm theo tỷ lệ tham chiếu (`dataStatus: "partial"`).
 * - Nếu chưa có dữ liệu ⇒ trả `null` + `dataStatus: "none"` (hiển thị "—").
 */
export const deriveHrCostMetrics = (
  entered: HrPersonnelCostSummary | undefined,
  fallbackBePersonnelVnd: number | null,
  headcount: number,
  period: DashboardPeriod,
  ratios: readonly HrCostRatioItem[],
): DerivedHrCostMetrics => {
  const periodMonths = period === "month" ? 1 : period === "quarter" ? 3 : 12;

  if (entered && entered.dataStatus !== "none" && entered.totalVnd !== null && entered.breakdown) {
    const totalCostVnd = entered.totalVnd;
    const monthsDivisor = entered.enteredMonths > 0 ? entered.enteredMonths : periodMonths;
    const costPerEmployeePeriodVnd = headcount > 0 ? totalCostVnd / headcount : null;
    const costPerEmployeeMonthlyVnd =
      costPerEmployeePeriodVnd !== null ? costPerEmployeePeriodVnd / monthsDivisor : null;

    return {
      totalCostVnd,
      costPerEmployeePeriodVnd,
      costPerEmployeeMonthlyVnd,
      items: entered.breakdown.map((item) => ({
        key: item.key,
        percent: item.percent,
        amountVnd: item.amountVnd,
      })),
      dataStatus: entered.dataStatus,
    };
  }

  if (fallbackBePersonnelVnd === null || fallbackBePersonnelVnd <= 0) {
    return {
      totalCostVnd: null,
      costPerEmployeePeriodVnd: null,
      costPerEmployeeMonthlyVnd: null,
      items: null,
      dataStatus: "none",
    };
  }

  const safeCost = fallbackBePersonnelVnd;
  const costPerEmployeePeriodVnd = headcount > 0 ? safeCost / headcount : null;
  const costPerEmployeeMonthlyVnd =
    costPerEmployeePeriodVnd !== null ? costPerEmployeePeriodVnd / periodMonths : null;

  const totalRatio = ratios.reduce((sum, r) => sum + r.percent, 0);
  if (ratios.length === 0 || totalRatio <= 0) {
    return {
      totalCostVnd: safeCost,
      costPerEmployeePeriodVnd,
      costPerEmployeeMonthlyVnd,
      items: [],
      dataStatus: "partial",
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
    dataStatus: "partial",
  };
};
