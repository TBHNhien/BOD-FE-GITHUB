/** Mã định dạng có sẵn của Excel hay gặp (file chỉ lưu số id, không lưu chuỗi định dạng). */
const BUILT_IN_FORMATS: Record<number, string> = {
  1: "0",
  2: "0.00",
  3: "#,##0",
  4: "#,##0.00",
  9: "0%",
  10: "0.00%",
  37: "#,##0",
  38: "#,##0",
  39: "#,##0.00",
  40: "#,##0.00",
  41: "#,##0",
  42: "#,##0",
  43: "#,##0.00",
  44: "#,##0.00",
};

export interface ExcelCell {
  value: string | number | boolean | Date | null;
  formatId?: number;
  format?: string;
}

/** Ngày trong Excel không có múi giờ, thư viện đọc ra giờ UTC nên phải hiện đúng theo UTC. */
const formatExcelDate = (date: Date): string => {
  const pad = (value: number) => String(value).padStart(2, "0");
  const day = `${pad(date.getUTCDate())}/${pad(date.getUTCMonth() + 1)}/${date.getUTCFullYear()}`;
  const hasTime = date.getUTCHours() + date.getUTCMinutes() > 0;
  return hasTime ? `${day} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}` : day;
};

/** Theo đúng định dạng của ô: chỉ tách hàng nghìn khi ô có tách, để năm 2026 không thành 2.026. */
export const formatExcelCell = (cell: ExcelCell | null | undefined, locale: string): string => {
  const value = cell?.value;
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return formatExcelDate(value);
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  if (typeof value === "string") return value;

  const code = cell?.format ?? BUILT_IN_FORMATS[cell?.formatId ?? 0] ?? "";
  // Phần đầu là định dạng số dương; bỏ chữ trong ngoặc kép, ngoặc vuông để không đếm nhầm.
  const pattern = code.split(";")[0]!.replace(/"[^"]*"|\[[^\]]*\]|\\./g, "");
  const decimals = /\.([0#?]+)/.exec(pattern)?.[1];
  const hasPattern = /[0#]/.test(pattern);
  return new Intl.NumberFormat(locale, {
    style: pattern.includes("%") ? "percent" : "decimal",
    useGrouping: /[#0],[#0]/.test(pattern),
    minimumFractionDigits: decimals?.replace(/[^0]/g, "").length ?? 0,
    maximumFractionDigits: hasPattern ? (decimals?.length ?? 0) : 10,
  }).format(value);
};

type CellRange = [[number, number], [number, number]];

/**
 * Ô gộp: ô góc trên trái (`spans`) giữ nội dung và trải rộng, các ô còn lại (`covered`) không vẽ.
 * Thư viện trả dòng, cột đếm từ 1; khóa kết quả `dòng:cột` đếm từ 0.
 */
export const layoutMergedCells = (
  ranges: readonly CellRange[],
  rowCount: number,
  columnCount: number,
) => {
  const spans = new Map<string, { rowSpan: number; colSpan: number }>();
  const covered = new Set<string>();
  ranges.forEach(([[firstRow, firstColumn], [lastRow, lastColumn]]) => {
    const top = firstRow - 1;
    const left = firstColumn - 1;
    const bottom = Math.min(lastRow, rowCount);
    const right = Math.min(lastColumn, columnCount);
    spans.set(`${top}:${left}`, { rowSpan: bottom - top, colSpan: right - left });
    for (let row = top; row < bottom; row += 1) {
      for (let column = left; column < right; column += 1) {
        if (row !== top || column !== left) covered.add(`${row}:${column}`);
      }
    }
  });
  return { spans, covered };
};
