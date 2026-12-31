import { getActiveLocale, getMoneyUnits, getNumberLocale } from "./active-locale";

const formatters = new Map<string, Intl.NumberFormat>();

const numberFormatter = (options: Intl.NumberFormatOptions = {}) => {
  const key = `${getNumberLocale()}${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(getNumberLocale(), options);
    formatters.set(key, formatter);
  }
  return formatter;
};

const localeNumberFormatter = { format: (value: number) => numberFormatter().format(value) };
const localeDecimalFormatter = {
  format: (value: number) =>
    numberFormatter({ minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(value),
};
// Tiền theo tỷ / triệu: tối đa 3 chữ số thập phân, bỏ số 0 thừa (họp BOD 16/12: 0,24 · 0,245 · 0,012; triệu theo cùng luật từ 28/12).
const localeMoneyFormatter = {
  format: (value: number) =>
    numberFormatter({ minimumFractionDigits: 0, maximumFractionDigits: 3 }).format(value),
};

export const formatNumber = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "0";
  return localeNumberFormatter.format(value);
};

export const formatDecimal = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value))
    return localeDecimalFormatter.format(0);
  return localeDecimalFormatter.format(value);
};

export const formatCurrency = (value: number | null | undefined): string => {
  const amount = value === null || value === undefined || Number.isNaN(value) ? 0 : value;
  if (getActiveLocale() !== "vi") {
    return `${localeNumberFormatter.format(Math.round(amount))}${getMoneyUnits().dong}`;
  }
  return numberFormatter({ style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(
    amount,
  );
};

export const formatSignedPercent = (
  value: number | null | undefined,
  fallback?: string,
): string => {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return fallback ?? `${localeDecimalFormatter.format(0)}%`;
  }
  const sign = value >= 0 ? "+" : "−";
  return `${sign}${localeDecimalFormatter.format(Math.abs(value))}%`;
};

/** Quy đổi thống nhất về đơn vị Tỷ, tối đa 3 chữ số thập phân tới hàng triệu (chỉ đạo BOD 16/12): 240 triệu → "0,24 tỷ", 245 triệu → "0,245 tỷ", 12 triệu → "0,012 tỷ". */
const formatBillionMagnitude = (absBillion: number, unitLabel?: string): string => {
  const unit = unitLabel === undefined ? getMoneyUnits().billion : ` ${unitLabel}`;
  return `${localeMoneyFormatter.format(absBillion)}${unit}`;
};

export const formatSignedBillionVnd = (
  valueInBillion: number | null | undefined,
  unitLabel?: string,
): string => {
  const value = valueInBillion ?? 0;
  if (Number.isNaN(value) || value === 0) return formatBillionMagnitude(0, unitLabel);
  const sign = value > 0 ? "+" : "−";
  return `${sign}${formatBillionMagnitude(Math.abs(value), unitLabel)}`;
};

/** Số tỷ không kèm chữ "tỷ" — dùng khi đơn vị đã ghi trên tiêu đề biểu đồ (BOD 17/12): 8,5 · 0,271 · -1,2. */
export const formatBillionValue = (valueInBillion: number | null | undefined): string => {
  if (valueInBillion === null || valueInBillion === undefined || Number.isNaN(valueInBillion)) {
    return "0";
  }
  const sign = valueInBillion < 0 ? "-" : "";
  return `${sign}${localeMoneyFormatter.format(Math.abs(valueInBillion))}`;
};

export const formatBillionVnd = (
  valueInBillion: number | null | undefined,
  unitLabel?: string,
): string => {
  if (valueInBillion === null || valueInBillion === undefined || Number.isNaN(valueInBillion)) {
    return formatBillionMagnitude(0, unitLabel);
  }
  const sign = valueInBillion < 0 ? "-" : "";
  return `${sign}${formatBillionMagnitude(Math.abs(valueInBillion), unitLabel)}`;
};

/** Giữ các mốc nhỏ phân biệt được trên chart tỷ đồng; KPI vẫn dùng chuẩn tối đa 3 số lẻ. */
export const formatChartBillionValue = (value: number, step = 0.001): string => {
  const precisionValue = Math.min(Math.abs(value) || Math.abs(step), Math.abs(step));
  const decimals = precisionValue.toFixed(12).replace(/0+$/, "").split(".")[1]?.length ?? 0;
  return new Intl.NumberFormat(getNumberLocale(), {
    maximumFractionDigits: Math.max(3, decimals),
  }).format(value);
};

const BILLION = 1_000_000_000;
const MILLION = 1_000_000;

/**
 * Màn hiển thị BOD (6 phân hệ, không gồm Cấu Hình Hệ Thống): VND thô (số nguyên đồng) → luôn quy về Tỷ,
 * tối đa 3 chữ số thập phân (CEO 22/12: 241.405.000 → "0,241 tỷ"). Cùng độ chính xác với `formatBillionVnd`.
 * Dưới 1 triệu (sẽ làm tròn thành 0 tỷ) mới hiện đồng để không biến khoản nhỏ thành "0 tỷ".
 */
export const formatVndCurrency = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined || Number.isNaN(amount))
    return `0${getMoneyUnits().dong}`;
  if (Math.abs(amount) >= MILLION)
    return `${localeMoneyFormatter.format(amount / BILLION)}${getMoneyUnits().billion}`;
  return `${localeNumberFormatter.format(amount)}${getMoneyUnits().dong}`;
};

/**
 * Màn Cấu Hình Hệ Thống (nhập liệu, danh mục): VND thô → "X,XXX tỷ" / "X,XXX triệu" / "X đ", tối đa 3 số lẻ.
 * Luật tỷ của màn BOD không áp dụng ở đây (CEO 22/12). Ngoại lệ trên màn BOD: giá gói dịch vụ (sếp duyệt 28/12) và tiền thuộc nhân viên trên thẻ nhân sự (31/12) dùng hàm này.
 */
export const formatVndCompact = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined || Number.isNaN(amount))
    return `0${getMoneyUnits().dong}`;
  const abs = Math.abs(amount);
  if (abs >= BILLION)
    return `${localeMoneyFormatter.format(amount / BILLION)}${getMoneyUnits().billion}`;
  if (abs >= MILLION)
    return `${localeMoneyFormatter.format(amount / MILLION)}${getMoneyUnits().million}`;
  return `${localeNumberFormatter.format(amount)}${getMoneyUnits().dong}`;
};

const READABLE_UNITS = {
  en: { billion: " billion", million: " million" },
  "zh-CN": { billion: " 十亿越南盾", million: " 百万越南盾" },
  vi: { billion: " tỷ đồng", million: " triệu đồng" },
} as const;

const readable = (sign: string, value: number, unit: "billion" | "million") => {
  const locale = getActiveLocale() as keyof typeof READABLE_UNITS;
  const text = `${sign}${localeMoneyFormatter.format(value)}${(READABLE_UNITS[locale] ?? READABLE_UNITS.vi)[unit]}`;
  return locale === "en" ? `VND ${text}` : text;
};

/** Chuỗi VND chuẩn → cách đọc nhanh dưới ô nhập "20,35 tỷ đồng" / "512 triệu đồng". Dưới 1 triệu trả null. */
export const formatVndReadable = (canonical: string | null | undefined): string | null => {
  const value = Number(canonical);
  if (!canonical || !Number.isFinite(value)) return null;
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= BILLION) return readable(sign, abs / BILLION, "billion");
  if (abs >= MILLION) return readable(sign, abs / MILLION, "million");
  return null;
};
