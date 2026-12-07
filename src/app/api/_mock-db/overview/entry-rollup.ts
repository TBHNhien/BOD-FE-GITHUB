import type {
  AccountingBctcSnapshot,
  AccountingFundsSnapshot,
  AccountingPlannedExpenseSnapshot,
  BlockDataStatus,
  EnteredCashflowSummary,
  EnteredFinanceRollup,
  EnteredSaasSummary,
  ExecutiveExtraData,
  GeneralMockData,
  HrDashboardData,
  HrHighlights,
  HrPersonnelCostBreakdownItem,
  HrPersonnelCostSummary,
  PlannedExpenseItem,
  ProfitabilitySnapshot,
  ReceivablesSnapshot,
  RevenueStructureItem,
  SaasPillarMock,
  SaasPricingTierSummary,
  SaasTopProductEntry,
} from "@/features/dashboard";
import type { HrWorkforceKey, SaasPlanTier, SaasSubscriptionRecord } from "@/features/data-entry";
import type { DataEntryState, StoredAccountingMonth } from "../../_bff/data-entry-model";

const BILLION = 1_000_000_000;
const DEFAULT_TAX_RATE_PERCENT = 20;

export interface RollupPeriodParams {
  period: "month" | "quarter" | "year";
  year: number;
  quarter?: number;
  month?: number;
  /** Ngày tham chiếu `YYYY-MM-DD` cho tính quá hạn / sắp thu (mặc định ngày hiện tại giờ VN). */
  todayIso?: string;
}

export interface PeriodWindow {
  period: "month" | "quarter" | "year";
  year: number;
  quarter: number | null;
  month?: number | null;
  months: string[];
  fromDate: string;
  toDate: string;
  label: string;
}

export interface ResolvedPeriod extends PeriodWindow {
  previous: PeriodWindow;
  todayIso: string;
}

export interface FlowRollupResult {
  total: number | null;
  enteredCount: number;
  totalMonths: number;
  status: BlockDataStatus;
}

export interface StockRollupResult<T> {
  record: T | null;
  month: string | null;
  status: BlockDataStatus;
}

export const round1 = (value: number): number => Math.round(value * 10) / 10;
const round2 = (value: number): number => Math.round(value * 100) / 100;

export const getTodayIsoVn = (): string =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Ho_Chi_Minh",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export const monthEndDateIso = (monthKey: string): string => {
  const [yStr, mStr] = monthKey.split("-");
  const year = Number(yStr);
  const month = Number(mStr);
  const lastDay = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return `${monthKey}-${String(lastDay).padStart(2, "0")}`;
};

export const addDaysIso = (isoDate: string, days: number): string => {
  const [yStr, mStr, dStr] = isoDate.split("-");
  const date = new Date(Date.UTC(Number(yStr), Number(mStr) - 1, Number(dStr)));
  date.setUTCDate(date.getUTCDate() + days);
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, "0");
  const d = String(date.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
};

const formatDateDdMmYyyy = (isoDate: string): string => {
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
};

const formatDateDdMm = (isoDate: string): string => {
  const [, m, d] = isoDate.split("-");
  if (!m || !d) return isoDate;
  return `${d}/${m}`;
};

const clampQuarter = (quarter: number): number => Math.min(4, Math.max(1, Math.trunc(quarter)));
const clampMonth = (month: number): number => Math.min(12, Math.max(1, Math.trunc(month)));

const buildPeriodWindow = (
  period: "month" | "quarter" | "year",
  year: number,
  quarter?: number,
  month?: number,
): PeriodWindow => {
  if (period === "month") {
    const m = clampMonth(month ?? 1);
    const mm = String(m).padStart(2, "0");
    const monthKey = `${year}-${mm}`;
    return {
      period: "month",
      year,
      quarter: null,
      month: m,
      months: [monthKey],
      fromDate: `${monthKey}-01`,
      toDate: monthEndDateIso(monthKey),
      label: `T${m}/${year}`,
    };
  }

  if (period === "quarter") {
    const q = clampQuarter(quarter ?? 1);
    const startMonth = (q - 1) * 3 + 1;
    const months = [0, 1, 2].map(
      (offset) => `${year}-${String(startMonth + offset).padStart(2, "0")}`,
    );
    return {
      period: "quarter",
      year,
      quarter: q,
      month: null,
      months,
      fromDate: `${months[0]}-01`,
      toDate: monthEndDateIso(months[2]),
      label: `Q${q}/${year}`,
    };
  }

  const months = Array.from(
    { length: 12 },
    (_, idx) => `${year}-${String(idx + 1).padStart(2, "0")}`,
  );
  return {
    period: "year",
    year,
    quarter: null,
    month: null,
    months,
    fromDate: `${year}-01-01`,
    toDate: `${year}-12-31`,
    label: String(year),
  };
};

export const resolvePeriod = (params: RollupPeriodParams): ResolvedPeriod => {
  const current = buildPeriodWindow(params.period, params.year, params.quarter, params.month);
  let previous: PeriodWindow;
  if (current.period === "month") {
    const m = current.month ?? 1;
    previous =
      m === 1
        ? buildPeriodWindow("month", current.year - 1, undefined, 12)
        : buildPeriodWindow("month", current.year, undefined, m - 1);
  } else if (current.period === "quarter") {
    const q = current.quarter ?? 1;
    if (q === 1) {
      previous = buildPeriodWindow("quarter", current.year - 1, 4);
    } else {
      previous = buildPeriodWindow("quarter", current.year, q - 1);
    }
  } else {
    previous = buildPeriodWindow("year", current.year - 1);
  }

  return {
    ...current,
    previous,
    todayIso: params.todayIso ?? getTodayIsoVn(),
  };
};

/** Đọc tham số kỳ từ URL query (chấp nhận cả `period=month|quarter|year` và `periodType=2|3|4`). */
export const parsePeriodQuery = (
  searchParams: URLSearchParams,
  todayIso = getTodayIsoVn(),
): RollupPeriodParams => {
  const defaultYear = Number(todayIso.slice(0, 4));
  const defaultMonth = Number(todayIso.slice(5, 7));
  const defaultQuarter = Math.floor((defaultMonth - 1) / 3) + 1;

  const rawPeriod = (searchParams.get("period") ?? "").toLowerCase();
  const rawPeriodType = (
    searchParams.get("periodType") ??
    searchParams.get("PeriodType") ??
    ""
  ).toLowerCase();

  let period: "month" | "quarter" | "year" = "quarter";
  if (rawPeriod === "month" || rawPeriodType === "2" || rawPeriodType === "month") {
    period = "month";
  } else if (rawPeriod === "year" || rawPeriodType === "4" || rawPeriodType === "year") {
    period = "year";
  } else if (rawPeriod === "quarter" || rawPeriodType === "3" || rawPeriodType === "quarter") {
    period = "quarter";
  }

  const rawYear = Number(searchParams.get("year") ?? searchParams.get("Year"));
  const year =
    Number.isInteger(rawYear) && rawYear >= 2000 && rawYear <= 2100 ? rawYear : defaultYear;

  const rawQuarter = Number(searchParams.get("quarter") ?? searchParams.get("Quarter"));
  const quarter =
    Number.isInteger(rawQuarter) && rawQuarter >= 1 && rawQuarter <= 4
      ? rawQuarter
      : defaultQuarter;

  const rawMonth = Number(searchParams.get("month") ?? searchParams.get("Month"));
  const month =
    Number.isInteger(rawMonth) && rawMonth >= 1 && rawMonth <= 12 ? rawMonth : defaultMonth;

  return {
    period,
    year,
    quarter: period === "quarter" ? quarter : undefined,
    month: period === "month" ? month : undefined,
    todayIso,
  };
};

