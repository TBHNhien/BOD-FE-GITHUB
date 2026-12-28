export type AopRevenueSourceCode = "project" | "saas" | "digital_transformation";
export type AopDocumentGroup = "plan" | "quotation" | "voucher" | "other";
export type AopReportPeriod = "year" | "month";

export interface AopLookupsResponse {
  expenseCategories: {
    id: number;
    code: string;
    name: string;
    sortOrder: number;
    isActive: boolean;
  }[];
  revenueSources: {
    code: AopRevenueSourceCode;
    name: string;
    sortOrder: number;
  }[];
}

export interface AopDocumentDto {
  id: number;
  planId: number;
  month: number;
  group: AopDocumentGroup;
  fileId: number;
  originalFileName: string;
  displayName: string;
  contentType: string;
  sizeBytes: number;
  uploadedAt: string;
  uploadedBy: string | null;
  canPreview: boolean;
  downloadUrl: string;
}

export interface AopSummaryDto {
  expectedRevenueVnd: string | null;
  plannedExpenseVnd: string | null;
  plannedBalanceVnd: string | null;
  hasRevenueData: boolean;
  hasExpenseData: boolean;
  isBalanceAvailable: boolean;
  enteredRevenueSourceCount: number;
  enteredExpenseCategoryCount: number;
  enteredMonthCount: number;
  fullyEnteredMonthCount: number;
}

export interface AopPlanResponse {
  id: number | null;
  year: number;
  currency: string;
  companyCode: string;
  version: string | null;
  createdAt: string | null;
  createdBy: string | null;
  updatedAt: string | null;
  updatedBy: string | null;
  months: {
    month: number;
    revenues: {
      id: number | null;
      sourceCode: AopRevenueSourceCode;
      name: string;
      sortOrder: number;
      amountVnd: string | null;
    }[];
    expenses: {
      id: number | null;
      categoryId: number;
      categoryCode: string;
      name: string;
      sortOrder: number;
      amountVnd: string | null;
    }[];
    documents: AopDocumentDto[];
    note: string;
  }[];
  documents: AopDocumentDto[];
  summary: AopSummaryDto | null;
}

export interface SaveAopPlanPayload {
  expectedVersion: string | null;
  months: {
    month: number;
    revenues: { sourceCode: AopRevenueSourceCode; amountVnd: string | null }[];
    expenses: { categoryId: number; amountVnd: string | null }[];
    note: string | null;
  }[];
}

export interface AopReportResponse {
  year: number;
  period: AopReportPeriod;
  month: number | null;
  currency: string;
  planId: number | null;
  version: string | null;
  updatedAt: string | null;
  summary: AopSummaryDto;
  revenueStructure: {
    sourceCode: AopRevenueSourceCode;
    name: string;
    sortOrder: number;
    amountVnd: string | null;
    percentage: number;
    hasData: boolean;
  }[];
  expenseStructure: {
    categoryId: number;
    categoryCode: string;
    name: string;
    sortOrder: number;
    amountVnd: string | null;
    percentage: number;
    hasData: boolean;
  }[];
  months: {
    month: number;
    expectedRevenueVnd: string | null;
    plannedExpenseVnd: string | null;
    plannedBalanceVnd: string | null;
    hasRevenueData: boolean;
    hasExpenseData: boolean;
    isBalanceAvailable: boolean;
    largestExpense: {
      categoryId: number;
      categoryCode: string;
      name: string;
      amountVnd: string;
    } | null;
    documentCount: number;
  }[];
  monthlyDetail: {
    month: number;
    note: string;
    revenues: {
      sourceCode: AopRevenueSourceCode;
      name: string;
      sortOrder: number;
      amountVnd: string | null;
      hasData: boolean;
    }[];
    expenses: {
      categoryId: number;
      categoryCode: string;
      name: string;
      sortOrder: number;
      amountVnd: string | null;
      hasData: boolean;
    }[];
    documents: AopDocumentDto[];
    totals: AopSummaryDto;
  } | null;
  documents: AopDocumentDto[];
}
