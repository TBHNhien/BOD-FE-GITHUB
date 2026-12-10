/** BFF hồ sơ kế toán → BE `/api/accounting-documents` (FE_ACCOUNTING_DOCUMENTS_CONTRACT §4.2–4.3). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { AccountingDocument } from "@/features/accounting-documents";
import { BackendApiPaths } from "@/shared/api/api-routes";

const LIST_KEYS = ["year", "categoryId", "status", "search"] as const;

const listPath = (request: NextRequest): string => {
  const source = request.nextUrl.searchParams;
  const query = new URLSearchParams();
  for (const key of LIST_KEYS) {
    const value = source.get(key)?.trim();
    if (value) query.set(key, value);
  }
  const suffix = query.size > 0 ? `?${query.toString()}` : "";
  return `${BackendApiPaths.ACCOUNTING_DOCUMENTS.ROOT}${suffix}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<AccountingDocument[]>({
    request,
    backendPath: listPath(request),
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<AccountingDocument>({
    request,
    backendPath: BackendApiPaths.ACCOUNTING_DOCUMENTS.ROOT,
    method: "POST",
    body: request.body,
    bodyContentType: request.headers.get("content-type") ?? undefined,
    successMessage: "Đã thêm hồ sơ kế toán.",
  });
}