/* ── Primitive rollup helpers ── */

/** Gộp dòng chảy (flow): tổng các tháng đã nhập; không có tháng nào nhập ⇒ null (KHÁC 0). */
export const sumFlow = (values: readonly (number | null | undefined)[]): FlowRollupResult => {
  let sum = 0;
  let enteredCount = 0;

  for (const val of values) {
    if (val !== null && val !== undefined && Number.isFinite(val)) {
      sum += val;
      enteredCount += 1;
    }
  }

  if (enteredCount === 0) {
    return { total: null, enteredCount: 0, totalMonths: values.length, status: "none" };
  }

  const status: BlockDataStatus = enteredCount === values.length ? "actual" : "partial";
  return { total: sum, enteredCount, totalMonths: values.length, status };
};

/**
 * Gộp tồn (stock): lấy bản ghi của THÁNG CUỐI có dữ liệu ≤ cuối kỳ.
 * `actual` khi tháng cuối có dữ liệu chính là tháng cuối của kỳ và đủ các trường bắt buộc.
 */
export const pickStock = <T>(
  periodMonths: readonly string[],
  recordsByMonth: Record<string, T>,
  hasData: (rec: T) => boolean,
  isComplete?: (rec: T) => boolean,
): StockRollupResult<T> => {
  if (periodMonths.length === 0) {
    return { record: null, month: null, status: "none" };
  }

  const startMonth = periodMonths[0];
  const endMonth = periodMonths[periodMonths.length - 1];
  const candidateKeys = Object.keys(recordsByMonth)
    .filter((key) => key <= endMonth && hasData(recordsByMonth[key]))
    .sort();

  if (candidateKeys.length === 0) {
    return { record: null, month: null, status: "none" };
  }

  const latestMonth = candidateKeys[candidateKeys.length - 1];
  const latestRecord = recordsByMonth[latestMonth];

  const isInPeriod = latestMonth >= startMonth && latestMonth <= endMonth;
  const complete = isComplete ? isComplete(latestRecord) : true;
  const status: BlockDataStatus =
    isInPeriod && latestMonth === endMonth && complete ? "actual" : "partial";

  return { record: latestRecord, month: latestMonth, status };
};

/** Tỷ lệ tính lại từ tử/mẫu đã gộp (KHÔNG trung bình các tỷ lệ tháng). */
export const calcRatioPercent = (
  numerator: number | null,
  denominator: number | null,
): number | null => {
  if (numerator === null || denominator === null || denominator <= 0) return null;
  return round1((numerator / denominator) * 100);
};

/** % tăng trưởng so với kỳ trước; trả null khi kỳ trước trống hoặc bằng 0. */
export const calcDeltaPercent = (
  current: number | null,
  previous: number | null,
): number | null => {
  if (current === null || previous === null || previous === 0) return null;
  return round1(((current - previous) / Math.abs(previous)) * 100);
};

/** Chênh lệch điểm % / điểm eNPS; trả null khi thiếu 1 vế. */
export const calcDeltaPoints = (current: number | null, previous: number | null): number | null => {
  if (current === null || previous === null) return null;
  return round1(current - previous);
};

const combineStatuses = (statuses: readonly BlockDataStatus[]): BlockDataStatus => {
  if (statuses.length === 0 || statuses.every((s) => s === "none")) return "none";
  if (statuses.every((s) => s === "actual")) return "actual";
  return "partial";
};

const sumNullableNumbers = (values: readonly (number | null)[]): number | null => {
  let hasAny = false;
  let sum = 0;
  for (const v of values) {
    if (v !== null && Number.isFinite(v)) {
      sum += v;
      hasAny = true;
    }
  }
  return hasAny ? sum : null;
};

/* ── 1. Finance rollup ── */

interface SingleFinanceWindow {
  revenueProjectAdjVnd: number | null;
  revenueSaasVnd: number | null;
  revenueServiceVnd: number | null;
  revenueOtherVnd: number | null;
  enteredRevenueTotalVnd: number | null;
  cogsTotalVnd: number | null;
  taxAmountVnd: number | null;
  revenueTotalVnd: number | null;
  costTotalVnd: number | null;
  revenueStatus: BlockDataStatus;
  cogsStatus: BlockDataStatus;
  dataStatus: BlockDataStatus;
}

const rollupFinanceWindow = (
  state: DataEntryState,
  months: readonly string[],
): SingleFinanceWindow => {
  const revProjectList = months.map((m) => state.financeByMonth[m]?.revenue.project ?? null);
  const revSaasList = months.map((m) => state.financeByMonth[m]?.revenue.saas ?? null);
  const revServiceList = months.map((m) => state.financeByMonth[m]?.revenue.service ?? null);
  const revOtherList = months.map((m) => state.financeByMonth[m]?.revenue.other ?? null);

  const monthRevTotals = months.map((m) => {
    const rec = state.financeByMonth[m];
    if (!rec) return null;
    return sumNullableNumbers([
      rec.revenue.project,
      rec.revenue.saas,
      rec.revenue.service,
      rec.revenue.other,
    ]);
  });

  const monthCogsTotals = months.map((m) => {
    const rec = state.financeByMonth[m];
    if (!rec) return null;
    return sumNullableNumbers([
      rec.costOfGoods.project,
      rec.costOfGoods.saas,
      rec.costOfGoods.service,
      rec.costOfGoods.other,
    ]);
  });

  const taxList = months.map((m) => state.financeByMonth[m]?.taxAmount ?? null);

  const totalRev = sumFlow(monthRevTotals);
  const totalCogs = sumFlow(monthCogsTotals);

  return {
    revenueProjectAdjVnd: sumFlow(revProjectList).total,
    revenueSaasVnd: sumFlow(revSaasList).total,
    revenueServiceVnd: sumFlow(revServiceList).total,
    revenueOtherVnd: sumFlow(revOtherList).total,
    enteredRevenueTotalVnd: totalRev.total,
    cogsTotalVnd: totalCogs.total,
    taxAmountVnd: sumFlow(taxList).total,
    revenueTotalVnd: sumFlow(months.map((m) => state.financeByMonth[m]?.totals.revenue ?? null))
      .total,
    costTotalVnd: sumFlow(months.map((m) => state.financeByMonth[m]?.totals.cost ?? null)).total,
    revenueStatus: totalRev.status,
    cogsStatus: totalCogs.status,
    dataStatus: combineStatuses([totalRev.status, totalCogs.status]),
  };
};

