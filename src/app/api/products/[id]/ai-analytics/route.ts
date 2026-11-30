import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductAiAnalyticsResponse } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProductAiAnalyticsResponse>({
    request,
    backendPath: `${BackendApiPaths.PRODUCTS.AI_ANALYTICS(id)}${request.nextUrl.search}`,
    method: "GET",
  });
}
