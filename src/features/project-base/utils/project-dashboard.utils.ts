import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";

/** Hiển thị khi BE không trả số (khác với `0` là số thật). */
export const NO_VALUE = "—";

/** `null` → "—"; `0` vẫn là 0. VND hiện triệu/tỷ như các màn khác, tiền tệ khác hiện đủ số kèm mã. */
export const formatProjectMoney = (value: number | null | undefined, currency: string): string => {
  if (value === null || value === undefined) return NO_VALUE;
  return currency === "VND" ? formatVndCurrency(value) : `${formatNumber(value)} ${currency}`;
};

export const formatProjectPercent = (value: number | null | undefined): string =>
  value === null || value === undefined ? NO_VALUE : `${formatDecimal(value)}%`;

/** Đổi VND → tỷ chỉ để vẽ biểu đồ; `null` giữ nguyên để tháng chưa có số không bị vẽ thành 0. */
export const toBillionOrNull = (amount: number | null): number | null =>
  amount === null ? null : amount / 1_000_000_000;
