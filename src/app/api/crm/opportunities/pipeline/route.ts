import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { forwardQueryParams } from "../../_paginate";

const ALLOWED_PARAMS = ["q", "opportunityType", "ownerUserId"] as const;

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ALLOWED_PARAMS);
  return forwardBackendJson({
    request,
    backendPath: `${BackendApiPaths.CRM.OPPORTUNITY_PIPELINE}${qs}`,
    method: "GET",
  });
}
