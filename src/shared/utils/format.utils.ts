const viNumberFormatter = new Intl.NumberFormat("vi-VN");
const viDecimalFormatter = new Intl.NumberFormat("vi-VN", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
const viCurrencyFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  maximumFractionDigits: 0,
});

export const formatNumber = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "0";
  return viNumberFormatter.format(value);
};

export const formatDecimal = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "0,0";
  return viDecimalFormatter.format(value);
};

export const formatCurrency = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "0 ₫";
  return viCurrencyFormatter.format(value);
};

export const formatSignedBillionVnd = (
  valueInBillion: number | null | undefined,
  unitLabel = "tỷ",
): string => {
  const value = valueInBillion ?? 0;
  if (Number.isNaN(value) || value === 0) return `0,0 ${unitLabel}`;
  const sign = value > 0 ? "+" : "−";
  return `${sign}${viDecimalFormatter.format(Math.abs(value))} ${unitLabel}`;
};

export const formatBillionVnd = (
  valueInBillion: number | null | undefined,
  unitLabel = "tỷ",
): string => {
  if (valueInBillion === null || valueInBillion === undefined || Number.isNaN(valueInBillion)) {
    return `0,0 ${unitLabel}`;
  }
  return `${viDecimalFormatter.format(valueInBillion)} ${unitLabel}`;
};
