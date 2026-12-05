/** Số thập phân dạng chuỗi — chuyển đơn vị không qua float để không mất độ chính xác. */

const DECIMAL_PATTERN = /^(-)?(\d*)(?:[.,](\d*))?$/;

export interface DecimalParts {
  negative: boolean;
  integer: string;
  fraction: string;
}

type DecimalRaw = string | number | null | undefined;

const decimalText = (raw: DecimalRaw): string => {
  if (typeof raw === "number") return Number.isFinite(raw) ? String(raw) : "";
  return typeof raw === "string" ? raw : "";
};

/** Nhận cả dấu `.` và `,` làm dấu thập phân; không chấp nhận dấu phân cách hàng nghìn. */
export const parseDecimalString = (raw: DecimalRaw): DecimalParts | null => {
  const trimmed = decimalText(raw).trim();
  const match = DECIMAL_PATTERN.exec(trimmed);
  if (!match) return null;
  const integerDigits = match[2] ?? "";
  const fractionDigits = match[3] ?? "";
  if (integerDigits.length === 0 && fractionDigits.length === 0) return null;

  const integer = integerDigits.replace(/^0+(?=\d)/, "") || "0";
  const fraction = fractionDigits.replace(/0+$/, "");
  const isZero = /^0*$/.test(integer) && fraction.length === 0;
  return { negative: Boolean(match[1]) && !isZero, integer, fraction };
};

export const formatDecimalParts = ({ negative, integer, fraction }: DecimalParts): string =>
  `${negative ? "-" : ""}${integer}${fraction.length > 0 ? `.${fraction}` : ""}`;

/** Dời dấu thập phân `places` chữ số: dương là nhân 10^n, âm là chia 10^n. */
export const shiftDecimalString = (raw: DecimalRaw, places: number): string | null => {
  const parts = parseDecimalString(raw);
  if (!parts) return null;
  if (places === 0) return formatDecimalParts(parts);

  const digits = `${parts.integer}${parts.fraction}`;
  const pointIndex = parts.integer.length + places;
  const padded =
    pointIndex <= 0 ? `${"0".repeat(1 - pointIndex)}${digits}` : digits.padEnd(pointIndex, "0");
  const splitAt = Math.max(pointIndex, 1);

  return formatDecimalParts({
    negative: parts.negative,
    integer: padded.slice(0, splitAt).replace(/^0+(?=\d)/, "") || "0",
    fraction: padded.slice(splitAt).replace(/0+$/, ""),
  });
};
