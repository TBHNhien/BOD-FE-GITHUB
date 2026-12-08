import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { SaasCategoryRecord } from "@/features/saas-categories";
import { BackendApiPaths } from "@/shared/api/api-routes";

const listPath = (request: NextRequest): string => {
  const source = request.nextUrl.searchParams;
  const query = new URLSearchParams();
  const q = source.get("q")?.trim();
  const isActive = source.get("isActive");
  const isCombo = source.get("isCombo");
  const productId = source.get("productId")?.trim();
  if (q) query.set("q", q);
  if (isActive === "true" || isActive === "false") query.set("isActive", isActive);
  if (isCombo === "true" || isCombo === "false") query.set("isCombo", isCombo);
  if (productId && /^\d+$/.test(productId)) query.set("productId", productId);
  const suffix = query.size > 0 ? `?${query.toString()}` : "";
  return `${BackendApiPaths.SAAS_CATEGORIES.ROOT}${suffix}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<SaasCategoryRecord[]>({
    request,
    backendPath: listPath(request),
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<SaasCategoryRecord>({
    request,
    backendPath: BackendApiPaths.SAAS_CATEGORIES.ROOT,
    method: "POST",
    body: await readJson(request),
    successMessage: "Đã thêm danh mục thẻ SaaS.",
  });
}