export const rollupFinance = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
): { enteredFinance: EnteredFinanceRollup; profitability: ProfitabilitySnapshot } => {
  const cur = rollupFinanceWindow(state, resolved.months);
  const prev = rollupFinanceWindow(state, resolved.previous.months);

  const enteredFinance: EnteredFinanceRollup = {
    dataStatus: cur.dataStatus,
    revenueStatus: cur.revenueStatus,
    cogsStatus: cur.cogsStatus,
    revenueProjectAdjVnd: cur.revenueProjectAdjVnd,
    revenueSaasVnd: cur.revenueSaasVnd,
    revenueServiceVnd: cur.revenueServiceVnd,
    revenueOtherVnd: cur.revenueOtherVnd,
    enteredRevenueTotalVnd: cur.enteredRevenueTotalVnd,
    cogsTotalVnd: cur.cogsTotalVnd,
    taxAmountVnd: cur.taxAmountVnd,
    revenueTotalVnd: cur.revenueTotalVnd,
    costTotalVnd: cur.costTotalVnd,
    previous: {
      revenueProjectAdjVnd: prev.revenueProjectAdjVnd,
      revenueSaasVnd: prev.revenueSaasVnd,
      revenueServiceVnd: prev.revenueServiceVnd,
      revenueOtherVnd: prev.revenueOtherVnd,
      enteredRevenueTotalVnd: prev.enteredRevenueTotalVnd,
      cogsTotalVnd: prev.cogsTotalVnd,
      taxAmountVnd: prev.taxAmountVnd,
      revenueTotalVnd: prev.revenueTotalVnd,
      costTotalVnd: prev.costTotalVnd,
    },
  };

  if (
    cur.cogsTotalVnd === null ||
    cur.enteredRevenueTotalVnd === null ||
    cur.enteredRevenueTotalVnd <= 0
  ) {
    return {
      enteredFinance,
      profitability: {
        dataStatus: "none",
        grossMarginPercent: null,
        grossMarginDeltaPoints: null,
        grossProfitBillion: null,
        profitBeforeTaxBillion: null,
        profitBeforeTaxDeltaPercent: null,
        profitBeforeTaxMarginPercent: null,
        profitAfterTaxBillion: null,
        profitAfterTaxDeltaPercent: null,
        taxRatePercent: null,
        taxAmountBillion: null,
      },
    };
  }

  const grossProfit = cur.enteredRevenueTotalVnd - cur.cogsTotalVnd;
  const grossMarginPercent = calcRatioPercent(grossProfit, cur.enteredRevenueTotalVnd);
  const taxAmount =
    cur.taxAmountVnd !== null
      ? cur.taxAmountVnd
      : Math.max(0, grossProfit * (DEFAULT_TAX_RATE_PERCENT / 100));
  const taxRatePercent =
    cur.taxAmountVnd !== null && grossProfit > 0
      ? round1((cur.taxAmountVnd / grossProfit) * 100)
      : DEFAULT_TAX_RATE_PERCENT;
  const profitAfterTax = grossProfit - taxAmount;

  let prevGrossMargin: number | null = null;
  let prevGrossProfit: number | null = null;
  let prevAfterTax: number | null = null;
  if (
    prev.cogsTotalVnd !== null &&
    prev.enteredRevenueTotalVnd !== null &&
    prev.enteredRevenueTotalVnd > 0
  ) {
    prevGrossProfit = prev.enteredRevenueTotalVnd - prev.cogsTotalVnd;
    prevGrossMargin = calcRatioPercent(prevGrossProfit, prev.enteredRevenueTotalVnd);
    const prevTax =
      prev.taxAmountVnd !== null
        ? prev.taxAmountVnd
        : Math.max(0, prevGrossProfit * (DEFAULT_TAX_RATE_PERCENT / 100));
    prevAfterTax = prevGrossProfit - prevTax;
  }

  return {
    enteredFinance,
    profitability: {
      dataStatus: cur.cogsStatus,
      grossMarginPercent,
      grossMarginDeltaPoints: calcDeltaPoints(grossMarginPercent, prevGrossMargin),
      grossProfitBillion: grossProfit / BILLION,
      profitBeforeTaxBillion: grossProfit / BILLION,
      profitBeforeTaxDeltaPercent: calcDeltaPercent(grossProfit, prevGrossProfit),
      profitBeforeTaxMarginPercent: grossMarginPercent,
      profitAfterTaxBillion: profitAfterTax / BILLION,
      profitAfterTaxDeltaPercent: calcDeltaPercent(profitAfterTax, prevAfterTax),
      taxRatePercent,
      taxAmountBillion: taxAmount / BILLION,
    },
  };
};

/* ── 2. Accounting (BCTC + Cash Fund) rollup ── */

const hasBctcData = (rec: StoredAccountingMonth): boolean =>
  rec.balanceSheet.currentAssets !== null ||
  rec.balanceSheet.nonCurrentAssets !== null ||
  rec.balanceSheet.currentLiabilities !== null ||
  rec.balanceSheet.longTermLiabilities !== null ||
  rec.balanceSheet.equity !== null;

const isBctcComplete = (rec: StoredAccountingMonth): boolean =>
  rec.balanceSheet.currentAssets !== null &&
  rec.balanceSheet.nonCurrentAssets !== null &&
  rec.balanceSheet.currentLiabilities !== null &&
  rec.balanceSheet.longTermLiabilities !== null &&
  rec.balanceSheet.equity !== null;

const hasFundData = (rec: StoredAccountingMonth): boolean =>
  rec.cashFund.bankBalance !== null || rec.cashFund.cashOnHand !== null;

const isFundComplete = (rec: StoredAccountingMonth): boolean =>
  rec.cashFund.bankBalance !== null &&
  rec.cashFund.cashOnHand !== null &&
  rec.cashFund.operatingReserveMonths !== null;

const mapClosingStatus = (
  status: StoredAccountingMonth["balanceSheet"]["closingStatus"],
): AccountingBctcSnapshot["status"] => {
  if (status === "CLOSED") return "closed";
  if (status === "OPEN") return "open";
  return "reconciling";
};

