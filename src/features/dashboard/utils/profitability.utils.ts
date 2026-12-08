import type { BlockDataStatus } from "../types/dashboard.type";
import type {
  EnteredFinanceRollup,
  ExecutiveExtraData,
  ProfitabilitySnapshot,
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
 * P&L (07/12/2026): doanh thu = Tổng doanh thu nhập tay (thẻ Tổng Doanh Thu ở Chi phí doanh nghiệp);
 * chi phí = `costTotalVnd` do BE tự tính từng tháng (Chi phí doanh nghiệp (không cộng giá vốn)), không nhập tay.
 * `realOpexVnd` (Chi phí doanh nghiệp thật) chỉ còn dùng cho dòng tiền thuần.
 */
export const deriveExecutiveFinance = (
  extra: ExecutiveExtraData,
  realOpexVnd: number | null,
): ExecutiveEffectiveFinance => {
  const ef = extra.enteredFinance;
  const hasEnteredFinance = ef.revenueTotalVnd !== null || ef.costTotalVnd !== null;
  const revenueVnd = ef.revenueTotalVnd ?? 0;
  const costVnd = ef.costTotalVnd ?? 0;

  // Dòng tiền thuần = tiền đã thu (milestones PAID trong kỳ) − chi phí doanh nghiệp THẬT trong kỳ.
  const collectedVnd = extra.cashflowEntry.collectedInPeriodVnd;
  const hasNetCashflow = collectedVnd !== null && realOpexVnd !== null;
  const netCashflowVnd = hasNetCashflow ? collectedVnd - realOpexVnd : null;
  const netCashflowStatus: BlockDataStatus = hasNetCashflow ? "actual" : "none";

  const profitVnd = revenueVnd - costVnd;
  const costRatioPercent = revenueVnd > 0 ? (costVnd / revenueVnd) * 100 : 0;
  const netMarginPercent = revenueVnd > 0 ? (profitVnd / revenueVnd) * 100 : 0;

  const prevRev = ef.previous.revenueTotalVnd;
  const prevCost = ef.previous.costTotalVnd;
  const revenueGrowthPercent =
    prevRev !== null && prevRev > 0 ? calcDeltaPercent(revenueVnd, prevRev) : null;
  const prevProfit = prevRev !== null && prevCost !== null ? prevRev - prevCost : null;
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
    hasEnteredFinance,
  };
};

const NO_PROFITABILITY: ProfitabilitySnapshot = {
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

const taxOf = (entered: number | null, profitBeforeTaxVnd: number) =>
  entered !== null ? entered : Math.max(0, profitBeforeTaxVnd * (DEFAULT_TAX_RATE_PERCENT / 100));

/**
 * Tổng Quan P&L (chốt 07/12/2026):
 * - Doanh thu = Tổng doanh thu nhập tay; Chi phí = `costTotalVnd` BE tự tính (Chi phí doanh nghiệp (không cộng giá vốn)).
 * - Lợi nhuận trước thuế = Doanh thu − Chi phí.
 * - Biên / Lợi nhuận gộp = Doanh thu − Giá vốn nhập ở tab Tài chính; chưa nhập giá vốn ⇒ `null`.
 * - Thuế = số nhập ở tab Tài chính, chưa nhập thì 20% lợi nhuận trước thuế.
 * Chưa có Tổng doanh thu ⇒ `dataStatus: "none"` (KHÔNG bịa số).
 */
export const deriveProfitabilityFromEntry = (
  enteredFinance: EnteredFinanceRollup,
): ProfitabilitySnapshot => {
  const revenueVnd = enteredFinance.revenueTotalVnd;
  if (revenueVnd === null || revenueVnd <= 0) return NO_PROFITABILITY;

  const costVnd = enteredFinance.costTotalVnd;
  const cogsVnd = enteredFinance.cogsTotalVnd;
  const grossProfitVnd = cogsVnd !== null ? revenueVnd - cogsVnd : null;
  const grossMarginPercent =
    grossProfitVnd !== null ? round1((grossProfitVnd / revenueVnd) * 100) : null;

  const profitBeforeTaxVnd = revenueVnd - (costVnd ?? 0);
  const profitBeforeTaxMarginPercent = round1((profitBeforeTaxVnd / revenueVnd) * 100);
  const taxAmountVnd = taxOf(enteredFinance.taxAmountVnd, profitBeforeTaxVnd);
  const taxRatePercent =
    enteredFinance.taxAmountVnd !== null && profitBeforeTaxVnd > 0
      ? round1((enteredFinance.taxAmountVnd / profitBeforeTaxVnd) * 100)
      : DEFAULT_TAX_RATE_PERCENT;
  const profitAfterTaxVnd = profitBeforeTaxVnd - taxAmountVnd;

  // Kỳ liền trước — cùng công thức; thiếu số thì để null (không so sánh).
  const prev = enteredFinance.previous;
  let prevGrossMargin: number | null = null;
  let prevPbt: number | null = null;
  let prevPat: number | null = null;
  if (prev.revenueTotalVnd !== null && prev.revenueTotalVnd > 0) {
    if (prev.cogsTotalVnd !== null) {
      prevGrossMargin = round1(
        ((prev.revenueTotalVnd - prev.cogsTotalVnd) / prev.revenueTotalVnd) * 100,
      );
    }
    if (prev.costTotalVnd !== null) {
      prevPbt = prev.revenueTotalVnd - prev.costTotalVnd;
      prevPat = prevPbt - taxOf(prev.taxAmountVnd, prevPbt);
    }
  }

  return {
    dataStatus: costVnd === null ? "partial" : "actual",
    grossMarginPercent,
    grossMarginDeltaPoints:
      grossMarginPercent !== null ? calcDeltaPoints(grossMarginPercent, prevGrossMargin) : null,
    grossProfitBillion: grossProfitVnd !== null ? grossProfitVnd / BILLION : null,
    profitBeforeTaxBillion: profitBeforeTaxVnd / BILLION,
    profitBeforeTaxDeltaPercent: calcDeltaPercent(profitBeforeTaxVnd, prevPbt),
    profitBeforeTaxMarginPercent,
    profitAfterTaxBillion: profitAfterTaxVnd / BILLION,
    profitAfterTaxDeltaPercent: calcDeltaPercent(profitAfterTaxVnd, prevPat),
    taxRatePercent,
    taxAmountBillion: taxAmountVnd / BILLION,
  };
};
