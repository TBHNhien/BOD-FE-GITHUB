import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

/** Chi phí AI tính theo USD (đơn vị nhà cung cấp tính phí) — hiển thị `$7.640`. */
export const formatUsd = (value: number | null | undefined): string => {
  if (value === null || value === undefined || Number.isNaN(value)) return "$0";
  return `$${formatNumber(Math.round(value))}`;
};

export const formatPercent = (value: number | null | undefined): string =>
  `${formatDecimal(value ?? 0)}%`;

export const formatWholePercent = (value: number | null | undefined): string =>
  `${formatNumber(Math.round(value ?? 0))}%`;

/** Thay đổi so với kỳ trước (%), `null` khi kỳ trước không có dữ liệu. */
export const percentChange = (current: number, previous: number): number | null =>
  previous > 0 ? ((current - previous) / previous) * 100 : null;

/** `2026-11-05` → `05/11`. */
export const formatDayMonth = (isoDate: string): string => {
  const [, month, day] = isoDate.split("-");
  return `${day}/${month}`;
};

/** `2026-11-01` → `01/11/2026`. */
export const formatIsoDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
};

/** `2026-11-20T09:12:00+07:00` → `20/11 09:12`. */
export const formatAlertTime = (isoDateTime: string): string => {
  const [date, time = ""] = isoDateTime.split("T");
  return `${formatDayMonth(date)} ${time.slice(0, 5)}`;
};
