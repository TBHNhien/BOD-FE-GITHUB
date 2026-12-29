import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.ACCOUNTING_DOCUMENTS.CATEGORY(id),
    method: "PUT",
    body: await readJson(request),
    successMessage: "validation.accountingDocumentCategories.accountingRecordCategoryUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.ACCOUNTING_DOCUMENTS.CATEGORY(id),
    method: "DELETE",
    successMessage: "validation.accountingDocumentCategories.accountingRecordCategoryDeleted",
  });
}
