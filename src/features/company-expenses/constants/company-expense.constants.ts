import type { ExpenseCategory } from "../types/company-expense.type";

/** Thứ tự cố định theo hợp đồng BE — màu biểu đồ gắn theo mã nên ổn định giữa các kỳ. */
export const EXPENSE_CATEGORIES: readonly ExpenseCategory[] = [
  "PERSONNEL",
  "INFRASTRUCTURE_CLOUD",
  "EQUIPMENT_IOT",
  "OPERATIONS",
  "OTHER",
];

export const isExpenseCategory = (value: string): value is ExpenseCategory =>
  (EXPENSE_CATEGORIES as readonly string[]).includes(value);

export const EXPENSE_CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  PERSONNEL: "var(--chart-1)",
  INFRASTRUCTURE_CLOUD: "var(--chart-3)",
  EQUIPMENT_IOT: "var(--chart-4)",
  OPERATIONS: "var(--chart-5)",
  OTHER: "var(--muted-foreground)",
};

export const MONTHS = Array.from({ length: 12 }, (_, i) => String(i + 1));

/** 6 năm: năm sau → 4 năm trước, cho ô chọn năm. */
export const yearOptions = (): string[] => {
  const current = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => String(current + 1 - i));
};

export const toAmountNumber = (value: string | null | undefined): number =>
  value === null || value === undefined ? 0 : Number(value);
