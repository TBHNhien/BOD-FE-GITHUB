import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductListResult, ProductRecord, ProductUpsertPayload } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendPagedProducts {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: ProductRecord[];
}

const FORWARDED_FILTERS = [
  "search",
  "status",
  "pricingModel",
  "ownerUserId",
  "industryId",
] as const;

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");

  for (const key of FORWARDED_FILTERS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }

  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedProducts, ProductListResult>({
    request,
    backendPath: `${BackendApiPaths.PRODUCTS.ROOT}${buildQueryString(request.nextUrl.searchParams)}`,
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
  let body: Partial<ProductUpsertPayload> = {};
  try {
    body = (await request.json()) as Partial<ProductUpsertPayload>;
  } catch {
    body = {};
  }

  return forwardBackendJson<ProductRecord>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.ROOT,
    method: "POST",
    body,
    conflictField: "name",
    successMessage: "validation.products.productCreatedSuccessfully",
  });
}
