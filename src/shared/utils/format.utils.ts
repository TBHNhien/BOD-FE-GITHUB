const viNumberFormatter = new Intl.NumberFormat("vi-VN");
const viDecimalFormatter = new Intl.NumberFormat("vi-VN", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});
// Đơn vị Tỷ chuẩn họp BOD 16/12: tối đa 3 chữ số thập phân (biểu diễn tới hàng triệu: 0,24 · 0,245 · 0,012).
const viBillionFormatter = new Intl.NumberFormat("vi-VN", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 3,
});
// Tiền rút gọn ở Cấu Hình Hệ Thống: bỏ ",0" thừa (42 triệu, không 42,0 triệu); vẫn giữ 1 số lẻ khi có (42,5 triệu).
const viMoneyFormatter = new Intl.NumberFormat("vi-VN", {
  minimumFractionDigits: 0,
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

/** Quy đổi thống nhất về đơn vị Tỷ, tối đa 3 chữ số thập phân tới hàng triệu (chỉ đạo BOD 16/12): 240 triệu → "0,24 tỷ", 245 triệu → "0,245 tỷ", 12 triệu → "0,012 tỷ". */
const formatBillionMagnitude = (absBillion: number, unitLabel: string): string =>
  `${viBillionFormatter.format(absBillion)} ${unitLabel}`;

export const formatSignedBillionVnd = (
  valueInBillion: number | null | undefined,
  unitLabel = "tỷ",
): string => {
  const value = valueInBillion ?? 0;
  if (Number.isNaN(value) || value === 0) return `0 ${unitLabel}`;
  const sign = value > 0 ? "+" : "−";
  return `${sign}${formatBillionMagnitude(Math.abs(value), unitLabel)}`;
};

/** Số tỷ không kèm chữ "tỷ" — dùng khi đơn vị đã ghi trên tiêu đề biểu đồ (BOD 17/12): 8,5 · 0,271 · -1,2. */
export const formatBillionValue = (valueInBillion: number | null | undefined): string => {
  if (valueInBillion === null || valueInBillion === undefined || Number.isNaN(valueInBillion)) {
    return "0";
  }
  const sign = valueInBillion < 0 ? "-" : "";
  return `${sign}${viBillionFormatter.format(Math.abs(valueInBillion))}`;
};

export const formatBillionVnd = (
  valueInBillion: number | null | undefined,
  unitLabel = "tỷ",
): string => {
  if (valueInBillion === null || valueInBillion === undefined || Number.isNaN(valueInBillion)) {
    return `0 ${unitLabel}`;
  }
  const sign = valueInBillion < 0 ? "-" : "";
  return `${sign}${formatBillionMagnitude(Math.abs(valueInBillion), unitLabel)}`;
};

/** Giữ các mốc nhỏ phân biệt được trên chart tỷ đồng; KPI vẫn dùng chuẩn tối đa 3 số lẻ. */
export const formatChartBillionValue = (value: number, step = 0.001): string => {
  const precisionValue = Math.min(Math.abs(value) || Math.abs(step), Math.abs(step));
  const decimals = precisionValue.toFixed(12).replace(/0+$/, "").split(".")[1]?.length ?? 0;
  return new Intl.NumberFormat("vi-VN", {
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
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "0 đ";
  if (Math.abs(amount) >= MILLION) return `${viBillionFormatter.format(amount / BILLION)} tỷ`;
  return `${viNumberFormatter.format(amount)} đ`;
};

/**
 * Màn Cấu Hình Hệ Thống (nhập liệu, danh mục): VND thô → "X,XXX tỷ" / "X,X triệu" / "X đ".
 * Luật tỷ của màn BOD không áp dụng ở đây (CEO 22/12).
 */
export const formatVndCompact = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined || Number.isNaN(amount)) return "0 đ";
  const abs = Math.abs(amount);
  if (abs >= BILLION) return `${viBillionFormatter.format(amount / BILLION)} tỷ`;
  if (abs >= MILLION) return `${viMoneyFormatter.format(amount / MILLION)} triệu`;
  return `${viNumberFormatter.format(amount)} đ`;
};

const viReadableFormatter = new Intl.NumberFormat("vi-VN", { maximumFractionDigits: 2 });

/** Chuỗi VND chuẩn → cách đọc nhanh dưới ô nhập "20,35 tỷ đồng" / "512 triệu đồng". Dưới 1 triệu trả null. */
export const formatVndReadable = (canonical: string | null | undefined): string | null => {
  const value = Number(canonical);
  if (!canonical || !Number.isFinite(value)) return null;
  const abs = Math.abs(value);
  const sign = value < 0 ? "−" : "";
  if (abs >= BILLION) return `${sign}${viReadableFormatter.format(abs / BILLION)} tỷ đồng`;
  if (abs >= MILLION) return `${sign}${viReadableFormatter.format(abs / MILLION)} triệu đồng`;
  return null;
};
