import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { toPaginatedData, type BackendPage } from "@/app/api/_bff/backend-page";
import type { ProductAiUsage } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";
import type { PaginatedData } from "@/shared/types/api.type";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<BackendPage<ProductAiUsage>, PaginatedData<ProductAiUsage>>({
    request,
    backendPath: `${BackendApiPaths.PRODUCTS.AI_USAGES(id)}${request.nextUrl.search}`,
    method: "GET",
    transformData: toPaginatedData,
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProductAiUsage>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.AI_USAGES(id),
    method: "POST",
    body: await readJson(request),
  });
}
