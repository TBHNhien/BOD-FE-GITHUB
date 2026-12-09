import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

const FORWARDED_PARAMS = [
  "q",
  "partnerType",
  "status",
  "isCustomer",
  "isDigitalTransformation",
  "provinceId",
  "productId",
  "projectId",
  "sortBy",
  "sortDir",
] as const;

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  for (const key of FORWARDED_PARAMS) {
    const value = sp.get(key)?.trim();
    if (value) forwarded.set(key, value);
  }
  const qs = forwarded.toString();
  return qs ? `?${qs}` : "";
};

export async function GET(request: NextRequest) {
  const qs = buildQueryString(request.nextUrl.searchParams);
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.PARTNERS.ALL}${qs}`,
    method: "GET",
  });
}
