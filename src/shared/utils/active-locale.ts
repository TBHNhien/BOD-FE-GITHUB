/**
 * Ngôn ngữ đang hiển thị, cho các hàm thuần (định dạng số, câu viết cứng) không dùng được hook next-intl.
 * `ActiveLocaleSync` gán giá trị này trước khi cây giao diện render.
 */
let activeLocale = "vi";

export const setActiveLocale = (locale: string) => {
  activeLocale = locale;
};

export const getActiveLocale = () => activeLocale;

/** EN và 中 dùng dấu chấm thập phân, dấu phẩy hàng nghìn; VI giữ kiểu Việt Nam. */
export const getNumberLocale = () => (activeLocale === "vi" ? "vi-VN" : "en-US");

/** Đơn vị tiền theo ngôn ngữ: đứng ngay sau con số. */
export const MONEY_UNITS = {
  vi: { billion: " tỷ", million: " triệu", dong: " đ" },
  en: { billion: "B", million: "M", dong: " ₫" },
  "zh-CN": { billion: " 十亿", million: " 百万", dong: " ₫" },
} as const;

export const getMoneyUnits = () =>
  MONEY_UNITS[activeLocale as keyof typeof MONEY_UNITS] ?? MONEY_UNITS.vi;

/** Ký hiệu đồng ở cuối ô nhập tiền. */
export const getDongSymbol = () => getMoneyUnits().dong.trim();

const EN_MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

/** Nhãn tháng ngắn trên biểu đồ: `T1` · `Jan` · `1月`. */
export const formatMonthShort = (month: number | string) => {
  const value = Number(month);
  if (activeLocale === "en") return EN_MONTHS[value - 1] ?? String(month);
  return activeLocale === "zh-CN" ? `${value}月` : `T${value}`;
};