export const rollupAccounting = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
): { bctc: AccountingBctcSnapshot; funds: AccountingFundsSnapshot } => {
  const curBctcPick = pickStock(
    resolved.months,
    state.accountingByMonth,
    hasBctcData,
    isBctcComplete,
  );
  const prevBctcPick = pickStock(
    resolved.previous.months,
    state.accountingByMonth,
    hasBctcData,
    isBctcComplete,
  );

  let bctc: AccountingBctcSnapshot;
  if (!curBctcPick.record) {
    bctc = {
      dataStatus: "none",
      status: null,
      periodLabel: resolved.label,
      updatedAt: null,
      totalAssetsBillion: null,
      currentAssetsBillion: null,
      totalLiabilitiesBillion: null,
      debtToAssetPercent: null,
      equityBillion: null,
      equityGrowthPercent: null,
      currentRatio: null,
    };
  } else {
    const bs = curBctcPick.record.balanceSheet;
    const totalAssets = sumNullableNumbers([bs.currentAssets, bs.nonCurrentAssets]);
    const totalLiabilities = sumNullableNumbers([bs.currentLiabilities, bs.longTermLiabilities]);
    const prevEquity = prevBctcPick.record?.balanceSheet.equity ?? null;
    const currentRatio =
      bs.currentAssets !== null && bs.currentLiabilities !== null && bs.currentLiabilities > 0
        ? round2(bs.currentAssets / bs.currentLiabilities)
        : null;

    bctc = {
      dataStatus: curBctcPick.status,
      status: mapClosingStatus(bs.closingStatus),
      periodLabel: resolved.label,
      updatedAt: formatDateDdMmYyyy(curBctcPick.record.asOfDate),
      totalAssetsBillion: totalAssets !== null ? totalAssets / BILLION : null,
      currentAssetsBillion: bs.currentAssets !== null ? bs.currentAssets / BILLION : null,
      totalLiabilitiesBillion: totalLiabilities !== null ? totalLiabilities / BILLION : null,
      debtToAssetPercent: calcRatioPercent(totalLiabilities, totalAssets),
      equityBillion: bs.equity !== null ? bs.equity / BILLION : null,
      equityGrowthPercent: calcDeltaPercent(bs.equity, prevEquity),
      currentRatio,
    };
  }

  const curFundPick = pickStock(
    resolved.months,
    state.accountingByMonth,
    hasFundData,
    isFundComplete,
  );
  const prevFundPick = pickStock(
    resolved.previous.months,
    state.accountingByMonth,
    hasFundData,
    isFundComplete,
  );

  let funds: AccountingFundsSnapshot;
  if (!curFundPick.record) {
    funds = {
      dataStatus: "none",
      totalBillion: null,
      growthPercent: null,
      bankBillion: null,
      bankPercent: null,
      cashBillion: null,
      cashPercent: null,
      runwayMonths: null,
    };
  } else {
    const cf = curFundPick.record.cashFund;
    const totalFund = sumNullableNumbers([cf.bankBalance, cf.cashOnHand]);
    const prevFund = prevFundPick.record
      ? sumNullableNumbers([
          prevFundPick.record.cashFund.bankBalance,
          prevFundPick.record.cashFund.cashOnHand,
        ])
      : null;

    const bankRatio = calcRatioPercent(cf.bankBalance, totalFund);
    const cashRatio = calcRatioPercent(cf.cashOnHand, totalFund);
    const bankPercent = bankRatio !== null ? Math.round(bankRatio) : null;
    let cashPercent: number | null = null;
    if (cf.cashOnHand !== null && totalFund !== null && totalFund > 0) {
      cashPercent =
        bankPercent !== null ? Math.max(0, 100 - bankPercent) : Math.round(cashRatio ?? 0);
    }

    funds = {
      dataStatus: curFundPick.status,
      totalBillion: totalFund !== null ? totalFund / BILLION : null,
      growthPercent: calcDeltaPercent(totalFund, prevFund),
      bankBillion: cf.bankBalance !== null ? cf.bankBalance / BILLION : null,
      bankPercent,
      cashBillion: cf.cashOnHand !== null ? cf.cashOnHand / BILLION : null,
      cashPercent,
      runwayMonths: cf.operatingReserveMonths,
    };
  }

  return { bctc, funds };
};

/* ── 3. Planned Expenses rollup ── */

export const rollupPlannedExpenses = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
): AccountingPlannedExpenseSnapshot => {
  const inPeriod = state.plannedExpenses.filter(
    (item) =>
      item.approvalStatus !== "REJECTED" &&
      item.amount !== null &&
      item.dueDate >= resolved.fromDate &&
      item.dueDate <= resolved.toDate,
  );

  if (inPeriod.length === 0) {
    return {
      dataStatus: "none",
      totalBillion: null,
      approvedPercent: null,
      items: [],
    };
  }

  const totalVnd = inPeriod.reduce((sum, item) => sum + (item.amount ?? 0), 0);
  const approvedVnd = inPeriod
    .filter((item) => item.approvalStatus === "APPROVED")
    .reduce((sum, item) => sum + (item.amount ?? 0), 0);
  const approvedPercent = totalVnd > 0 ? Math.round((approvedVnd / totalVnd) * 100) : 0;

  const refDate =
    resolved.todayIso >= resolved.fromDate && resolved.todayIso <= resolved.toDate
      ? resolved.todayIso
      : resolved.fromDate;

  const upcoming = inPeriod
    .filter((item) => item.dueDate >= refDate)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  const earlier = inPeriod
    .filter((item) => item.dueDate < refDate)
    .sort((a, b) => b.dueDate.localeCompare(a.dueDate));

  const topItems: PlannedExpenseItem[] = [...upcoming, ...earlier].slice(0, 3).map((item) => ({
    id: `pe-${item.id}`,
    title: item.title,
    amountBillion: (item.amount ?? 0) / BILLION,
    dueDate: formatDateDdMm(item.dueDate),
    status: item.approvalStatus === "APPROVED" ? "approved" : "pending",
  }));

  return {
    dataStatus: "actual",
    totalBillion: totalVnd / BILLION,
    approvedPercent,
    items: topItems,
  };
};

/* ── 4. Payment Milestones / Receivables rollup ── */

export const rollupReceivables = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
): { receivables: ReceivablesSnapshot; cashflowEntry: EnteredCashflowSummary } => {
  const refDate =
    resolved.todayIso >= resolved.fromDate && resolved.todayIso <= resolved.toDate
      ? resolved.todayIso
      : resolved.toDate;
  const horizon90 = addDaysIso(refDate, 90);

  const paidInPeriod = state.paymentMilestones.filter((m) => {
    if (m.status !== "PAID") return false;
    const effectiveDate = m.paidDate ?? m.dueDate;
    return effectiveDate >= resolved.fromDate && effectiveDate <= resolved.toDate;
  });

  const upcomingItems = state.paymentMilestones.filter(
    (m) => m.status !== "PAID" && m.dueDate >= refDate && m.dueDate <= horizon90,
  );

  const overdueItems = state.paymentMilestones.filter((m) => {
    if (m.status === "PAID") return false;
    if (m.dueDate < refDate) return true;
    const createdDate = m.createdAt ? m.createdAt.slice(0, 10) : "";
    return m.dueDate > horizon90 && createdDate !== "" && createdDate <= resolved.toDate;
  });

  const paidAmountVnd = paidInPeriod.reduce((sum, m) => sum + (m.paidAmount ?? m.amount ?? 0), 0);
  const cashflowEntry: EnteredCashflowSummary = {
    dataStatus: paidInPeriod.length > 0 ? "actual" : "none",
    collectedInPeriodVnd: paidInPeriod.length > 0 ? paidAmountVnd : null,
  };

  const hasAnyMilestone =
    paidInPeriod.length > 0 || upcomingItems.length > 0 || overdueItems.length > 0;

  if (!hasAnyMilestone) {
    return {
      cashflowEntry,
      receivables: {
        dataStatus: "none",
        collectedBillion: null,
        upcomingBillion: null,
        overdueBillion: null,
        totalContractBillion: null,
      },
    };
  }

  const upcomingVnd = upcomingItems.reduce((sum, m) => sum + (m.amount ?? 0), 0);
  const overdueVnd = overdueItems.reduce((sum, m) => sum + (m.amount ?? 0), 0);
  const totalContractVnd = paidAmountVnd + upcomingVnd + overdueVnd;

  return {
    cashflowEntry,
    receivables: {
      dataStatus: "actual",
      collectedBillion: paidAmountVnd / BILLION,
      upcomingBillion: upcomingVnd / BILLION,
      overdueBillion: overdueVnd / BILLION,
      totalContractBillion: totalContractVnd / BILLION,
    },
  };
};

