export type ExpensePeriodType = "MONTH" | "YEAR";

export type ExpenseCategorySeedCode =
  "PERSONNEL" | "INFRASTRUCTURE_CLOUD" | "EQUIPMENT_IOT" | "OPERATIONS" | "OTHER";

export interface CompanyExpenseCategoryRef {
  categoryId: number;
  categoryCode: string;
  categoryName: string;
  categoryIsActive: boolean;
  categoryIsDeleted: boolean;
}

export interface CompanyExpenseCategory {
  id: number;
  code: string;
  name: string;
  sortOrder: number;
  isActive: boolean;
  creatorId?: number | null;
  createdAt?: string | null;
  lastModifierId?: number | null;
  lastModifiedAt?: string | null;
}

export interface CompanyExpenseRecord extends CompanyExpenseCategoryRef {
  id: number;
  periodType: ExpensePeriodType;
  /** `YYYY-MM-DD` — ngày đầu tháng (MONTH) hoặc 01/01 (YEAR). */
  periodStart: string;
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
  categoryId?: number;
  search?: string;
}

export interface CompanyExpenseListParams extends CompanyExpenseFilter {
  page: number;
  pageSize: number;
}

export interface CompanyExpenseUpsertPayload {
  periodType: ExpensePeriodType;
  periodStart: string;
  categoryId: number;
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

export interface CompanyExpenseCategorySummary extends CompanyExpenseCategoryRef {
  totals: ExpenseTotals;
  sharePercent: number | null;
}

export interface CompanyExpenseSummary {
  currency: string;
  totals: ExpenseTotals;
  byCategory: CompanyExpenseCategorySummary[];
  monthlyTrend: { periodStart: string; totals: ExpenseTotals }[];
  yearlyTrend: { periodStart: string; totals: ExpenseTotals }[];
}

export interface CompanyExpenseCategoryListParams {
  q?: string;
  isActive?: boolean;
}

export interface CompanyExpenseCategoryUpsertPayload {
  name: string;
  sortOrder: number;
  isActive: boolean;
}
