import type { NextRequest } from "next/server";
import { backendSubscriptions } from "@/app/api/_bff/data-entry-backend";

export async function GET(request: NextRequest) {
  return backendSubscriptions.paged(request, request.nextUrl.search);
}
