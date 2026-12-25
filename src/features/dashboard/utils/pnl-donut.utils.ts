const CORPORATE_TAX_RATE = 0.2;

export interface PnlBreakdown {
  tax: number;
  /** Doanh thu − Chi phí − Thuế; âm khi lỗ. */
  profitAfterTax: number;
  isLoss: boolean;
  /** Mẫu số 100% của vòng: lãi = Doanh thu; lỗ = Doanh thu + Chi phí. */
  shareBase: number;
}

/** Lãi/lỗ của biểu đồ Hiệu Quả Tài Chính; thuế lấy số BE, thiếu thì tính 20% phần lãi cả kỳ (lỗ = 0). */
export const calculatePnlBreakdown = (
  revenue: number,
  cost: number,
  backendTax?: number,
): PnlBreakdown => {
  const profitBeforeTax = revenue - cost;
  const isLoss = profitBeforeTax < 0;
  const tax = backendTax ?? Math.max(0, profitBeforeTax * CORPORATE_TAX_RATE);
  return {
    tax,
    profitAfterTax: profitBeforeTax - tax,
    isLoss,
    shareBase: isLoss ? revenue + cost : revenue,
  };
};
