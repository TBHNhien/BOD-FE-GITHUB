/** BFF = BE 1:1: GET/POST /api/planned-expenses. */
import type { NextRequest } from "next/server";
import { backendPlannedExpenses } from "@/app/api/_bff/data-entry-backend";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  return backendPlannedExpenses.list(
    request,
    searchParams.get("month"),
    searchParams.get("status"),
  );
}

export async function POST(request: NextRequest) {
  return backendPlannedExpenses.create(request, await request.json().catch(() => ({})));
}
