import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

const ALLOWED = ["provinceId", "from", "to", "year", "quarter", "q"] as const;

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
    backendPath: `${BackendApiPaths.DIGITAL_TRANSFORMATION_REVENUES.ROOT}${buildQuery(request.nextUrl.searchParams)}`,
    method: "GET",
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.DIGITAL_TRANSFORMATION_REVENUES.ROOT,
    method: "POST",
    body: await readJson(request),
    conflictMessage: "Tỉnh/Thành phố này đã có dữ liệu doanh thu cho tháng đã chọn.",
  });
}
