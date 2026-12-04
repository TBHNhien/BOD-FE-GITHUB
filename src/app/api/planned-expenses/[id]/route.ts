/** BFF = BE 1:1: PUT/DELETE /api/planned-expenses/{id}. */
import type { NextRequest } from "next/server";
import { backendPlannedExpenses } from "@/app/api/_bff/data-entry-backend";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return backendPlannedExpenses.update(request, id, await request.json().catch(() => ({})));
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return backendPlannedExpenses.remove(request, id);
}
