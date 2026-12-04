import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { forwardQueryParams } from "../../_paginate";

const ALLOWED_PARAMS = ["fromDate", "toDate", "ownerUserId", "industryId"] as const;

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ALLOWED_PARAMS);
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.CRM.STATUS_BREAKDOWN}${qs}`,
    method: "GET",
  });
}
