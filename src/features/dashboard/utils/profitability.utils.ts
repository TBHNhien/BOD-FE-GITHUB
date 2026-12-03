import type { BlockDataStatus, FinancialPerformance } from "../types/dashboard.type";
import type {
  EnteredFinanceRollup,
  ExecutiveExtraData,
  ProfitabilitySnapshot,
  RevenueStructureItem,
} from "../types/executive.type";

const BILLION = 1e9;
const DEFAULT_TAX_RATE_PERCENT = 20;

const round1 = (value: number): number => Math.round(value * 10) / 10;

const calcDeltaPercent = (current: number, previous: number | null): number | null => {
  if (previous === null || previous === 0) return null;
  return round1(((current - previous) / Math.abs(previous)) * 100);
};

const calcDeltaPoints = (current: number, previous: number | null): number | null => {
  if (previous === null) return null;
  return round1(current - previous);
};

export interface ExecutiveEffectiveFinance {
  revenueVnd: number;
  revenueGrowthPercent: number | null;
  costVnd: number;
  costRatioPercent: number;
  profitVnd: number;
  profitGrowthPercent: number | null;
  netMarginPercent: number;
  netCashflowVnd: number | null;
  netCashflowStatus: BlockDataStatus;
  hasEnteredFinance: boolean;
}

/**
 * Kết hợp số THẬT từ BE (`overview.financialPerformance`, `companyExpenseQueries.summary`)
 * với sổ tài chính & lịch thu tiền đã nhập (`extra.enteredFinance`, `extra.cashflowEntry`).
 */
export const deriveExecutiveFinance = (
  beFinance: FinancialPerformance,
  extra: ExecutiveExtraData,
  realOpexVnd: number | null,
): ExecutiveEffectiveFinance => {
  const ef = extra.enteredFinance;
  const hasEnteredRevenue = ef.revenueStatus !== "none";
  const hasEnteredCogs = ef.cogsStatus !== "none";
  const hasEnteredFinance = hasEnteredRevenue || hasEnteredCogs;

  const projectAdj = ef.revenueProjectAdjVnd ?? 0;
  const saasRev = ef.revenueSaasVnd ?? 0;
  const serviceRev = ef.revenueServiceVnd ?? 0;
  const otherRev = ef.revenueOtherVnd ?? 0;

  const revenueVnd = hasEnteredRevenue
    ? beFinance.revenue + projectAdj + saasRev + serviceRev + otherRev
    : beFinance.revenue;

  // Dòng tiền thuần = tiền đã thu (milestones PAID trong kỳ) − chi phí doanh nghiệp THẬT trong kỳ.
  const collectedVnd = extra.cashflowEntry.collectedInPeriodVnd;
  const hasNetCashflow = collectedVnd !== null && realOpexVnd !== null;
  const netCashflowVnd = hasNetCashflow ? collectedVnd - realOpexVnd : null;
  const netCashflowStatus: BlockDataStatus = hasNetCashflow ? "actual" : "none";

  if (!hasEnteredFinance) {
    return {
      revenueVnd,
      revenueGrowthPercent:
        beFinance.revenueGrowthPercent !== 0 ? beFinance.revenueGrowthPercent : null,
      costVnd: beFinance.cost,
      costRatioPercent: beFinance.costRatioPercent,
      profitVnd: beFinance.pnl,
      profitGrowthPercent: beFinance.pnlGrowthPercent !== 0 ? beFinance.pnlGrowthPercent : null,
      netMarginPercent: revenueVnd > 0 ? (beFinance.pnl / revenueVnd) * 100 : 0,
      netCashflowVnd,
      netCashflowStatus,
      hasEnteredFinance: false,
    };
  }

  const cogsVnd = ef.cogsTotalVnd ?? 0;
  const opexVnd = realOpexVnd ?? 0;
  const costVnd = cogsVnd + opexVnd;
  const profitVnd = revenueVnd - costVnd;
  const costRatioPercent = revenueVnd > 0 ? (costVnd / revenueVnd) * 100 : 0;
  const netMarginPercent = revenueVnd > 0 ? (profitVnd / revenueVnd) * 100 : 0;

  const prevEnteredRev = ef.previous.enteredRevenueTotalVnd;
  const revenueGrowthPercent =
    prevEnteredRev !== null && prevEnteredRev > 0
      ? calcDeltaPercent(revenueVnd, prevEnteredRev)
      : null;

  const prevProfit =
    prevEnteredRev !== null && ef.previous.cogsTotalVnd !== null
      ? prevEnteredRev - ef.previous.cogsTotalVnd
      : null;
  const profitGrowthPercent =
    prevProfit !== null && prevProfit !== 0 ? calcDeltaPercent(profitVnd, prevProfit) : null;

  return {
    revenueVnd,
    revenueGrowthPercent,
    costVnd,
    costRatioPercent,
    profitVnd,
    profitGrowthPercent,
    netMarginPercent,
    netCashflowVnd,
    netCashflowStatus,
    hasEnteredFinance: true,
  };
};

/**
 * Biên gộp & Lợi nhuận trước / sau thuế từ doanh thu gộp (BE dự án + sổ nhập `finance`),
 * giá vốn nhập (`cogsTotalVnd`), chi phí hoạt động THẬT (`realOpexVnd`), và thuế nhập (hoặc 20%).
 * Khi chưa nhập giá vốn ⇒ trả `null` + `dataStatus: "none"` (KHÔNG bịa số).
 */
