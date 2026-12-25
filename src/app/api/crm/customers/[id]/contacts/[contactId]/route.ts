import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string; contactId: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id, contactId } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.COMPANY_CONTACTS.DETAIL("customer", id, contactId),
    method: "PUT",
    body: await readJson(request),
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id, contactId } = await context.params;
  return forwardBackendJson({
    request,
    backendPath: BackendApiPaths.COMPANY_CONTACTS.DETAIL("customer", id, contactId),
    method: "DELETE",
  });
}
