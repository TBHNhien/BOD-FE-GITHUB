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
