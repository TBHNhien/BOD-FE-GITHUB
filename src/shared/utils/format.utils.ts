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

export const formatSignedPercent = (
  value: number | null | undefined,
  fallback = "0,0%",
): string => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return fallback;
  }
  const sign = value >= 0 ? "+" : "−";
  return `${sign}${viDecimalFormatter.format(Math.abs(value))}%`;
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

const BILLION = 1_000_000_000;
const MILLION = 1_000_000;

/** VND thô từ BE (số nguyên đồng) → "X,X tỷ" / "X,X triệu" / "X đ". */
export const formatVndCurrency = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "0 đ";
  const abs = Math.abs(amount);
  if (abs >= BILLION) return `${viDecimalFormatter.format(amount / BILLION)} tỷ`;
  if (abs >= MILLION) return `${viDecimalFormatter.format(amount / MILLION)} triệu`;
  return `${viNumberFormatter.format(amount)} đ`;
};

const viReadableFormatter = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

/** Chuỗi VND chuẩn → cách đọc nhanh "20,35 tỷ đồng" / "512 triệu đồng". Dưới 1 triệu trả null. */
export const formatVndReadable = (canonical: string | null | undefined): string | null => {
  const value = Number(canonical);
  if (!canonical || !Number.isFinite(value)) return null;
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= BILLION) return `${sign}${viReadableFormatter.format(abs / BILLION)} tỷ đồng`;
  if (abs >= MILLION) return `${sign}${viReadableFormatter.format(abs / MILLION)} triệu đồng`;
  return null;
};
