import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { IndustryOption } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<IndustryOption[]>({
    request,
    backendPath: BackendApiPaths.INDUSTRIES.ROOT,
    method: "GET",
  });
}
