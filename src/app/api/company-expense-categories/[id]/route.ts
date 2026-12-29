import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { CompanyExpenseCategory } from "@/features/company-expenses";
import { BackendApiPaths } from "@/shared/api/api-routes";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<CompanyExpenseCategory>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSE_CATEGORIES.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSE_CATEGORIES.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "validation.companyExpenseCategories.expenseGroupUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.COMPANY_EXPENSE_CATEGORIES.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.companyExpenseCategories.expenseGroupDeleted",
  });
}
