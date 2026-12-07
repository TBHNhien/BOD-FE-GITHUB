import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";

const ALLOWED = [
  "provinceId",
  "from",
  "to",
  "year",
  "quarter",
  "asOfDate",
  "currency",
  "q",
] as const;

const buildQuery = (sp: URLSearchParams): string => {
  const out = new URLSearchParams();
  for (const key of ALLOWED) {
    const val = sp.get(key)?.trim();
    if (val) out.set(key, val);
  }
  const qs = out.toString();
  return qs ? `?${qs}` : "";
};

export async function GET(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.DIGITAL_TRANSFORMATION.ROOT}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}
