import { formatNumber } from "@/shared/utils/format.utils";
import { sumNullable } from "./data-entry.utils";

export type TotalKind = "revenue" | "cost";

export interface TotalMismatch {
  kind: TotalKind;
  /** 1–12 */
  month: number;
  total: number;
  parts: number;
  diff: number;
}

/**
 * Tổng nhập tay ≠ tổng các khoản thành phần (chốt 07/12/2026: được phép lệch, chỉ nhắc).
 * Chỉ nhắc khi tháng có CẢ tổng và ít nhất 1 thành phần; lệch dưới 1 đồng coi như khớp.
 */
export const findMismatch = (
  kind: TotalKind,
  month: number,
  total: number | null,
  parts: number | null,
): TotalMismatch | null =>
  total !== null && parts !== null && Math.abs(total - parts) >= 1
    ? { kind, month, total, parts, diff: total - parts }
    : null;

/** Thành phần chi phí = giá vốn 4 mảng (tab Tài chính) + Chi phí doanh nghiệp của tháng. */
export const costPartsOf = (cogsParts: number | null, companyExpense: number | null) =>
  sumNullable([cogsParts, companyExpense]);

/** Luôn hiện đủ đồng (vd 2.750.000.000 ₫) để copy khớp lưới tổng — không rút tỷ/triệu. */
export const formatMismatchAmount = (vnd: number): string => `${formatNumber(vnd)} ₫`;
