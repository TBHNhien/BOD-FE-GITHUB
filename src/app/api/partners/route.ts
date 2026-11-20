import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { PartnerListItem, PartnerListResult } from "@/features/partners";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendPagedPartners {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: PartnerListItem[];
}

const FORWARDED_PARAMS = ["q", "partnerType", "status", "sortBy", "sortDir"] as const;

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");

  for (const key of FORWARDED_PARAMS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }

  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedPartners, PartnerListResult>({
    request,
    backendPath: `${BackendApiPaths.PARTNERS.ROOT}${buildQueryString(request.nextUrl.searchParams)}`,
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

export async function POST(request: NextRequest) {
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PARTNERS.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictField: "code",
    successMessage: "Khởi tạo đối tác thành công!",
  });
}
