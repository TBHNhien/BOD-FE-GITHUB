/** Shared month helpers for province-year batch forms. */

export const DX_MONTHS = [
  "01",
  "02",
  "03",
  "04",
  "05",
  "06",
  "07",
  "08",
  "09",
  "10",
  "11",
  "12",
] as const;

export const dxPeriodStart = (year: number, month: number): string =>
  `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-01`;

export const normalizeDxAmount = (amount: number | null | undefined): string => {
  if (amount === null || amount === undefined) return "";
  const text = String(amount);
  return text.replace(/\.0+$/, "");
};
