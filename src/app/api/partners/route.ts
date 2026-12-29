import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { PartnerListItem, PartnerListResult } from "@/features/partners";
import { BackendApiPaths } from "@/shared/api/api-routes";

type UsageKeys =
  | "products"
  | "projects"
  | "productCount"
  | "projectCount"
  | "isDigitalTransformation"
  | "provinceId"
  | "provinceCode"
  | "provinceName";
type BackendPartnerItem = Omit<PartnerListItem, UsageKeys> &
  Partial<Pick<PartnerListItem, UsageKeys>>;

interface BackendPagedPartners {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: BackendPartnerItem[];
}

const FORWARDED_PARAMS = [
  "q",
  "partnerType",
  "status",
  "excludeDraft",
  "productId",
  "projectId",
  "sortBy",
  "sortDir",
] as const;

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  const pageSize = sp.get("pageSize") || sp.get("size") || "10";
  forwarded.set("page", sp.get("page") || "1");
  // BE bind `PageRequest` qua `pageSize` hoặc `size` — gửi cả hai để không kẹt mặc định 10.
  forwarded.set("pageSize", pageSize);
  forwarded.set("size", pageSize);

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
      // BE envelope dùng `size`; FE chuẩn hoá `pageSize`. Collections có thể thiếu trên bản ghi mới.
      items: (Array.isArray(raw.items) ? raw.items : []).map((item) => ({
        ...item,
        isDigitalTransformation: Boolean(item.isDigitalTransformation),
        provinceId: item.provinceId ?? null,
        provinceCode: item.provinceCode ?? null,
        provinceName: item.provinceName ?? null,
        products: item.products ?? [],
        projects: item.projects ?? [],
        productCount: item.productCount ?? item.products?.length ?? 0,
        projectCount: item.projectCount ?? item.projects?.length ?? 0,
      })),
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
    conflictField: "name",
    successMessage: "validation.partners.partnerCreatedSuccessfully",
  });
}
