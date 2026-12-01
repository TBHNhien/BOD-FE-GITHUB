export type ExpensePeriodType = "MONTH" | "YEAR";

export type ExpenseCategory =
  "PERSONNEL" | "INFRASTRUCTURE_CLOUD" | "EQUIPMENT_IOT" | "OPERATIONS" | "OTHER";

export interface CompanyExpenseRecord {
  id: number;
  periodType: ExpensePeriodType;
  /** `YYYY-MM-DD` — ngày đầu tháng (MONTH) hoặc 01/01 (YEAR). */
  periodStart: string;
  category: ExpenseCategory;
  /** Chuỗi thập phân; `null` = chưa nhập, `"0.00"` = đã xác nhận không phát sinh. */
  amount: string | null;
  currency: string;
  notes: string | null;
  creatorId: number | null;
  createdAt: string | null;
  lastModifierId: number | null;
  lastModifiedAt: string | null;
}

export interface CompanyExpenseListResult {
  items: CompanyExpenseRecord[];
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
}

/** Bộ lọc dùng chung cho bảng và tổng hợp. */
export interface CompanyExpenseFilter {
  year?: number;
  quarter?: number;
  month?: number;
  periodType?: ExpensePeriodType;
  category?: ExpenseCategory;
  search?: string;
}

export interface CompanyExpenseListParams extends CompanyExpenseFilter {
  page: number;
  pageSize: number;
}

export interface CompanyExpenseUpsertPayload {
  periodType: ExpensePeriodType;
  periodStart: string;
  category: ExpenseCategory;
  amount: number | null;
  notes: string | null;
}

export interface ExpenseTotals {
  totalAmount: string | null;
  monthlyAmount: string | null;
  annualAmount: string | null;
  entryCount: number;
  recordedCount: number;
  unrecordedCount: number;
}

export interface CompanyExpenseSummary {
  currency: string;
  totals: ExpenseTotals;
  byCategory: { category: ExpenseCategory; totals: ExpenseTotals; sharePercent: number | null }[];
  monthlyTrend: { periodStart: string; totals: ExpenseTotals }[];
  yearlyTrend: { periodStart: string; totals: ExpenseTotals }[];
}
