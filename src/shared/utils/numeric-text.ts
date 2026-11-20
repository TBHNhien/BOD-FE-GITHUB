/**
 * Ô nhập số theo chuẩn vi-VN: hiển thị `1.234.567,89` (`.` phân tách hàng nghìn, `,` thập phân),
 * giá trị chuẩn trao đổi với form/API là chuỗi `1234567.89` — không qua float.
 */

export interface NumericTextOptions {
  allowNegative?: boolean;
  /** 0 = chỉ số nguyên. */
  maxFractionDigits?: number;
  maxIntegerDigits?: number;
  grouping?: boolean;
}

const DEFAULTS: Required<NumericTextOptions> = {
  allowNegative: false,
  maxFractionDigits: 0,
  maxIntegerDigits: 17,
  grouping: true,
};

/** Option truyền `undefined` (prop không khai báo) giữ giá trị mặc định thay vì ghi đè. */
const resolve = (options: NumericTextOptions = {}): Required<NumericTextOptions> => ({
  allowNegative: options.allowNegative ?? DEFAULTS.allowNegative,
  maxFractionDigits: options.maxFractionDigits ?? DEFAULTS.maxFractionDigits,
  maxIntegerDigits: options.maxIntegerDigits ?? DEFAULTS.maxIntegerDigits,
  grouping: options.grouping ?? DEFAULTS.grouping,
});

/** Bỏ số 0 thừa ở đầu phần nguyên: `000111` → `111`, `00` → `0`. */
const trimLeadingZeros = (digits: string): string => digits.replace(/^0+(?=\d)/, "");

/**
 * Chuỗi người dùng đang gõ (định dạng hiển thị) → giá trị chuẩn.
 * Có thể còn trạng thái dở dang khi đang gõ: `-` hoặc `12.` (đã gõ dấu thập phân).
 */
export const normalizeTypedNumber = (text: string, options?: NumericTextOptions): string => {
  const opts = resolve(options);
  const negative = opts.allowNegative && text.includes("-");
  const commaIndex = opts.maxFractionDigits > 0 ? text.indexOf(",") : -1;
  const integerText = commaIndex >= 0 ? text.slice(0, commaIndex) : text;
  const fractionText = commaIndex >= 0 ? text.slice(commaIndex + 1) : "";

  let integer = trimLeadingZeros(integerText.replace(/\D/g, "")).slice(0, opts.maxIntegerDigits);
  const fraction = fractionText.replace(/\D/g, "").slice(0, opts.maxFractionDigits);
  if (commaIndex >= 0 && integer.length === 0) integer = "0";

  const sign = negative ? "-" : "";
  if (commaIndex >= 0) return `${sign}${integer}.${fraction}`;
  return `${sign}${integer}`;
};

/** Giá trị chuẩn → chuỗi hiển thị vi-VN. Giữ nguyên trạng thái dở dang (`12.` → `12,`). */
export const formatNumericText = (canonical: string, options?: NumericTextOptions): string => {
  const opts = resolve(options);
  if (!canonical) return "";
  const negative = canonical.startsWith("-");
  const body = negative ? canonical.slice(1) : canonical;
  const [integer = "", fraction] = body.split(".");
  const grouped = opts.grouping ? integer.replace(/\B(?=(\d{3})+(?!\d))/g, ".") : integer;
  return `${negative ? "-" : ""}${grouped}${fraction === undefined ? "" : `,${fraction}`}`;
};

/** Bỏ trạng thái dở dang khi rời ô: `12.` → `12`, `-` → ``, `1.50` → `1.5`, `-0` → `0`. */
export const finalizeNumericText = (canonical: string): string => {
  if (canonical === "-" || canonical === "") return "";
  let value = canonical;
  if (value.includes(".")) value = value.replace(/0+$/, "").replace(/\.$/, "");
  if (/^-0$/.test(value)) return "0";
  return value;
};

/**
 * Nội dung dán từ nơi khác (Excel, email…) có thể dùng định dạng khác:
 * `1.000.000 đ`, `1,000,000.50`, `1 000 000`, `20,35`. Dấu nào xuất hiện sau cùng
 * và chỉ một lần được coi là dấu thập phân, trừ khi phía sau đúng 3 chữ số kiểu phân tách nghìn.
 */
export const parsePastedNumber = (text: string, options?: NumericTextOptions): string => {
  const opts = resolve(options);
  const cleaned = text.replace(/[^\d.,-]/g, "");
  const negative = opts.allowNegative && cleaned.startsWith("-");
  const body = cleaned.replace(/-/g, "");
  const lastDot = body.lastIndexOf(".");
  const lastComma = body.lastIndexOf(",");
  const decimalIndex = (() => {
    if (lastDot >= 0 && lastComma >= 0) return Math.max(lastDot, lastComma);
    const index = Math.max(lastDot, lastComma);
    if (index < 0) return -1;
    const separator = body[index];
    const occurrences = body.split(separator).length - 1;
    const digitsAfter = body.length - index - 1;
    return occurrences === 1 && digitsAfter !== 3 ? index : -1;
  })();

  const integer = (decimalIndex >= 0 ? body.slice(0, decimalIndex) : body).replace(/\D/g, "");
  const fraction = decimalIndex >= 0 ? body.slice(decimalIndex + 1).replace(/\D/g, "") : "";
  const typed = `${negative ? "-" : ""}${integer}${fraction ? `,${fraction}` : ""}`;
  return finalizeNumericText(normalizeTypedNumber(typed, opts));
};

/** Số ký tự "có nghĩa" (chữ số, dấu thập phân, dấu âm) đứng trước vị trí con trỏ. */
export const countSignificantBefore = (text: string, caret: number): number =>
  text.slice(0, caret).replace(/[^\d,-]/g, "").length;

/** Vị trí con trỏ trong chuỗi mới sao cho đứng sau đúng `count` ký tự có nghĩa. */
export const caretAfterSignificant = (text: string, count: number): number => {
  if (count <= 0) return 0;
  let seen = 0;
  for (let index = 0; index < text.length; index += 1) {
    if (/[\d,-]/.test(text[index] ?? "")) seen += 1;
    if (seen === count) return index + 1;
  }
  return text.length;
};

/** Chuỗi chuẩn → number cho các ô số thường (không phải tiền). Rỗng/dở dang → null. */
export const numericTextToNumber = (canonical: string): number | null => {
  const finalized = finalizeNumericText(canonical);
  if (!finalized) return null;
  const value = Number(finalized);
  return Number.isFinite(value) ? value : null;
};

/** number → chuỗi chuẩn (không ký hiệu khoa học cho giá trị thường gặp). */
export const numberToNumericText = (value: number | null | undefined): string => {
  if (value === null || value === undefined || !Number.isFinite(value)) return "";
  return finalizeNumericText(String(value));
};
