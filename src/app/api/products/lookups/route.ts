import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductLookupsResponse } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

export async function GET(request: NextRequest) {
  return forwardBackendJson<ProductLookupsResponse>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.LOOKUPS,
    method: "GET",
  });
}
