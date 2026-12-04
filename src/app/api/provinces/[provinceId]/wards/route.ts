import type { NextRequest } from "next/server";
import { toPaginatedData, type BackendPage } from "@/app/api/_bff/backend-page";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { PaginatedData } from "@/shared/types/api.type";

interface BackendWardItem {
  id: number;
  code: string;
  name: string;
  type?: string | null;
  provinceId: number;
  provinceName: string;
}

const ALLOWED = ["name", "page", "pageSize"] as const;

const buildQuery = (sp: URLSearchParams): string => {
  const out = new URLSearchParams();
  out.set("page", sp.get("page") || "1");
  out.set("pageSize", sp.get("pageSize") || "200");
  for (const key of ALLOWED) {
    if (key === "page" || key === "pageSize") continue;
    const val = sp.get(key)?.trim();
    if (val) out.set(key, val);
  }
  return `?${out.toString()}`;
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ provinceId: string }> },
) {
  const { provinceId } = await context.params;
  return forwardBackendJson<BackendPage<BackendWardItem>, PaginatedData<BackendWardItem>>({
    request,
    backendPath: `${BackendApiPaths.PROVINCES.WARDS(provinceId)}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: toPaginatedData,
  });
}