/* ── 5. HR rollup ── */

export const rollupHr = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
  hiresActual: number,
): { highlights: HrHighlights; personnelCost: HrPersonnelCostSummary } => {
  const curMonths = resolved.months;
  const prevMonths = resolved.previous.months;

  const hiresPlanCur = sumFlow(
    curMonths.map((m) => state.hrByMonth[m]?.hiringPlan.plannedHires ?? null),
  );
  const trainingCur = sumFlow(
    curMonths.map((m) => state.hrByMonth[m]?.metrics.trainingHours ?? null),
  );
  const trainingPrev = sumFlow(
    prevMonths.map((m) => state.hrByMonth[m]?.metrics.trainingHours ?? null),
  );

  const mandatoryCur = pickStock(
    curMonths,
    state.hrByMonth,
    (rec) => rec.metrics.mandatoryTrainingPercent !== null,
  );
  const enpsCur = pickStock(curMonths, state.hrByMonth, (rec) => rec.metrics.enps !== null);
  const enpsPrev = pickStock(prevMonths, state.hrByMonth, (rec) => rec.metrics.enps !== null);
  const headcountCur = pickStock(
    curMonths,
    state.hrByMonth,
    (rec) => rec.metrics.headcount !== null,
  );

  const mandatoryValue = mandatoryCur.record?.metrics.mandatoryTrainingPercent ?? null;
  const enpsValue = enpsCur.record?.metrics.enps ?? null;
  const prevEnpsValue = enpsPrev.record?.metrics.enps ?? null;

  const highlightsStatus = combineStatuses([
    hiresPlanCur.status,
    trainingCur.status,
    mandatoryCur.status,
    enpsCur.status,
  ]);

  const highlights: HrHighlights = {
    dataStatus: highlightsStatus,
    hiresActual,
    hiresPlan: hiresPlanCur.total,
    trainingHours: trainingCur.total,
    trainingDeltaPercent: calcDeltaPercent(trainingCur.total, trainingPrev.total),
    mandatoryTrainingPercent: mandatoryValue,
    enps: enpsValue,
    enpsDeltaPoints: calcDeltaPoints(enpsValue, prevEnpsValue),
  };

  // Personnel cost rollup (4 categories)
  const salaryFlow = sumFlow(
    curMonths.map((m) => state.hrByMonth[m]?.personnelCost.baseSalary ?? null),
  );
  const bonusFlow = sumFlow(
    curMonths.map((m) => state.hrByMonth[m]?.personnelCost.bonusAllowance ?? null),
  );
  const benefitsFlow = sumFlow(
    curMonths.map((m) => state.hrByMonth[m]?.personnelCost.insuranceWelfare ?? null),
  );
  const trainingRecruitFlow = sumFlow(
    curMonths.map((m) => state.hrByMonth[m]?.personnelCost.trainingRecruiting ?? null),
  );

  const monthEnteredFlags = curMonths.map((m) => {
    const pc = state.hrByMonth[m]?.personnelCost;
    if (!pc) return { any: false, complete: false };
    const vals = [pc.baseSalary, pc.bonusAllowance, pc.insuranceWelfare, pc.trainingRecruiting];
    return {
      any: vals.some((v) => v !== null),
      complete: vals.every((v) => v !== null),
    };
  });

  const enteredMonths = monthEnteredFlags.filter((f) => f.any).length;
  const completeMonths = monthEnteredFlags.filter((f) => f.complete).length;

  let personnelCost: HrPersonnelCostSummary;
  if (enteredMonths === 0) {
    personnelCost = {
      dataStatus: "none",
      totalVnd: null,
      enteredMonths: 0,
      headcount: headcountCur.record?.metrics.headcount ?? null,
      breakdown: null,
    };
  } else {
    const salaryAmt = salaryFlow.total ?? 0;
    const bonusAmt = bonusFlow.total ?? 0;
    const benefitsAmt = benefitsFlow.total ?? 0;
    const trainingAmt = trainingRecruitFlow.total ?? 0;
    const totalVnd = salaryAmt + bonusAmt + benefitsAmt + trainingAmt;

    const rawItems: { key: HrPersonnelCostBreakdownItem["key"]; amountVnd: number }[] = [
      { key: "salary", amountVnd: salaryAmt },
      { key: "bonus", amountVnd: bonusAmt },
      { key: "benefits", amountVnd: benefitsAmt },
      { key: "trainingRecruit", amountVnd: trainingAmt },
    ];

    const breakdown: HrPersonnelCostBreakdownItem[] = rawItems.map((item) => ({
      key: item.key,
      amountVnd: item.amountVnd,
      percent: totalVnd > 0 ? round1((item.amountVnd / totalVnd) * 100) : 0,
    }));

    const costStatus: BlockDataStatus = completeMonths === curMonths.length ? "actual" : "partial";
    personnelCost = {
      dataStatus: costStatus,
      totalVnd,
      enteredMonths,
      headcount: headcountCur.record?.metrics.headcount ?? null,
      breakdown,
    };
  }

  return { highlights, personnelCost };
};

/* ── 6. SaaS rollup (Subscriptions + SaaS Costs) ── */

const isSubActiveAtDate = (sub: SaasSubscriptionRecord, isoDate: string): boolean => {
  if (sub.startDate > isoDate) return false;
  if (sub.endDate !== null) return sub.endDate > isoDate;
  return sub.status === "ACTIVE";
};

const isSubActiveInMonth = (sub: SaasSubscriptionRecord, monthKey: string): boolean => {
  const monthStart = `${monthKey}-01`;
  const monthEnd = monthEndDateIso(monthKey);
  if (sub.startDate > monthEnd) return false;
  if (sub.endDate !== null) return sub.endDate >= monthStart;
  return sub.status === "ACTIVE";
};

const TIER_MAP: Record<SaasPlanTier, "enterprise" | "pro" | "starter"> = {
  ENTERPRISE: "enterprise",
  PRO: "pro",
  STARTER: "starter",
};

