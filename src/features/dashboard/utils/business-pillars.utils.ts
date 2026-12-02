import type { ProjectPillarMock, SaasPillarMock } from "../types/general.type";

const BILLION = 1e9;

export interface DerivedProjectPnl {
  revenueVnd: number;
  costVnd: number;
  profitVnd: number;
  marginPercent: number;
  acceptanceRatePercent: number;
  isRevenueReal: boolean;
  isAcceptanceReal: boolean;
}

/**
 * Suy ra P&L dự án tổng hợp từ số liệu thật của kỳ đang xem: ưu tiên doanh thu đã nghiệm thu (`acceptedRevenueVnd`),
 * nếu kỳ chưa nghiệm thu nhưng đã có hợp đồng (`totalPipelineVnd > 0`) thì lấy theo tổng giá trị HĐ dự án để số liệu
 * trong nhóm Dự án luôn khớp nhau (không vượt tổng HĐ); chỉ khi cả hai ≤ 0 mới dùng số mẫu gốc.
 * Luôn đảm bảo: chi phí + lợi nhuận = doanh thu và lợi nhuận ≤ doanh thu.
 */
export const deriveProjectPnl = (
  acceptedRevenueVnd: number,
  totalPipelineVnd: number,
  base: Pick<
    ProjectPillarMock,
    "fallbackRevenueBillion" | "marginPercent" | "fallbackAcceptanceRatePercent"
  >,
): DerivedProjectPnl => {
  const clampedMargin = Math.min(95, Math.max(0, base.marginPercent));
  const realBaseRevenueVnd = acceptedRevenueVnd > 0 ? acceptedRevenueVnd : totalPipelineVnd;
  const isRevenueReal = realBaseRevenueVnd > 0;
  const revenueVnd = isRevenueReal ? realBaseRevenueVnd : base.fallbackRevenueBillion * BILLION;
  const profitVnd = Math.round(revenueVnd * (clampedMargin / 100));
  const costVnd = Math.max(0, revenueVnd - profitVnd);
  const marginPercent = revenueVnd > 0 ? (profitVnd / revenueVnd) * 100 : 0;

  const isAcceptanceReal = totalPipelineVnd > 0;
  const acceptanceRatePercent = isAcceptanceReal
    ? Math.min(100, Math.max(0, (acceptedRevenueVnd / totalPipelineVnd) * 100))
    : base.fallbackAcceptanceRatePercent;

  return {
    revenueVnd,
    costVnd,
    profitVnd,
    marginPercent,
    acceptanceRatePercent,
    isRevenueReal,
    isAcceptanceReal,
  };
};

export interface DerivedSaasPnl {
  revenueVnd: number;
  costVnd: number;
  profitVnd: number;
  grossMarginPercent: number;
  isRevenueReal: boolean;
}

/**
 * Suy ra P&L sản phẩm SaaS tổng hợp từ tổng ARR THẬT (`portfolio.saasProducts`) để lợi nhuận gộp luôn ≤ doanh thu
 * và khớp biên gộp SaaS; khi kỳ chưa có ARR (> 0), dùng số mẫu gốc.
 */
export const deriveSaasPnl = (
  realArrVnd: number,
  base: Pick<SaasPillarMock, "fallbackRevenueBillion" | "grossMarginPercent">,
): DerivedSaasPnl => {
  const clampedMargin = Math.min(95, Math.max(0, base.grossMarginPercent));
  const isRevenueReal = realArrVnd > 0;
  const revenueVnd = isRevenueReal ? realArrVnd : base.fallbackRevenueBillion * BILLION;
  const profitVnd = Math.round(revenueVnd * (clampedMargin / 100));
  const costVnd = Math.max(0, revenueVnd - profitVnd);
  const grossMarginPercent = revenueVnd > 0 ? (profitVnd / revenueVnd) * 100 : 0;

  return {
    revenueVnd,
    costVnd,
    profitVnd,
    grossMarginPercent,
    isRevenueReal,
  };
};
