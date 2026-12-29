import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatDecimal, formatNumber, formatVndCompact } from "@/shared/utils/format.utils";
import type { GenUiValueFormat } from "./genui.schema";
import { getNumberLocale } from "@/shared/utils/active-locale";

const isVnd = ({ format, currency }: GenUiValueFormat) =>
  (format === "currency" || Boolean(currency)) && (currency ?? "VND").toUpperCase() === "VND";

/**
 * Presentation only: formats a number the agent already computed (currency in tỷ/triệu for VND).
 * A `unit` means the agent already scaled the number (e.g. 1.85 "tỷ VND"), so no currency symbol is added.
 */
export const formatGenUiValue = (value: number, fmt: GenUiValueFormat, compact = false): string => {
  let text: string;
  if (fmt.unit && fmt.format !== "percent") {
    text = formatNumber(Math.round(value * 100) / 100);
  } else if (fmt.format === "percent") {
    text = `${formatDecimal(value)}%`;
  } else if (isVnd(fmt)) {
    text = formatVndCompact(value);
  } else if (fmt.format === "currency" || fmt.currency) {
    try {
      text = new Intl.NumberFormat(getNumberLocale(), {
        style: "currency",
        currency: (fmt.currency ?? "USD").toUpperCase(),
        notation: compact ? "compact" : "standard",
        maximumFractionDigits: 2,
      }).format(value);
    } catch {
      text = `${formatNumber(value)} ${fmt.currency ?? ""}`.trim();
    }
  } else if (compact && Math.abs(value) >= 10_000) {
    text = new Intl.NumberFormat(getNumberLocale(), {
      notation: "compact",
      maximumFractionDigits: 1,
    }).format(value);
  } else {
    text = formatNumber(Math.round(value * 100) / 100);
  }
  return fmt.unit ? `${text} ${fmt.unit}` : text;
};

export const formatGenUiDelta = (delta: number, kind: "percent" | "number" = "percent") => {
  const sign = delta >= 0 ? "+" : "−";
  const magnitude =
    kind === "percent" ? `${formatDecimal(Math.abs(delta))}%` : formatNumber(Math.abs(delta));
  return `${sign}${magnitude}`;
};

/** ISO dates/times in the user's display format; free text stays as written. */
export const formatGenUiWhen = (text: string) => {
  if (/^\d{4}-\d{2}-\d{2}T/.test(text)) return formatDisplayDateTime(text, text);
  if (/^\d{4}-\d{2}-\d{2}$/.test(text)) return formatDisplayDate(text, text);
  return text;
};

/** Renders any scalar a table/compare cell may hold. */
export const formatGenUiCell = (
  value: string | number | boolean | null | undefined,
  type: string | undefined,
  currency: string | undefined,
  labels: { yes: string; no: string },
): string => {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? labels.yes : labels.no;
  if (typeof value === "number") {
    if (type === "currency") return formatGenUiValue(value, { format: "currency", currency });
    if (type === "percent") return formatGenUiValue(value, { format: "percent" });
    return formatGenUiValue(value, {});
  }
  if (type === "date") return formatGenUiWhen(value);
  return value;
};