export interface SaasRollupResult {
  summary: EnteredSaasSummary;
  pillar: SaasPillarMock;
  monthlyMrrVnd: number[];
  prevMrrSumVnd: number | null;
}

export const rollupSaas = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
  seedPillar: SaasPillarMock,
): SaasRollupResult => {
  const relevantSubs = state.subscriptions.filter((sub) => {
    if (sub.startDate > resolved.toDate) return false;
    if (sub.endDate !== null) return sub.endDate >= resolved.fromDate;
    return sub.status === "ACTIVE";
  });

  const activeAtEnd = state.subscriptions.filter((sub) => isSubActiveAtDate(sub, resolved.toDate));
  const activeAtPrevEnd = state.subscriptions.filter((sub) =>
    isSubActiveAtDate(sub, resolved.previous.toDate),
  );

  const hasSubData = relevantSubs.length > 0;
  const subStatus: BlockDataStatus = hasSubData ? "actual" : "none";

  const endMrrVnd = hasSubData ? activeAtEnd.reduce((sum, sub) => sum + (sub.mrr ?? 0), 0) : null;
  const endArrVnd = endMrrVnd !== null ? endMrrVnd * 12 : null;

  const prevEndMrrVnd =
    activeAtPrevEnd.length > 0
      ? activeAtPrevEnd.reduce((sum, sub) => sum + (sub.mrr ?? 0), 0)
      : null;
  const prevEndArrVnd = prevEndMrrVnd !== null ? prevEndMrrVnd * 12 : null;

  // Top products grouped by productName
  const productMap = new Map<string, SaasTopProductEntry>();
  for (const sub of activeAtEnd) {
    const key = sub.productName.trim() || `product-${sub.id}`;
    const existing = productMap.get(key);
    const subArr = (sub.mrr ?? 0) * 12;
    if (existing) {
      existing.arrVnd += subArr;
      existing.customerCount += 1;
    } else {
      productMap.set(key, {
        id: sub.productId ? String(sub.productId) : key,
        name: key,
        arrVnd: subArr,
        customerCount: 1,
      });
    }
  }
  const topProducts = Array.from(productMap.values())
    .sort((a, b) => b.arrVnd - a.arrVnd)
    .slice(0, 3);

  // Customer groups
  const newCount = hasSubData
    ? state.subscriptions.filter(
        (sub) => sub.startDate >= resolved.fromDate && sub.startDate <= resolved.toDate,
      ).length
    : null;
  const renewedCount = hasSubData
    ? state.subscriptions.filter(
        (sub) =>
          sub.renewedAt !== null &&
          sub.renewedAt >= resolved.fromDate &&
          sub.renewedAt <= resolved.toDate,
      ).length
    : null;
  const churnedCount = hasSubData
    ? state.subscriptions.filter(
        (sub) =>
          sub.endDate !== null &&
          sub.endDate >= resolved.fromDate &&
          sub.endDate <= resolved.toDate,
      ).length
    : null;

  // NRR from start-of-period active cohort
  let netRetentionPercent: number | null = null;
  if (hasSubData && prevEndMrrVnd !== null && prevEndMrrVnd > 0) {
    const churnedStartMrr = activeAtPrevEnd
      .filter(
        (sub) =>
          sub.endDate !== null &&
          sub.endDate >= resolved.fromDate &&
          sub.endDate <= resolved.toDate,
      )
      .reduce((sum, sub) => sum + (sub.mrr ?? 0), 0);
    netRetentionPercent = round1(((prevEndMrrVnd - churnedStartMrr) / prevEndMrrVnd) * 100);
  }

  // Pricing tiers (Enterprise / Pro / Starter)
  const tierStats: Record<"enterprise" | "pro" | "starter", { count: number; mrr: number }> = {
    enterprise: { count: 0, mrr: 0 },
    pro: { count: 0, mrr: 0 },
    starter: { count: 0, mrr: 0 },
  };
  for (const sub of activeAtEnd) {
    if (!sub.planTier) continue;
    const code = TIER_MAP[sub.planTier];
    tierStats[code].count += 1;
    tierStats[code].mrr += sub.mrr ?? 0;
  }

  const pricingTiers: SaasPricingTierSummary[] = (["enterprise", "pro", "starter"] as const).map(
    (code) => {
      if (!hasSubData) {
        return { code, customerCount: null, revenueSharePercent: null };
      }
      const share =
        endMrrVnd !== null && endMrrVnd > 0
          ? Math.round((tierStats[code].mrr / endMrrVnd) * 100)
          : 0;
      return {
        code,
        customerCount: tierStats[code].count,
        revenueSharePercent: share,
      };
    },
  );

  // Monthly MRR sum for period & previous period
  const monthlyMrrVnd = resolved.months.map((m) =>
    state.subscriptions
      .filter((sub) => isSubActiveInMonth(sub, m))
      .reduce((sum, sub) => sum + (sub.mrr ?? 0), 0),
  );
  const saasRevenueVnd = hasSubData ? monthlyMrrVnd.reduce((sum, v) => sum + v, 0) : null;

  const prevMonthlyMrr = resolved.previous.months.map((m) =>
    state.subscriptions
      .filter((sub) => isSubActiveInMonth(sub, m))
      .reduce((sum, sub) => sum + (sub.mrr ?? 0), 0),
  );
  const prevHasSubs = state.subscriptions.some((sub) => {
    if (sub.startDate > resolved.previous.toDate) return false;
    if (sub.endDate !== null) return sub.endDate >= resolved.previous.fromDate;
    return sub.status === "ACTIVE";
  });
  const prevMrrSumVnd = prevHasSubs ? prevMonthlyMrr.reduce((sum, v) => sum + v, 0) : null;

  // SaaS costs rollup from saasCostsByMonth
  const monthCostTotals = resolved.months.map((m) => {
    const rec = state.saasCostsByMonth[m];
    if (!rec) return null;
    return sumNullableNumbers([rec.infrastructure, rec.support, rec.rnd, rec.other]);
  });
  const monthCostCompleteCount = resolved.months.filter((m) => {
    const rec = state.saasCostsByMonth[m];
    if (!rec) return false;
    return (
      rec.infrastructure !== null && rec.support !== null && rec.rnd !== null && rec.other !== null
    );
  }).length;

  const costFlow = sumFlow(monthCostTotals);
  let costStatus: BlockDataStatus = "none";
  if (costFlow.enteredCount > 0) {
    costStatus = monthCostCompleteCount === resolved.months.length ? "actual" : "partial";
  }

  const profitVnd =
    saasRevenueVnd !== null && costFlow.total !== null ? saasRevenueVnd - costFlow.total : null;
  const grossMarginPercent = calcRatioPercent(profitVnd, saasRevenueVnd);
  const pnlStatus = combineStatuses([subStatus, costStatus]);

  const summary: EnteredSaasSummary = {
    dataStatus: subStatus,
    activeCustomers: hasSubData ? activeAtEnd.length : null,
    mrrVnd: endMrrVnd,
    arrVnd: endArrVnd,
  };

  const pillar: SaasPillarMock = {
    ...seedPillar,
    dataStatus: combineStatuses([subStatus, costStatus]),
    portfolio: {
      dataStatus: subStatus,
      activeCustomers: hasSubData ? activeAtEnd.length : null,
      revenueGeneratingCount: hasSubData ? productMap.size : null,
      mrrVnd: endMrrVnd,
      arrVnd: endArrVnd,
      growthPercent: calcDeltaPercent(endArrVnd, prevEndArrVnd),
      topProducts,
    },
    pnl: {
      dataStatus: pnlStatus,
      revenueVnd: saasRevenueVnd,
      costVnd: costFlow.total,
      profitVnd,
      grossMarginPercent,
    },
    customerGroups: {
      dataStatus: subStatus,
      current: hasSubData ? activeAtEnd.length : null,
      newCount,
      renewed: renewedCount,
      churned: churnedCount,
      netRetentionPercent,
    },
    pricingTiers,
    pricingStatus: subStatus,
  };

  return { summary, pillar, monthlyMrrVnd, prevMrrSumVnd };
};

