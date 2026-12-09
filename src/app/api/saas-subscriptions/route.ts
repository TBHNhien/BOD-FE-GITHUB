/** BFF = BE 1:1: GET/POST /api/saas-subscriptions. */
import type { NextRequest } from "next/server";
import { backendSubscriptions } from "@/app/api/_bff/data-entry-backend";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  return backendSubscriptions.list(request, {
    status: searchParams.get("status"),
    partnerId: searchParams.get("partnerId"),
    productId: searchParams.get("productId"),
    saasCategoryId: searchParams.get("saasCategoryId"),
  });
}

export async function POST(request: NextRequest) {
  return backendSubscriptions.create(request, await request.json().catch(() => ({})));
}
