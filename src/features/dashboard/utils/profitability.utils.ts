import type { FinancialPerformance } from "../types/dashboard.type";
import type { ProfitabilitySnapshot } from "../types/executive.type";

const BILLION = 1e9;
/** Thuế TNDN. */
const TAX_RATE_PERCENT = 20;
/** Phần chênh (doanh thu − lợi nhuận) cộng thêm vào lợi nhuận để ra lợi nhuận trước thuế. */
const PRE_TAX_UPLIFT_SHARE = 0.15;
/** Phần chênh (doanh thu − LN trước thuế) cộng thêm vào LN trước thuế để ra lợi nhuận gộp. */
const GROSS_UPLIFT_SHARE = 0.25;

/**
 * MOCK có điều kiện: BE chưa trả biên gộp và thuế, nên suy ra từ doanh thu & lợi nhuận THẬT của kỳ đang xem
 * để các số luôn khớp KPI phía trên: lợi nhuận ≤ LN trước thuế ≤ lợi nhuận gộp ≤ doanh thu; LN sau thuế = trước thuế − 20%.
 * Doanh thu ≤ 0 (chưa có dữ liệu) thì giữ số mẫu gốc.
 */
export const deriveProfitability = (
  finance: Pick<FinancialPerformance, "revenue" | "pnl" | "pnlGrowthPercent">,
  base: ProfitabilitySnapshot,
): ProfitabilitySnapshot => {
  const revenue = finance.revenue;
  if (!(revenue > 0)) return base;

  const profit = finance.pnl;
  const preTax = profit + Math.max(0, revenue - profit) * PRE_TAX_UPLIFT_SHARE;
  const tax = preTax * (TAX_RATE_PERCENT / 100);
  const gross = preTax + Math.max(0, revenue - preTax) * GROSS_UPLIFT_SHARE;

  return {
    ...base,
    grossMarginPercent: (gross / revenue) * 100,
    grossProfitBillion: gross / BILLION,
    profitBeforeTaxBillion: preTax / BILLION,
    profitBeforeTaxDeltaPercent: finance.pnlGrowthPercent,
    profitBeforeTaxMarginPercent: (preTax / revenue) * 100,
    profitAfterTaxBillion: (preTax - tax) / BILLION,
    profitAfterTaxDeltaPercent: finance.pnlGrowthPercent,
    taxRatePercent: TAX_RATE_PERCENT,
    taxAmountBillion: tax / BILLION,
  };
};
