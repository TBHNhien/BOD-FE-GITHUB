/** BFF = BE 1:1: GET/POST /api/payment-milestones. */
import type { NextRequest } from "next/server";
import { backendPaymentMilestones } from "@/app/api/_bff/data-entry-backend";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  return backendPaymentMilestones.list(
    request,
    searchParams.get("month"),
    searchParams.get("status"),
  );
}

export async function POST(request: NextRequest) {
  return backendPaymentMilestones.create(request, await request.json().catch(() => ({})));
}
