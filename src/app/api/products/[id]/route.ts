import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductRecord, ProductUpsertPayload } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<ProductRecord>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DETAIL(id),
    method: "GET",
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  let body: Partial<ProductUpsertPayload> = {};
  try {
    body = (await request.json()) as Partial<ProductUpsertPayload>;
  } catch {
    body = {};
  }

  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DETAIL(id),
    method: "PUT",
    body,
    conflictField: "name",
    successMessage: "validation.products.productUpdatedSuccessfully",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PRODUCTS.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.products.productRemovedFromTheCatalogue",
  });
}
