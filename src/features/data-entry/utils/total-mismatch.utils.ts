import { formatNumber } from "@/shared/utils/format.utils";

export interface TotalMismatch {
  /** 1–12 */
  month: number;
  total: number;
  parts: number;
  diff: number;
}

/**
 * Tổng doanh thu nhập tay ≠ tổng các nguồn doanh thu thành phần (chốt 07/12/2026: được phép lệch, chỉ nhắc).
 * Chỉ nhắc khi tháng có CẢ tổng và ít nhất 1 thành phần; lệch dưới 1 đồng coi như khớp.
 */
export const findMismatch = (
  month: number,
  total: number | null,
  parts: number | null,
): TotalMismatch | null =>
  total !== null && parts !== null && Math.abs(total - parts) >= 1
    ? { month, total, parts, diff: total - parts }
    : null;

/** Luôn hiện đủ đồng (vd 2.750.000.000 ₫) để copy khớp lưới tổng — không rút tỷ/triệu. */
export const formatMismatchAmount = (vnd: number): string => `${formatNumber(vnd)} ₫`;
