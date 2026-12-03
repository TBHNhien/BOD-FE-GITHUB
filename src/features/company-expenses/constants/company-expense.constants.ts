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
  PERSONNEL: "var(--chart-1)",
  INFRASTRUCTURE_CLOUD: "var(--chart-3)",
  EQUIPMENT_IOT: "var(--chart-4)",
  OPERATIONS: "var(--chart-5)",
  OTHER: "var(--muted-foreground)",
};

export const EXPENSE_CATEGORY_COLORS = EXPENSE_CATEGORY_SEED_COLORS;

const FALLBACK_PALETTE = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
  "var(--muted-foreground)",
] as const;

export const resolveExpenseCategoryColor = (categoryId: number, categoryCode?: string): string => {
  if (categoryCode && isExpenseCategorySeedCode(categoryCode)) {
    return EXPENSE_CATEGORY_SEED_COLORS[categoryCode];
  }
  const index = Math.abs(categoryId) % FALLBACK_PALETTE.length;
  return FALLBACK_PALETTE[index] ?? FALLBACK_PALETTE[0];
};

export const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1));

/** 6 năm: năm sau → 4 năm trước, cho ô chọn năm. */
export const yearOptions = (): string[] => {
  const current = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => String(current + 1 - i));
};

export const toAmountNumber = (value: string | null | undefined): number =>
  value === null || value === undefined ? 0 : Number(value);
