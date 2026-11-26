import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { ProductAiUsage } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string; usageId: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id, usageId } = await context.params;
  return forwardBackendJson<ProductAiUsage>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.AI_USAGE(id, usageId),
    method: "PUT",
    body: await readJson(request),
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id, usageId } = await context.params;
  return forwardBackendJson<null>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.AI_USAGE(id, usageId),
    method: "DELETE",
  });
}
