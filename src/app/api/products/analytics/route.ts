import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductAnalyticsResponse } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ProductAnalyticsResponse>({
    request,
    backendPath: `${BackendApiPaths.PRODUCTS.ANALYTICS}${request.nextUrl.search}`,
    method: "GET",
  });
}
