import { parseDecimalString, shiftDecimalString } from "@/shared/utils/decimal-string";

export const DEFAULT_CURRENCY = "VND";
const MAX_INTEGER_DIGITS = 17;
const MAX_FRACTION_DIGITS = 2;

export const isVndCurrency = (currency: string | null | undefined): boolean =>
  (currency ?? DEFAULT_CURRENCY).trim().toUpperCase() === DEFAULT_CURRENCY;

/**
 * Ô tiền nhập theo đơn vị gốc của `currency` (VND: đồng, hiển thị `1.000.000.000`),
 * nên giá trị form và API cùng một đơn vị — chỉ chuẩn hoá chuỗi (`"20000000000.00"` → `"20000000000"`).
 * `null` → ô trống.
 */
export const apiMoneyToInput = (raw: string | number | null | undefined): string =>
  shiftDecimalString(raw, 0) ?? "";

export const inputMoneyToApi = (input: string): string | null => shiftDecimalString(input, 0);

export type MoneyInputIssue = "invalid" | "negative" | "precision";

export const checkMoneyInput = (input: string, allowNegative: boolean): MoneyInputIssue | null => {
  const parts = parseDecimalString(inputMoneyToApi(input));
  if (!parts) return "invalid";
  if (parts.negative && !allowNegative) return "negative";
  if (parts.integer.length > MAX_INTEGER_DIGITS || parts.fraction.length > MAX_FRACTION_DIGITS) {
    return "precision";
  }
  return null;
};

const vndAmountFormatter = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

/** VND rút gọn theo độ lớn (tỷ/triệu/đồng), giữ tới 2 số lẻ để không che khác biệt nhỏ. */
const formatVndAmount = (abs: number): string => {
  if (abs >= 1_000_000_000) return `${vndAmountFormatter.format(abs / 1_000_000_000)} tỷ`;
  if (abs >= 1_000_000) return `${vndAmountFormatter.format(abs / 1_000_000)} triệu`;
  return `${vndAmountFormatter.format(abs)} đ`;
};

const signOf = (value: number, signed: boolean): string => {
  if (value < 0) return "−";
  return signed && value > 0 ? "+" : "";
};

const foreignFormatter = (currency: string) => {
  try {
    return new Intl.NumberFormat("vi-VN", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    });
  } catch {
    return new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });
  }
};

/** Hiển thị tiền theo loại tiền của snapshot. VND rút gọn thành tỷ; loại khác giữ nguyên đơn vị. */
export const formatProjectMoney = (
  raw: string | number | null | undefined,
  currency: string | null | undefined,
  options: { signed?: boolean } = {},
): string | null => {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "string" && raw.trim().length === 0) return null;
  const value = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(value)) return null;
  const code = currency?.trim() || DEFAULT_CURRENCY;
  if (isVndCurrency(code)) {
    return `${signOf(value, Boolean(options.signed))}${formatVndAmount(Math.abs(value))}`;
  }
  const formatted = foreignFormatter(code).format(value);
  return options.signed && value > 0 ? `+${formatted}` : formatted;
};

/** Tính xem trước PnL dự báo từ 3 ô nhập tiền: `revenue - actual - remaining`. Trả `null` nếu thiếu ước tính. */
export const computeForecastPnlPreview = (
  contractRevenue: string,
  actualCostCumulative: string,
  estimatedRemainingCost: string,
): number | null => {
  if (estimatedRemainingCost.trim().length === 0) return null;
  const rev = Number(inputMoneyToApi(contractRevenue));
  const actual = Number(inputMoneyToApi(actualCostCumulative));
  const remaining = Number(inputMoneyToApi(estimatedRemainingCost));
  if (!Number.isFinite(rev) || !Number.isFinite(actual) || !Number.isFinite(remaining)) {
    return null;
  }
  return Math.round((rev - actual - remaining) * 100) / 100;
};

export const formatPercentTwoDecimals = (value: number): string => vndAmountFormatter.format(value);
