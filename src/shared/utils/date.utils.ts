import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";

dayjs.extend(customParseFormat);

export const URL_DATE_FORMAT = "YYYY-MM-DD";
export const DISPLAY_DATE_FORMAT = "DD/MM/YYYY";

export const toUrlDate = (value: Date | string | null | undefined): string | null => {
  if (!value) return null;
  const parsed = dayjs(value);
  if (!parsed.isValid()) return null;
  return parsed.format(URL_DATE_FORMAT);
};

export const fromUrlDate = (raw: string | null | undefined): string | null => {
  if (!raw) return null;
  const iso = dayjs(raw, URL_DATE_FORMAT, true);
  if (iso.isValid()) return iso.format(URL_DATE_FORMAT);

  const legacy = dayjs(raw, DISPLAY_DATE_FORMAT, true);
  if (legacy.isValid()) return legacy.format(URL_DATE_FORMAT);

  return null;
};

export const formatDisplayDate = (
  value: string | Date | null | undefined,
  fallback = "—",
): string => {
  if (!value) return fallback;
  const parsed = dayjs(value);
  return parsed.isValid() ? parsed.format(DISPLAY_DATE_FORMAT) : fallback;
};

export const BUSINESS_TIME_ZONE = "Asia/Ho_Chi_Minh";

const businessDateTimeParts = new Intl.DateTimeFormat("en-GB", {
  timeZone: BUSINESS_TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

const partsOf = (date: Date): Record<string, string> =>
  Object.fromEntries(
    businessDateTimeParts.formatToParts(date).map((part) => [part.type, part.value]),
  );

const HAS_ZONE = /(Z|[+-]\d{2}:?\d{2})$/i;

/** Timestamp BE lưu UTC; chuỗi không ghi múi giờ được hiểu là UTC. */
export const parseApiTimestamp = (value: string | Date): Date =>
  value instanceof Date ? value : new Date(HAS_ZONE.test(value) ? value : `${value}Z`);

/** Timestamp từ API → `DD/MM/YYYY HH:mm` theo giờ Việt Nam, không phụ thuộc múi giờ máy. */
export const formatDisplayDateTime = (
  value: string | Date | null | undefined,
  fallback = "—",
): string => {
  if (!value) return fallback;
  const date = parseApiTimestamp(value);
  if (Number.isNaN(date.getTime())) return fallback;
  const p = partsOf(date);
  return `${p.day}/${p.month}/${p.year} ${p.hour}:${p.minute}`;
};

/** Timestamp từ API → `YYYY-MM-DD` theo giờ Việt Nam (khớp cách BE chuẩn hóa ngày). */
export const toBusinessDate = (value: string | Date | null | undefined): string => {
  if (!value) return "";
  const date = parseApiTimestamp(value);
  if (Number.isNaN(date.getTime())) return "";
  const p = partsOf(date);
  return `${p.year}-${p.month}-${p.day}`;
};

/** Ngày hiện tại (`YYYY-MM-DD`) theo giờ Việt Nam. */
export const todayInBusinessZone = (now: Date = new Date()): string => {
  const p = partsOf(now);
  return `${p.year}-${p.month}-${p.day}`;
};