export const deriveProfitabilityFromEntry = (
  beProjectRevenueVnd: number,
  enteredFinance: EnteredFinanceRollup,
  realOpexVnd: number | null,
): ProfitabilitySnapshot => {
  const cogsVnd = enteredFinance.cogsTotalVnd;
  const totalRevenueVnd =
    beProjectRevenueVnd +
    (enteredFinance.revenueProjectAdjVnd ?? 0) +
    (enteredFinance.revenueSaasVnd ?? 0) +
    (enteredFinance.revenueServiceVnd ?? 0) +
    (enteredFinance.revenueOtherVnd ?? 0);

  if (cogsVnd === null || totalRevenueVnd <= 0) {
    return {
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
    };
  }

  const grossProfitVnd = totalRevenueVnd - cogsVnd;
  const grossMarginPercent = round1((grossProfitVnd / totalRevenueVnd) * 100);
  const opexVnd = realOpexVnd ?? 0;
  const profitBeforeTaxVnd = grossProfitVnd - opexVnd;
  const profitBeforeTaxMarginPercent = round1((profitBeforeTaxVnd / totalRevenueVnd) * 100);

  const taxAmountVnd =
    enteredFinance.taxAmountVnd !== null
      ? enteredFinance.taxAmountVnd
      : Math.max(0, profitBeforeTaxVnd * (DEFAULT_TAX_RATE_PERCENT / 100));
  const taxRatePercent =
    enteredFinance.taxAmountVnd !== null && profitBeforeTaxVnd > 0
      ? round1((enteredFinance.taxAmountVnd / profitBeforeTaxVnd) * 100)
      : DEFAULT_TAX_RATE_PERCENT;
  const profitAfterTaxVnd = profitBeforeTaxVnd - taxAmountVnd;

  // Kỳ liền trước (trả null nếu kỳ trước chưa nhập giá vốn hoặc doanh thu <= 0)
  const prevRev = enteredFinance.previous.enteredRevenueTotalVnd;
  const prevCogs = enteredFinance.previous.cogsTotalVnd;
  let prevGrossMargin: number | null = null;
  let prevPbt: number | null = null;
  let prevPat: number | null = null;
  if (prevRev !== null && prevRev > 0 && prevCogs !== null) {
    const prevGross = prevRev - prevCogs;
    prevGrossMargin = round1((prevGross / prevRev) * 100);
    prevPbt = prevGross;
    const prevTax =
      enteredFinance.previous.taxAmountVnd !== null
        ? enteredFinance.previous.taxAmountVnd
        : Math.max(0, prevPbt * (DEFAULT_TAX_RATE_PERCENT / 100));
    prevPat = prevPbt - prevTax;
  }

  return {
    dataStatus: enteredFinance.cogsStatus,
    grossMarginPercent,
    grossMarginDeltaPoints: calcDeltaPoints(grossMarginPercent, prevGrossMargin),
    grossProfitBillion: grossProfitVnd / BILLION,
    profitBeforeTaxBillion: profitBeforeTaxVnd / BILLION,
    profitBeforeTaxDeltaPercent: calcDeltaPercent(profitBeforeTaxVnd, prevPbt),
    profitBeforeTaxMarginPercent,
    profitAfterTaxBillion: profitAfterTaxVnd / BILLION,
    profitAfterTaxDeltaPercent: calcDeltaPercent(profitAfterTaxVnd, prevPat),
    taxRatePercent,
    taxAmountBillion: taxAmountVnd / BILLION,
  };
};

/** Cơ cấu doanh thu 1.1 kết hợp Dự án BE thật + các dòng nhập trong sổ `finance`. */
export const deriveExecutiveRevenueStructure = (
  beProjectRevenueVnd: number,
  enteredFinance: EnteredFinanceRollup,
  labels: { project: string; saas: string; service: string },
): { items: RevenueStructureItem[]; dataStatus: BlockDataStatus } => {
  const hasProject = beProjectRevenueVnd > 0 || enteredFinance.revenueProjectAdjVnd !== null;
  const projectVnd = hasProject
    ? beProjectRevenueVnd + (enteredFinance.revenueProjectAdjVnd ?? 0)
    : null;
  const saasVnd = enteredFinance.revenueSaasVnd;
  const hasService =
    enteredFinance.revenueServiceVnd !== null || enteredFinance.revenueOtherVnd !== null;
  const serviceVnd = hasService
    ? (enteredFinance.revenueServiceVnd ?? 0) + (enteredFinance.revenueOtherVnd ?? 0)
    : null;

  const totalVnd = (projectVnd ?? 0) + (saasVnd ?? 0) + (serviceVnd ?? 0);
  if (!hasProject && saasVnd === null && !hasService) {
    return {
      dataStatus: "none",
      items: [
        { key: "project", label: labels.project, valueBillion: null, percent: null },
        { key: "saas", label: labels.saas, valueBillion: null, percent: null },
        { key: "service", label: labels.service, valueBillion: null, percent: null },
      ],
    };
  }

  const pct = (val: number | null): number | null => {
    if (val === null || totalVnd <= 0) return null;
    return Math.round((val / totalVnd) * 100);
  };

  let dataStatus: BlockDataStatus = enteredFinance.revenueStatus;
  if (dataStatus === "none" && beProjectRevenueVnd > 0) {
    dataStatus = "partial";
  }

  return {
    dataStatus,
    items: [
      {
        key: "project",
        label: labels.project,
        valueBillion: projectVnd !== null ? projectVnd / BILLION : null,
        percent: pct(projectVnd),
      },
      {
        key: "saas",
        label: labels.saas,
        valueBillion: saasVnd !== null ? saasVnd / BILLION : null,
        percent: pct(saasVnd),
      },
      {
        key: "service",
        label: labels.service,
        valueBillion: serviceVnd !== null ? serviceVnd / BILLION : null,
        percent: pct(serviceVnd),
      },
    ],
  };
};
