import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { CompanyExpenseCategory } from "@/features/company-expenses";
import { BackendApiPaths } from "@/shared/api/api-routes";

const FILTER_KEYS = ["q", "isActive"] as const;

const buildQuery = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  for (const key of FILTER_KEYS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }
  const query = forwarded.toString();
  return query ? `?${query}` : "";
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<CompanyExpenseCategory[]>({
    request,
    backendPath: `${BackendApiPaths.COMPANY_EXPENSE_CATEGORIES.ROOT}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<CompanyExpenseCategory>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSE_CATEGORIES.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictMessage: "validation.companyExpenseCategories.thisExpenseGroupAlreadyExists",
    successMessage: "validation.companyExpenseCategories.expenseGroupAdded",
  });
}
