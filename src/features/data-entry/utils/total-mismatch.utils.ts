import { formatBillionVnd, formatVndCurrency } from "@/shared/utils/format.utils";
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

/** ≥ 0,1 tỷ hiện theo tỷ ("5 tỷ"), nhỏ hơn hiện đủ số đồng để không ra "0 tỷ". */
export const formatMismatchAmount = (vnd: number): string =>
  Math.abs(vnd) >= 1e8 ? formatBillionVnd(vnd / 1e9) : formatVndCurrency(vnd);
