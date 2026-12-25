import type {
  AccountingBctcSnapshot,
  AccountingFundsSnapshot,
  BlockDataStatus,
  EnteredFinanceRollup,
  EnteredSaasSummary,
  ExecutiveExtraData,
  GeneralMockData,
  HrDashboardData,
  HrPersonnelCostBreakdownItem,
  HrPersonnelCostSummary,
  ProfitabilitySnapshot,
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
  /** Ngày tham chiếu `YYYY-MM-DD` cho tính dự chi sắp tới (mặc định ngày hiện tại giờ VN). */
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

const formatDateDdMmYyyy = (isoDate: string): string => {
  const [y, m, d] = isoDate.split("-");
  if (!y || !m || !d) return isoDate;
  return `${d}/${m}/${y}`;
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
  opportunityTotalVnd: number | null;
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
    costTotalVnd: sumFlow(months.map((m) => state.financeByMonth[m]?.costTotal ?? null)).total,
    opportunityTotalVnd: sumFlow(
      months.map((m) => state.financeByMonth[m]?.totals.opportunity ?? null),
    ).total,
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
    opportunityTotalVnd: cur.opportunityTotalVnd,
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
      opportunityTotalVnd: prev.opportunityTotalVnd,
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
  rec.cashFund.bankBalance !== null && rec.cashFund.cashOnHand !== null;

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
    };
  }

  return { bctc, funds };
};

/* ── 5. HR rollup ── */

/** Tổng quân số (BE đã tính) của tháng mới nhất trong kỳ có nhập. */
const stockHeadcount = (state: DataEntryState, months: readonly string[]): number | null =>
  pickStock(months, state.hrByMonth, (rec) => rec.metrics.headcount !== null).record?.metrics
    .headcount ?? null;

export const rollupHr = (
  state: DataEntryState,
  resolved: ResolvedPeriod,
): HrPersonnelCostSummary => {
  const curMonths = resolved.months;
  const headcountCur = stockHeadcount(state, curMonths);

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
      averageSalaryVnd: null,
      enteredMonths: 0,
      headcount: headcountCur,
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

    const averageSalaryVnd =
      salaryFlow.total !== null ? Math.round(salaryFlow.total / curMonths.length) : null;

    const costStatus: BlockDataStatus = completeMonths === curMonths.length ? "actual" : "partial";
    personnelCost = {
      dataStatus: costStatus,
      totalVnd,
      averageSalaryVnd,
      enteredMonths,
      headcount: headcountCur,
      breakdown,
    };
  }

  return personnelCost;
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
      label: "MebiOS",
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
    enteredFinance,
    saasSummary: saasRollup.summary,
    profitability,
    revenueStructure,
    revenueStructureStatus: enteredFinance.revenueStatus,
    accounting: {
      bctc,
      funds,
    },
  };
};

type HrBase = Omit<HrDashboardData, "personnelCost" | "departmentHeadcounts">;

const HR_LEVEL_KEYS = [
  ["levelExecutive", "executive"],
  ["levelManager", "manager"],
  ["levelStaff", "staff"],
  ["levelContractor", "contractor"],
  ["levelIntern", "intern"],
] as const satisfies readonly (readonly [
  HrWorkforceKey,
  HrDashboardData["levels"][number]["code"],
])[];

const HR_TENURE_KEYS = [
  ["tenureUnder3Months", "under3m"],
  ["tenure3To6Months", "from3to6m"],
  ["tenure6To12Months", "from6to12m"],
  ["tenureOver1Year", "over1y"],
] as const satisfies readonly (readonly [
  HrWorkforceKey,
  HrDashboardData["tenures"][number]["code"],
])[];

export const buildHrFromEntry = (
  state: DataEntryState,
  params: RollupPeriodParams,
  seed: HrBase,
): HrDashboardData => {
  const resolved = resolvePeriod(params);
  const personnelCost = rollupHr(state, resolved);

  // Cấp bậc là số tồn (Stock): lấy tháng mới nhất trong kỳ có nhập, không cộng dồn các tháng.
  const levelNow = pickStock(resolved.months, state.hrByMonth, (rec) =>
    HR_LEVEL_KEYS.some(([key]) => rec.metrics.workforce[key] !== null),
  ).record?.metrics.workforce;

  // Thâm niên nhập tay thay cho HRM khi kỳ có nhập.
  const tenureNow = pickStock(resolved.months, state.hrByMonth, (rec) =>
    HR_TENURE_KEYS.some(([key]) => rec.metrics.workforce[key] !== null),
  ).record?.metrics.workforce;

  // Quân số phòng ban cũng là số tồn, chọn tháng mới nhất riêng cho từng phòng — cùng cách BE đồng bộ
  // sang Org Chart, nên phòng chỉ nhập ở tháng trước không bị về 0.
  const orgUnitIds = new Set(
    Object.values(state.hrByMonth).flatMap((rec) => Object.keys(rec.metrics.departments)),
  );
  const departmentHeadcounts = [...orgUnitIds].flatMap((orgUnitId) => {
    const headcount = pickStock(
      resolved.months,
      state.hrByMonth,
      (rec) => (rec.metrics.departments[orgUnitId] ?? null) !== null,
    ).record?.metrics.departments[orgUnitId];
    return headcount == null ? [] : [{ orgUnitId: Number(orgUnitId), headcount }];
  });

  return {
    ...seed,
    tenures: tenureNow
      ? HR_TENURE_KEYS.map(([key, code]) => ({ code, headcount: tenureNow[key] ?? 0 }))
      : seed.tenures,
    levels: levelNow
      ? HR_LEVEL_KEYS.map(([key, code]) => ({ code, headcount: levelNow[key] ?? 0 }))
      : [],
    departmentHeadcounts,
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