/* ── 3 BFF Overview Builders ── */

export const buildExecutiveFromEntry = (
  state: DataEntryState,
  params: RollupPeriodParams,
  seed: ExecutiveExtraData,
): ExecutiveExtraData => {
  const resolved = resolvePeriod(params);
  const { enteredFinance, profitability } = rollupFinance(state, resolved);
  const { bctc, funds } = rollupAccounting(state, resolved);
  const plannedExpenses = rollupPlannedExpenses(state, resolved);
  const { receivables, cashflowEntry } = rollupReceivables(state, resolved);

  // Build SaaS summary (reuse same subscription rollup with minimal seed placeholder)
  const dummySaasSeed: SaasPillarMock = {
    dataStatus: "none",
    portfolio: {
      dataStatus: "none",
      activeCustomers: null,
      revenueGeneratingCount: null,
      mrrVnd: null,
      arrVnd: null,
      growthPercent: null,
      topProducts: [],
    },
    pnl: {
      dataStatus: "none",
      revenueVnd: null,
      costVnd: null,
      profitVnd: null,
      grossMarginPercent: null,
    },
    fallbackRevenueBillion: 0,
    grossMarginPercent: 0,
    customerGroups: {
      dataStatus: "none",
      current: null,
      newCount: null,
      renewed: null,
      churned: null,
      netRetentionPercent: null,
    },
    pricingTiers: [],
    pricingStatus: "none",
  };
  const saasRollup = rollupSaas(state, resolved, dummySaasSeed);

  // Revenue structure from entered finance (FE adds BE real project revenue on top)
  const projectVal = enteredFinance.revenueProjectAdjVnd;
  const saasVal = enteredFinance.revenueSaasVnd;
  const serviceVal = sumNullableNumbers([
    enteredFinance.revenueServiceVnd,
    enteredFinance.revenueOtherVnd,
  ]);
  const totalEnteredRev = sumNullableNumbers([projectVal, saasVal, serviceVal]);

  const toPct = (v: number | null): number | null => {
    if (v === null || totalEnteredRev === null || totalEnteredRev <= 0) return null;
    return Math.round((v / totalEnteredRev) * 100);
  };

  const revenueStructure: RevenueStructureItem[] = [
    {
      key: "project",
      label: "Dự án triển khai",
      valueBillion: projectVal !== null ? projectVal / BILLION : null,
      percent: toPct(projectVal),
    },
    {
      key: "saas",
      label: "SaaS & MebiOS",
      valueBillion: saasVal !== null ? saasVal / BILLION : null,
      percent: toPct(saasVal),
    },
    {
      key: "service",
      label: "Dịch vụ khác",
      valueBillion: serviceVal !== null ? serviceVal / BILLION : null,
      percent: toPct(serviceVal),
    },
  ];

  return {
    ...seed,
    netCashflowBillion: null,
    netCashflowStatus: "none",
    cashflowEntry,
    enteredFinance,
    saasSummary: saasRollup.summary,
    profitability,
    revenueStructure,
    revenueStructureStatus: enteredFinance.revenueStatus,
    receivables,
    accounting: {
      bctc,
      plannedExpenses,
      funds,
    },
  };
};

type HrBase = Omit<HrDashboardData, "highlights" | "personnelCost">;

const HR_LEVEL_KEYS = [
  ["levelExecutive", "executive"],
  ["levelManager", "manager"],
  ["levelStaff", "staff"],
] as const satisfies readonly (readonly [
  HrWorkforceKey,
  HrDashboardData["levels"][number]["code"],
])[];

/**
 * Quân số, tuyển/nghỉ, thâm niên, phòng ban nhập tay (mục HR_METRICS) thay cho số đồng bộ HRM khi kỳ
 * đang xem có nhập; chưa nhập gì thì giữ nguyên số của HRM.
 */
const overlayHrWorkforce = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
  base: HrBase,
): HrBase => {
  const cur = resolved.months;
  const prev = resolved.previous.months;
  const metricsOf = (month: string) => state.hrByMonth[month]?.metrics;
  const flow = (months: readonly string[], key: "hires" | "leavers") =>
    sumFlow(months.map((m) => metricsOf(m)?.workforce[key] ?? null)).total;
  const stockHeadcount = (months: readonly string[]) =>
    pickStock(months, state.hrByMonth, (rec) => rec.metrics.headcount !== null).record?.metrics
      .headcount ?? null;

  const hiresCur = flow(cur, "hires");
  const leaversCur = flow(cur, "leavers");
  const headcountCur = stockHeadcount(cur);
  if (hiresCur === null && leaversCur === null && headcountCur === null) return base;

  const hiresPrev = flow(prev, "hires");
  const leaversPrev = flow(prev, "leavers");
  const headcountPrev = stockHeadcount(prev);
  const attrition = (leavers: number | null, headcount: number | null): number | null =>
    leavers !== null && headcount !== null && headcount > 0
      ? round1((leavers / headcount) * 100)
      : null;
  const attritionCur = attrition(leaversCur, headcountCur);

  const lastWithWorkforce = (months: readonly string[], keys: readonly HrWorkforceKey[]) =>
    pickStock(months, state.hrByMonth, (rec) => keys.some((k) => rec.metrics.workforce[k] !== null))
      .record?.metrics.workforce ?? null;

  const tenureKeys = [
    "tenureUnder3Months",
    "tenure3To6Months",
    "tenure6To12Months",
    "tenureOver1Year",
  ] as const;
  const tenureCodes: Record<
    (typeof tenureKeys)[number],
    HrDashboardData["tenures"][number]["code"]
  > = {
    tenureUnder3Months: "under3m",
    tenure3To6Months: "from3to6m",
    tenure6To12Months: "from6to12m",
    tenureOver1Year: "over1y",
  };
  const tenureNow = lastWithWorkforce(cur, tenureKeys);

  return {
    ...base,
    hasData: true,
    kpis: [
      {
        key: "headcount",
        value: headcountCur ?? 0,
        delta: calcDeltaPercent(headcountCur, headcountPrev),
        deltaUnit: "percent",
      },
      {
        key: "hires",
        value: hiresCur ?? 0,
        delta: calcDeltaPercent(hiresCur, hiresPrev),
        deltaUnit: "percent",
      },
      {
        key: "leavers",
        value: leaversCur ?? 0,
        delta: calcDeltaPercent(leaversCur, leaversPrev),
        deltaUnit: "percent",
      },
      {
        key: "attritionRate",
        value: attritionCur ?? 0,
        delta: calcDeltaPoints(attritionCur, attrition(leaversPrev, headcountPrev)),
        deltaUnit: "points",
      },
    ],
    hiresLeavers: {
      hiresPrevious: hiresPrev ?? 0,
      hiresCurrent: hiresCur ?? 0,
      hiresDeltaPercent: calcDeltaPercent(hiresCur, hiresPrev),
      leaversPrevious: leaversPrev ?? 0,
      leaversCurrent: leaversCur ?? 0,
      leaversDeltaPercent: calcDeltaPercent(leaversCur, leaversPrev),
    },
    monthly: cur.map((m) => {
      const headcount = stockHeadcount([m]) ?? 0;
      const leavers = metricsOf(m)?.workforce.leavers ?? 0;
      return {
        label: `T${Number(m.slice(5, 7))}`,
        headcount,
        hires: metricsOf(m)?.workforce.hires ?? 0,
        leavers,
        attritionPercent: attrition(leavers, headcount) ?? 0,
      };
    }),
    tenures: tenureNow
      ? tenureKeys.map((key) => ({ code: tenureCodes[key], headcount: tenureNow[key] ?? 0 }))
      : [],
  };
};

