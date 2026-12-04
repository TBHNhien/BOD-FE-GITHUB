import type { NextRequest } from "next/server";
import { toPaginatedData, type BackendPage } from "@/app/api/_bff/backend-page";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { PaginatedData } from "@/shared/types/api.type";

interface BackendProvinceItem {
  id: number;
  code: string;
  name: string;
  type?: string | null;
}

const ALLOWED = ["name", "code", "page", "pageSize"] as const;

const buildQuery = (sp: URLSearchParams): string => {
  const out = new URLSearchParams();
  out.set("page", sp.get("page") || "1");
  out.set("pageSize", sp.get("pageSize") || "100");
  for (const key of ALLOWED) {
    if (key === "page" || key === "pageSize") continue;
    const val = sp.get(key)?.trim();
    if (val) out.set(key, val);
  }
  return `?${out.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPage<BackendProvinceItem>, PaginatedData<BackendProvinceItem>>({
    request,
    backendPath: `${BackendApiPaths.PROVINCES.ROOT}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: toPaginatedData,
  });
}
