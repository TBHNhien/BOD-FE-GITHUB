import { HR_WORKFORCE_KEYS } from "@/features/data-entry";
import type {
  HrWorkforceKey,
  AccountingBalances,
  DataEntryAuditMeta,
  DataEntryStatusResponse,
  FinanceLedgerEntry,
  FinanceMonthData,
  FinanceTotals,
  HrMonthData,
  MonthTabStatusMap,
  SaasCostsMonthData,
  SaasSubscriptionRecord,
  TabCompletionStatus,
  YearMonthOverviewItem,
} from "@/features/data-entry";

export interface StoredFinanceMonth extends FinanceMonthData, DataEntryAuditMeta {
  periodStart: string;
  /** PnL tính thuế: nhập ở tab Kế toán, BE lưu trong section FINANCE. */
  taxableProfit: number | null;
  /** Thuế TNDN của tháng do BE tự tính, chỉ đọc; không bao giờ ghi lên BE. */
  taxAmount: number | null;
  totals: FinanceTotals;
  /** Chi phí tổng của tháng do BE tự tính (Chi phí doanh nghiệp (không cộng giá vốn)), chỉ có ở feed Điều Hành; không bao giờ ghi lên BE. */
  costTotal: number | null;
}

export interface StoredAccountingMonth extends AccountingBalances, DataEntryAuditMeta {
  periodStart: string;
  asOfDate: string;
}

export interface StoredHrMonth extends HrMonthData, DataEntryAuditMeta {
  periodStart: string;
}

export interface StoredSaasCostsMonth extends SaasCostsMonthData, DataEntryAuditMeta {
  periodStart: string;
}

export interface DataEntryState {
  financeByMonth: Record<string, StoredFinanceMonth>;
  accountingByMonth: Record<string, StoredAccountingMonth>;
  hrByMonth: Record<string, StoredHrMonth>;
  saasCostsByMonth: Record<string, StoredSaasCostsMonth>;
  subscriptions: SaasSubscriptionRecord[];
}

export const isValidMonthKey = (month: string): boolean => /^\d{4}-(0[1-9]|1[0-2])$/.test(month);

export const prevMonthKey = (month: string): string => {
  const [yStr, mStr] = month.split("-");
  const y = Number(yStr);
  const m = Number(mStr);
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
};

export const monthEndDate = (month: string): string => {
  const [yStr, mStr] = month.split("-");
  const lastDay = new Date(Number(yStr), Number(mStr), 0).getDate();
  return `${month}-${String(lastDay).padStart(2, "0")}`;
};

