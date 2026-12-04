/** BFF = BE 1:1: PUT/DELETE /api/saas-subscriptions/{id}. */
import type { NextRequest } from "next/server";
import { backendSubscriptions } from "@/app/api/_bff/data-entry-backend";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return backendSubscriptions.update(request, id, await request.json().catch(() => ({})));
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return backendSubscriptions.remove(request, id);
}
