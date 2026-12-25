import { MONTHS } from "../constants/company-expense.constants";
import type {
  CompanyExpenseCategory,
  CompanyExpenseRecord,
  CompanyExpenseUpsertPayload,
} from "../types/company-expense.type";
import { isCommissionCategory } from "./commission-category";

export type ExpenseGridCellKey = `${number}:${string}`;

export interface ExpenseGridRowMeta {
  categoryId: number;
  categoryCode: string;
  categoryName: string;
  categoryIsActive: boolean;
  categoryIsDeleted: boolean;
}

export interface ExpenseGridCell extends ExpenseGridRowMeta {
  key: ExpenseGridCellKey;
  month: number;
  recordId: number | null;
  amount: string;
  notes: string;
}

export const cellKey = (categoryId: number, month: number): ExpenseGridCellKey =>
  `${categoryId}:${month}`;

export const periodStartFor = (year: number, month: number): string =>
  `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-01`;

/** Chuẩn hoá số tiền BE → chuỗi nhập gọn (`12000000.00` → `12000000`). */
export const normalizeAmountInput = (amount: string | null): string =>
  amount === null ? "" : amount.replace(/\.0+$/, "");

const toRowMeta = (
  category: Pick<CompanyExpenseCategory, "id" | "code" | "name" | "isActive"> & {
    isDeleted?: boolean;
  },
): ExpenseGridRowMeta => ({
  categoryId: category.id,
  categoryCode: category.code,
  categoryName: category.name,
  categoryIsActive: category.isActive,
  categoryIsDeleted: category.isDeleted ?? false,
});

const toRowMetaFromRecord = (record: CompanyExpenseRecord): ExpenseGridRowMeta => ({
  categoryId: record.categoryId,
  categoryCode: record.categoryCode,
  categoryName: record.categoryName,
  categoryIsActive: record.categoryIsActive,
  categoryIsDeleted: record.categoryIsDeleted,
});

export const buildYearGridCells = (
  year: number,
  categories: readonly CompanyExpenseCategory[],
  records: readonly CompanyExpenseRecord[],
): { rows: ExpenseGridRowMeta[]; cells: Record<ExpenseGridCellKey, ExpenseGridCell> } => {
  const byKey = new Map<ExpenseGridCellKey, CompanyExpenseRecord>();
  for (const record of records) {
    if (record.periodType !== "MONTH") continue;
    if (isCommissionCategory({ code: record.categoryCode, name: record.categoryName })) continue;
    const [recordYear, recordMonth] = record.periodStart.split("-");
    if (Number(recordYear) !== year) continue;
    const month = Number(recordMonth);
    if (!Number.isInteger(month) || month < 1 || month > 12) continue;
    byKey.set(cellKey(record.categoryId, month), record);
  }

  const activeIds = new Set(categories.map((c) => c.id));
  const rows: ExpenseGridRowMeta[] = categories
    .filter((c) => !isCommissionCategory(c))
    .map((c) => toRowMeta(c));

  const historyById = new Map<number, ExpenseGridRowMeta>();
  for (const record of byKey.values()) {
    if (activeIds.has(record.categoryId) || historyById.has(record.categoryId)) continue;
    // Nhóm đã xoá / ngừng dùng chỉ còn hiện khi vẫn có tiền, để tổng tháng không bị hụt.
    const isRetired = record.categoryIsDeleted || !record.categoryIsActive;
    if (isRetired && !Number(record.amount)) continue;
    historyById.set(record.categoryId, toRowMetaFromRecord(record));
  }
  rows.push(...historyById.values());

  const cells = {} as Record<ExpenseGridCellKey, ExpenseGridCell>;
  for (const row of rows) {
    for (const monthText of MONTHS) {
      const month = Number(monthText);
      const key = cellKey(row.categoryId, month);
      const record = byKey.get(key);
      cells[key] = {
        ...row,
        key,
        month,
        recordId: record?.id ?? null,
        amount: normalizeAmountInput(record?.amount ?? null),
        notes: record?.notes ?? "",
      };
    }
  }
  return { rows, cells };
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
  categoryId: cell.categoryId,
  amount: cell.amount === "" ? null : Number(cell.amount),
  notes: cell.notes.trim() || null,
});

export const otherNeedsNotes = (cell: ExpenseGridCell): boolean =>
  cell.categoryCode === "OTHER" &&
  cell.amount !== "" &&
  Number(cell.amount) > 0 &&
  !cell.notes.trim();
