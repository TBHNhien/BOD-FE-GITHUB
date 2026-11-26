import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ProductAiModel } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string; aiModelId: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id, aiModelId } = await context.params;
  return forwardBackendJson<ProductAiModel>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.AI_MODEL(id, aiModelId),
    method: "PUT",
    body: await readJson(request),
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id, aiModelId } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.AI_MODEL(id, aiModelId),
    method: "DELETE",
  });
}
