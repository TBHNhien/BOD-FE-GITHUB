import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { IndustryListResult, IndustryRecord } from "@/features/industries";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendPagedIndustries {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: IndustryRecord[];
}

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");
  const q = sp.get("q")?.trim();
  if (q) forwarded.set("q", q);
  const isActive = sp.get("isActive");
  if (isActive === "true" || isActive === "false") forwarded.set("isActive", isActive);
  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedIndustries, IndustryListResult>({
    request,
    backendPath: `${BackendApiPaths.INDUSTRIES.MANAGEMENT}${buildQueryString(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: (raw) => ({
      items: Array.isArray(raw.items) ? raw.items : [],
      page: raw.page ?? 1,
      pageSize: raw.size ?? 10,
      total: raw.total ?? 0,
      totalPages: raw.totalPages ?? 0,
    }),
  });
}
