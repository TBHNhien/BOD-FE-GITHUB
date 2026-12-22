import {
  formatBillionVnd,
  formatDecimal,
  formatNumber,
  formatVndCurrency,
} from "@/shared/utils/format.utils";

/** Hiển thị khi BE không trả số (khác với `0` là số thật). */
export const NO_VALUE = "—";

/** `null` → "—"; `0` vẫn là 0. VND quy về tỷ (3 số lẻ) như các màn khác, tiền tệ khác hiện đủ số kèm mã. */
export const formatProjectMoney = (value: number | null | undefined, currency: string): string => {
  if (value === null || value === undefined) return NO_VALUE;
  return currency === "VND" ? formatVndCurrency(value) : `${formatNumber(value)} ${currency}`;
};

/**
 * Màn Tổng Quan Dự Án (biên bản BOD 16/12): VND quy hết về đơn vị Tỷ, tối đa 3 chữ số thập phân
 * (200 triệu → "0,2 tỷ"); `null` → "—"; tiền tệ khác giữ như `formatProjectMoney`.
 */
export const formatPortfolioMoney = (
  value: number | null | undefined,
  currency: string,
): string => {
  if (value === null || value === undefined) return NO_VALUE;
  return currency === "VND"
    ? formatBillionVnd(value / 1_000_000_000)
    : formatProjectMoney(value, currency);
};

export const formatProjectPercent = (value: number | null | undefined): string =>
  value === null || value === undefined ? NO_VALUE : `${formatDecimal(value)}%`;

/** Đổi VND → tỷ chỉ để vẽ biểu đồ; `null` giữ nguyên để tháng chưa có số không bị vẽ thành 0. */
export const toBillionOrNull = (amount: number | null): number | null =>
  amount === null ? null : amount / 1_000_000_000;
