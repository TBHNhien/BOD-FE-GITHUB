const BILLION = 1_000_000_000n;

type VndRaw = string | number | null | undefined;

const vndText = (raw: VndRaw): string | null => {
  if (raw === null || raw === undefined) return null;
  if (typeof raw === "number") return Number.isFinite(raw) ? String(raw) : null;
  return typeof raw === "string" ? raw : null;
};

const toWholeVnd = (raw: VndRaw): bigint | null => {
  const text = vndText(raw);
  if (!text || text.trim().length === 0) return null;
  const trimmed = text.trim();
  const negative = trimmed.startsWith("-");
  const whole = trimmed.replace("-", "").split(".")[0] ?? "";
  if (!/^\d+$/.test(whole)) return null;
  const value = BigInt(whole);
  return negative ? -value : value;
};

/** Tỷ VNĐ (tối đa 2 số lẻ) → chuỗi decimal đơn vị đồng, không nhân float. */
export const billionToVndString = (billion: number): string => {
  if (!Number.isFinite(billion)) return "0.00";
  const negative = billion < 0;
  const cents = Math.round(Math.abs(billion) * 100);
  const vnd = BigInt(cents) * 10_000_000n;
  return `${negative ? "-" : ""}${vnd.toString()}.00`;
};

/** Chuỗi decimal đồng → số tỷ, chính xác tới 0,1 tỷ để hiển thị. */
export const vndStringToBillion = (raw: VndRaw): number | null => {
  const whole = toWholeVnd(raw);
  if (whole === null) return null;
  const negative = whole < 0n;
  const abs = negative ? -whole : whole;
  const billions = abs / BILLION;
  const remainder = abs % BILLION;
  const tenths = (remainder * 10n) / BILLION;
  const value = Number(billions) + Number(tenths) / 10;
  return negative ? -value : value;
};

export const subtractVndStrings = (left: string, right: string): string => {
  const diff = (toWholeVnd(left) ?? 0n) - (toWholeVnd(right) ?? 0n);
  const negative = diff < 0n;
  const abs = negative ? -diff : diff;
  return `${negative ? "-" : ""}${abs.toString()}.00`;
};

/** Phần trăm 1 số lẻ. Null khi mẫu số bằng 0. */
export const vndRatioPercent = (part: string, total: string): number | null => {
  const denominator = toWholeVnd(total);
  const numerator = toWholeVnd(part);
  if (denominator === null || numerator === null || denominator === 0n) return null;
  const scaled = (numerator * 1000n) / denominator;
  return Number(scaled) / 10;
};