export const buildEmptyFinance = (month: string): StoredFinanceMonth => ({
  periodStart: `${month}-01`,
  revenue: { project: null, saas: null, service: null, training: null, other: null },
  costOfGoods: { project: null, saas: null, service: null, other: null },
  taxableProfit: null,
  taxAmount: null,
  notes: null,
  totals: { revenue: null, opportunity: null },
  costTotal: null,
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const toFinanceEntries = (data: FinanceMonthData): FinanceLedgerEntry[] => [
  { entryType: "REVENUE", stream: "PROJECT", amount: data.revenue.project },
  { entryType: "REVENUE", stream: "SAAS", amount: data.revenue.saas },
  { entryType: "REVENUE", stream: "SERVICE", amount: data.revenue.service },
  { entryType: "REVENUE", stream: "TRAINING", amount: data.revenue.training },
  { entryType: "REVENUE", stream: "OTHER", amount: data.revenue.other },
  { entryType: "COST_OF_GOODS", stream: "PROJECT", amount: data.costOfGoods.project },
  { entryType: "COST_OF_GOODS", stream: "SAAS", amount: data.costOfGoods.saas },
  { entryType: "COST_OF_GOODS", stream: "SERVICE", amount: data.costOfGoods.service },
  { entryType: "COST_OF_GOODS", stream: "OTHER", amount: data.costOfGoods.other },
];

export const buildEmptyAccounting = (month: string): StoredAccountingMonth => ({
  periodStart: `${month}-01`,
  asOfDate: monthEndDate(month),
  balanceSheet: {
    currentAssets: null,
    nonCurrentAssets: null,
    currentLiabilities: null,
    longTermLiabilities: null,
    equity: null,
    closingStatus: "OPEN",
  },
  cashFund: {
    bankBalance: null,
    cashOnHand: null,
    fundLoan: null,
  },
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const emptyWorkforce = (): Record<HrWorkforceKey, number | null> =>
  Object.fromEntries(HR_WORKFORCE_KEYS.map((key) => [key, null])) as Record<
    HrWorkforceKey,
    number | null
  >;

export const buildEmptyHr = (month: string): StoredHrMonth => ({
  periodStart: `${month}-01`,
  metrics: {
    headcount: null,
    existingHeadcount: null,
    officialHeadcount: null,
    departments: {},
    workforce: emptyWorkforce(),
  },
  personnelCost: {
    baseSalary: null,
    bonusAllowance: null,
    insuranceWelfare: null,
    trainingRecruiting: null,
    personnelCostTotal: null,
  },
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

export const buildEmptySaasCosts = (month: string): StoredSaasCostsMonth => ({
  periodStart: `${month}-01`,
  infrastructure: null,
  support: null,
  rnd: null,
  other: null,
  createdAt: null,
  updatedAt: null,
  updatedBy: null,
});

const completionOfNumbers = (values: readonly (number | null)[]): TabCompletionStatus => {
  const filled = values.filter((v) => v !== null).length;
  if (filled === 0) return "empty";
  if (filled === values.length) return "complete";
  return "partial";
};

export const computeMonthTabStatus = (state: DataEntryState, month: string): MonthTabStatusMap => {
  const fin = state.financeByMonth[month];
  const finance: TabCompletionStatus = fin
    ? completionOfNumbers([
        fin.revenue.project,
        fin.revenue.saas,
        fin.revenue.service,
        fin.revenue.other,
        fin.costOfGoods.project,
        fin.costOfGoods.saas,
        fin.costOfGoods.service,
        fin.costOfGoods.other,
      ])
    : "empty";

  const acc = state.accountingByMonth[month] ?? buildEmptyAccounting(month);
  const accounting = completionOfNumbers([
    acc.balanceSheet.currentAssets,
    acc.balanceSheet.nonCurrentAssets,
    acc.balanceSheet.currentLiabilities,
    acc.balanceSheet.longTermLiabilities,
    acc.balanceSheet.equity,
    acc.cashFund.bankBalance,
    acc.cashFund.cashOnHand,
    acc.cashFund.fundLoan,
    fin?.taxableProfit ?? null,
  ]);

  const hrRec = state.hrByMonth[month];
  const hr: TabCompletionStatus = hrRec
    ? completionOfNumbers([
        hrRec.metrics.headcount,
        hrRec.metrics.officialHeadcount,
        ...Object.values(hrRec.metrics.workforce),
        hrRec.personnelCost.baseSalary,
        hrRec.personnelCost.bonusAllowance,
        hrRec.personnelCost.insuranceWelfare,
        hrRec.personnelCost.trainingRecruiting,
      ])
    : "empty";

  // Tab MebiOS chỉ còn danh sách thuê bao: tháng có thuê bao phát sinh (bắt đầu / gia hạn / kết thúc) là đã nhập.
  const hasMonthSubActivity = state.subscriptions.some(
    (sub) =>
      sub.startDate.startsWith(month) ||
      Boolean(sub.renewedAt?.startsWith(month)) ||
      Boolean(sub.endDate?.startsWith(month)),
  );
  const saas: TabCompletionStatus = hasMonthSubActivity ? "complete" : "empty";

  return {
    finance,
    accounting,
    hr,
    saas,
  };
};

export const computeDataEntryStatus = (
  state: DataEntryState,
  month: string,
  year: number,
): DataEntryStatusResponse => {
  const monthStatus = computeMonthTabStatus(state, month);
  const statuses = Object.values(monthStatus);
  const completedTabs = statuses.filter((s) => s === "complete").length;

  const yearOverview: YearMonthOverviewItem[] = Array.from({ length: 12 }, (_, idx) => {
    const key = `${year}-${String(idx + 1).padStart(2, "0")}`;
    const map = computeMonthTabStatus(state, key);
    const list = Object.values(map);
    const done = list.filter((s) => s === "complete").length;
    const anyEntered = list.some((s) => s !== "empty");
    const status: TabCompletionStatus =
      done === list.length ? "complete" : anyEntered ? "partial" : "empty";
    return {
      month: key,
      completedTabs: done,
      totalTabs: list.length,
      status,
    };
  });

  return {
    month,
    year,
    monthStatus,
    completedTabs,
    totalTabs: statuses.length,
    yearOverview,
  };
};
