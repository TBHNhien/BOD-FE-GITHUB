/** BFF danh mục hồ sơ kế toán → BE `/api/accounting-document-categories` (FE_ACCOUNTING_DOCUMENTS_CONTRACT §4.1). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { AccountingDocumentCategory } from "@/features/accounting-documents";
import { BackendApiPaths } from "@/shared/api/api-routes";

const listPath = (request: NextRequest): string => {
  const source = request.nextUrl.searchParams;
  const query = new URLSearchParams();
  const q = source.get("q")?.trim();
  const isActive = source.get("isActive");
  if (q) query.set("q", q);
  if (isActive === "true" || isActive === "false") query.set("isActive", isActive);
  const suffix = query.size > 0 ? `?${query.toString()}` : "";
  return `${BackendApiPaths.ACCOUNTING_DOCUMENTS.CATEGORIES}${suffix}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<AccountingDocumentCategory[]>({
    request,
    backendPath: listPath(request),
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<AccountingDocumentCategory>({
    request,
    backendPath: BackendApiPaths.ACCOUNTING_DOCUMENTS.CATEGORIES,
    method: "POST",
    body: await readJson(request),
    successMessage: "validation.accountingDocumentCategories.accountingRecordCategoryAdded",
  });
}
