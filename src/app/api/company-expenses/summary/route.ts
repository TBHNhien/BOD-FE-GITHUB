import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { CompanyExpenseSummary } from "@/features/company-expenses";
import { BackendApiPaths } from "@/shared/api/api-routes";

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
] as const;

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
  return forwardBackendJson<CompanyExpenseSummary>({
    request,
    backendPath: `${BackendApiPaths.COMPANY_EXPENSES.SUMMARY}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}
