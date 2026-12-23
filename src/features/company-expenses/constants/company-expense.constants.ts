import { CHART_PALETTE } from "@/shared/config/chart-palette";
import type { ExpenseCategorySeedCode } from "../types/company-expense.type";

export const EXPENSE_CATEGORY_SEED_CODES = [
  "PERSONNEL",
  "INFRASTRUCTURE_CLOUD",
  "EQUIPMENT_IOT",
  "OPERATIONS",
  "OTHER",
] as const satisfies readonly ExpenseCategorySeedCode[];

export const isExpenseCategorySeedCode = (value: string): value is ExpenseCategorySeedCode =>
  (EXPENSE_CATEGORY_SEED_CODES as readonly string[]).includes(value);

export const EXPENSE_CATEGORY_SEED_COLORS: Record<ExpenseCategorySeedCode, string> = {
  PERSONNEL: CHART_PALETTE[0],
  INFRASTRUCTURE_CLOUD: CHART_PALETTE[1],
  EQUIPMENT_IOT: CHART_PALETTE[3],
  OPERATIONS: CHART_PALETTE[2],
  OTHER: "var(--muted-foreground)",
};

export const EXPENSE_CATEGORY_COLORS = EXPENSE_CATEGORY_SEED_COLORS;

const FALLBACK_PALETTE = CHART_PALETTE;

export const resolveExpenseCategoryColor = (categoryId: number, categoryCode?: string): string => {
  if (categoryCode && isExpenseCategorySeedCode(categoryCode)) {
    return EXPENSE_CATEGORY_SEED_COLORS[categoryCode];
  }
  const index = Math.abs(categoryId) % FALLBACK_PALETTE.length;
  return FALLBACK_PALETTE[index] ?? FALLBACK_PALETTE[0];
};

/** Khoá `fieldTooltips.expense.*` theo mã nhóm; nhóm tự tạo dùng chung một giải thích. */
export const expenseTooltipKey = (
  categoryCode: string,
): ExpenseCategorySeedCode | "COMMISSION" | "custom" => {
  const code = categoryCode.toUpperCase();
  if (isExpenseCategorySeedCode(code)) return code;
  return code === "COMMISSION" || code === "HOA_HONG" ? "COMMISSION" : "custom";
};

export const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1));

/** 6 năm: năm sau → 4 năm trước, cho ô chọn năm. */
export const yearOptions = (): string[] => {
  const current = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => String(current + 1 - i));
};

export const toAmountNumber = (value: string | null | undefined): number =>
  value === null || value === undefined ? 0 : Number(value);
