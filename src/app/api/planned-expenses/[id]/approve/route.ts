/** BFF = BE 1:1: POST /api/planned-expenses/{id}/approve. */
import type { NextRequest } from "next/server";
import { backendPlannedExpenses } from "@/app/api/_bff/data-entry-backend";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return backendPlannedExpenses.decide(request, id, "approve");
}
