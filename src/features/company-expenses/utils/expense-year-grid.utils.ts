import { EXPENSE_CATEGORIES, MONTHS } from "../constants/company-expense.constants";
import type {
  CompanyExpenseRecord,
  CompanyExpenseUpsertPayload,
  ExpenseCategory,
} from "../types/company-expense.type";

export type ExpenseGridCellKey = `${ExpenseCategory}:${string}`;

export interface ExpenseGridCell {
  key: ExpenseGridCellKey;
  category: ExpenseCategory;
  month: number;
  recordId: number | null;
  amount: string;
  notes: string;
}

export const cellKey = (category: ExpenseCategory, month: number): ExpenseGridCellKey =>
  `${category}:${month}`;

export const periodStartFor = (year: number, month: number): string =>
  `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-01`;

/** Chuẩn hoá số tiền BE → chuỗi nhập gọn (`12000000.00` → `12000000`). */
export const normalizeAmountInput = (amount: string | null): string =>
  amount === null ? "" : amount.replace(/\.0+$/, "");

/** Dựng 5×12 ô từ bản ghi tháng của năm; ô thiếu = chưa nhập. */
export const buildYearGridCells = (
  year: number,
  records: readonly CompanyExpenseRecord[],
): Record<ExpenseGridCellKey, ExpenseGridCell> => {
  const byKey = new Map<ExpenseGridCellKey, CompanyExpenseRecord>();
  for (const record of records) {
    if (record.periodType !== "MONTH") continue;
    const [recordYear, recordMonth] = record.periodStart.split("-");
    if (Number(recordYear) !== year) continue;
    const month = Number(recordMonth);
    if (!Number.isInteger(month) || month < 1 || month > 12) continue;
    byKey.set(cellKey(record.category, month), record);
  }

  const cells = {} as Record<ExpenseGridCellKey, ExpenseGridCell>;
  for (const category of EXPENSE_CATEGORIES) {
    for (const monthText of MONTHS) {
      const month = Number(monthText);
      const key = cellKey(category, month);
      const record = byKey.get(key);
      cells[key] = {
        key,
        category,
        month,
        recordId: record?.id ?? null,
        amount: normalizeAmountInput(record?.amount ?? null),
        notes: record?.notes ?? "",
      };
    }
  }
  return cells;
};

export const sumAmountStrings = (values: readonly string[]): number =>
  values.reduce((sum, value) => sum + (value === "" ? 0 : Number(value) || 0), 0);

export const isCellDirty = (draft: ExpenseGridCell, baseline: ExpenseGridCell): boolean =>
  draft.amount !== baseline.amount || draft.notes !== baseline.notes;

export const toMonthUpsert = (
  year: number,
  cell: ExpenseGridCell,
): CompanyExpenseUpsertPayload => ({
  periodType: "MONTH",
  periodStart: periodStartFor(year, cell.month),
  category: cell.category,
  amount: cell.amount === "" ? null : Number(cell.amount),
  notes: cell.notes.trim() || null,
});

/** Nhóm “Khác” có số tiền > 0 bắt buộc ghi chú (khớp schema form đơn). */
export const otherNeedsNotes = (cell: ExpenseGridCell): boolean =>
  cell.category === "OTHER" && cell.amount !== "" && Number(cell.amount) > 0 && !cell.notes.trim();
