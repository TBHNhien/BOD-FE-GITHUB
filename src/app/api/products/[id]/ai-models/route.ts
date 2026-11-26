import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ProductAiModel } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProductAiModel[]>({
    request,
    backendPath: `${BackendApiPaths.PRODUCTS.AI_MODELS(id)}${request.nextUrl.search}`,
    method: "GET",
  });
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProductAiModel>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.AI_MODELS(id),
    method: "POST",
    body: await readJson(request),
  });
}
