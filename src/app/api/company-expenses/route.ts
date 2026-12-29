import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { CompanyExpenseListResult, CompanyExpenseRecord } from "@/features/company-expenses";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendPagedExpenses {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: CompanyExpenseRecord[];
}

const FILTER_KEYS = [
  "year",
  "quarter",
  "month",
  "periodType",
  "categoryId",
  "search",
  "fromDate",
  "toDate",
  "minAmount",
  "maxAmount",
  "hasAmount",
  "sortBy",
  "sortDir",
] as const;

const buildQuery = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");
  for (const key of FILTER_KEYS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }
  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedExpenses, CompanyExpenseListResult>({
    request,
    backendPath: `${BackendApiPaths.COMPANY_EXPENSES.ROOT}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: (raw) => ({
      items: Array.isArray(raw.items) ? raw.items : [],
      page: raw.page ?? 1,
      pageSize: raw.size ?? 10,
      total: raw.total ?? 0,
      totalPages: raw.totalPages ?? 0,
    }),
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<CompanyExpenseRecord>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSES.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictMessage: "validation.companyExpenses.thisExpenseGroupAlreadyExistsInThe",
    successMessage: "validation.companyExpenses.expenseAdded",
  });
}
