/** Widget Hồ Sơ Kế Toán ở Điều Hành → BE `/api/v1/dashboard/executive/accounting-documents` (§5.1). */
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { AccountingDocumentGroup } from "@/features/accounting-documents";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  const year = request.nextUrl.searchParams.get("year");
  const suffix = year && /^\d{4}$/.test(year) ? `?year=${year}` : "";
  return forwardBackendJson<AccountingDocumentGroup[]>({
    request,
    backendPath: `${BackendApiPaths.ACCOUNTING_DOCUMENTS.EXECUTIVE}${suffix}`,
    method: "GET",
  });
}