export const buildHrFromEntry = (
  state: DataEntryState,
  params: RollupPeriodParams,
  seed: HrBase,
): HrDashboardData => {
  const resolved = resolvePeriod(params);
  const base = overlayHrWorkforce(state, resolved, seed);
  const { highlights, personnelCost } = rollupHr(state, resolved, base.hiresLeavers.hiresCurrent);

  // Cấp bậc là số tồn (Stock): lấy tháng mới nhất trong kỳ có nhập, không cộng dồn các tháng.
  const levelNow = pickStock(resolved.months, state.hrByMonth, (rec) =>
    HR_LEVEL_KEYS.some(([key]) => rec.metrics.workforce[key] !== null),
  ).record?.metrics.workforce;

  return {
    ...base,
    levels: levelNow
      ? HR_LEVEL_KEYS.map(([key, code]) => ({ code, headcount: levelNow[key] ?? 0 }))
      : [],
    highlights,
    personnelCost,
  };
};

export const buildGeneralFromEntry = (
  state: DataEntryState,
  params: RollupPeriodParams,
  seed: GeneralMockData,
): GeneralMockData => {
  const resolved = resolvePeriod(params);
  const { enteredFinance } = rollupFinance(state, resolved);
  const saasRollup = rollupSaas(state, resolved, seed.saasPillar);

  const monthLabels = resolved.months.map((m) => `T${Number(m.slice(5, 7))}`);
  const projectSeries = resolved.months.map(
    (m) => (state.financeByMonth[m]?.revenue.project ?? 0) / BILLION,
  );
  const saasSeries = resolved.months.map((m, idx) => {
    const subMrr = saasRollup.monthlyMrrVnd[idx] ?? 0;
    const finSaas = state.financeByMonth[m]?.revenue.saas ?? 0;
    return (subMrr > 0 ? subMrr : finSaas) / BILLION;
  });
  const otherSeries = resolved.months.map((m) => {
    const rec = state.financeByMonth[m];
    if (!rec) return 0;
    return ((rec.revenue.service ?? 0) + (rec.revenue.other ?? 0)) / BILLION;
  });

  let running = 0;
  const cumulativeSeries = monthLabels.map((_, idx) => {
    running += projectSeries[idx] + saasSeries[idx] + otherSeries[idx];
    return round2(running);
  });

  const monthlyStatus = combineStatuses([
    enteredFinance.revenueStatus,
    saasRollup.summary.dataStatus,
  ]);

  const effectiveSaasVnd = saasRollup.pillar.pnl.revenueVnd ?? enteredFinance.revenueSaasVnd;
  const effectiveOtherVnd = sumNullableNumbers([
    enteredFinance.revenueServiceVnd,
    enteredFinance.revenueOtherVnd,
  ]);

  const totalEnteredForMix = sumNullableNumbers([
    enteredFinance.revenueProjectAdjVnd,
    effectiveSaasVnd,
    effectiveOtherVnd,
  ]);
  const recurringPercent = calcRatioPercent(effectiveSaasVnd, totalEnteredForMix);

  const prevEffectiveSaas = saasRollup.prevMrrSumVnd ?? enteredFinance.previous.revenueSaasVnd;
  const prevTotal = sumNullableNumbers([
    enteredFinance.previous.revenueProjectAdjVnd,
    prevEffectiveSaas,
    enteredFinance.previous.revenueServiceVnd,
    enteredFinance.previous.revenueOtherVnd,
  ]);
  const prevRecurringPercent = calcRatioPercent(prevEffectiveSaas, prevTotal);

  return {
    ...seed,
    enteredFinance: {
      dataStatus: enteredFinance.revenueStatus,
      projectAdjVnd: enteredFinance.revenueProjectAdjVnd,
      saasVnd: enteredFinance.revenueSaasVnd,
      serviceVnd: enteredFinance.revenueServiceVnd,
      otherVnd: enteredFinance.revenueOtherVnd,
      prevEnteredTotalVnd: enteredFinance.previous.enteredRevenueTotalVnd,
      prevSaasMrrSumVnd: saasRollup.prevMrrSumVnd,
    },
    recurringRevenue: {
      percent: recurringPercent,
      deltaPoints: calcDeltaPoints(recurringPercent, prevRecurringPercent),
      dataStatus: combineStatuses([saasRollup.summary.dataStatus, enteredFinance.revenueStatus]),
    },
    monthly: {
      dataStatus: monthlyStatus,
      labels: monthLabels,
      projectBillion: projectSeries,
      saasBillion: saasSeries,
      otherBillion: otherSeries,
      cumulativeBillion: cumulativeSeries,
    },
    revenueMix: [
      {
        code: "project",
        amountBillion:
          enteredFinance.revenueProjectAdjVnd !== null
            ? enteredFinance.revenueProjectAdjVnd / BILLION
            : null,
      },
      {
        code: "saas",
        amountBillion: effectiveSaasVnd !== null ? effectiveSaasVnd / BILLION : null,
      },
      {
        code: "other",
        amountBillion: effectiveOtherVnd !== null ? effectiveOtherVnd / BILLION : null,
      },
    ],
    revenueMixStatus: monthlyStatus,
    saasPillar: saasRollup.pillar,
  };
};
