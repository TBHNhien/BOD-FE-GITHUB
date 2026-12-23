import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { MONTH_PATTERN } from "../constants/data-entry.constants";

/** Tháng gần nhất đã kết thúc (VD hôm nay 03/12/2026 → `2026-11`). */
export const getDefaultEntryMonth = (now: Date = new Date()): string => {
  const today = todayInBusinessZone(now);
  const year = Number(today.slice(0, 4));
  const month = Number(today.slice(5, 7));
  if (month === 1) return `${year - 1}-12`;
  return `${year}-${String(month - 1).padStart(2, "0")}`;
};

/** Tháng hiện tại (`YYYY-MM`) theo múi giờ Việt Nam. */
export const getCurrentBusinessMonth = (now: Date = new Date()): string =>
  todayInBusinessZone(now).slice(0, 7);

export const normalizeEntryMonth = (raw: string | null | undefined): string =>
  raw && MONTH_PATTERN.test(raw) ? raw : getDefaultEntryMonth();

export const parseYearMonth = (ym: string): { year: number; month: number } => {
  const [y, m] = ym.split("-");
  return { year: Number(y), month: Number(m) };
};

export const shiftYearMonth = (ym: string, deltaMonths: number): string => {
  const { year, month } = parseYearMonth(ym);
  const total = year * 12 + (month - 1) + deltaMonths;
  const nextYear = Math.floor(total / 12);
  const nextMonth = (((total % 12) + 12) % 12) + 1;
  return `${String(nextYear).padStart(4, "0")}-${String(nextMonth).padStart(2, "0")}`;
};

export const toPeriodStart = (ym: string): string => `${ym}-01`;

export const toMonthEndDate = (ym: string): string => {
  const { year, month } = parseYearMonth(ym);
  const lastDay = new Date(year, month, 0).getDate();
  return `${ym}-${String(lastDay).padStart(2, "0")}`;
};

export const formatShortMonthLabel = (ym: string): string => {
  const { year, month } = parseYearMonth(ym);
  return `${month}/${year}`;
};

/** Chuỗi số chuẩn từ RHF (`""` → `null`, `"0"` → `0`, `"1250"` → `1250`). */
export const canonicalToNullableNumber = (raw: string): number | null => {
  const trimmed = raw.trim();
  if (trimmed === "") return null;
  const num = Number(trimmed);
  return Number.isFinite(num) ? num : null;
};

/** Số hoặc `null` → chuỗi cho RHF (`null` → `""`, `0` → `"0"`). */
export const nullableNumberToCanonical = (value: number | null | undefined): string => {
  if (value === null || value === undefined || !Number.isFinite(value)) return "";
  return String(value);
};

/** Cộng các giá trị không null; nếu toàn bộ đều null thì trả `null`. */
export const sumNullable = (values: readonly (number | null)[]): number | null => {
  let hasAny = false;
  let total = 0;
  for (const v of values) {
    if (v !== null && Number.isFinite(v)) {
      hasAny = true;
      total += v;
    }
  }
  return hasAny ? total : null;
};

/** Xem trước tổng quân số trên form = Hiện hữu + Tuyển mới; số lưu và hiển thị do BE tính. */
export const previewHeadcount = (existing: number | null, hires: number | null): number | null =>
  existing === null ? null : existing + (hires ?? 0);

/** Giờ lưu ngắn `HH:mm` theo múi giờ Việt Nam. */
export const formatSavedTime = (iso: string | null): string | null => {
  if (!iso) return null;
  const date = new Date(/(Z|[+-]\d\d:?\d\d)$/.test(iso) ? iso : `${iso}Z`);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date);
};

/** Đếm chênh lệch số ngày giữa 2 ngày ISO `YYYY-MM-DD` (`b - a`). */
export const diffCalendarDays = (fromIso: string, toIso: string): number => {
  const from = Date.UTC(
    Number(fromIso.slice(0, 4)),
    Number(fromIso.slice(5, 7)) - 1,
    Number(fromIso.slice(8, 10)),
  );
  const to = Date.UTC(
    Number(toIso.slice(0, 4)),
    Number(toIso.slice(5, 7)) - 1,
    Number(toIso.slice(8, 10)),
  );
  return Math.round((to - from) / 86_400_000);
};
