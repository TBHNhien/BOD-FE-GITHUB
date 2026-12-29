import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { forwardQueryParams, normalizeCrmPage, type BackendPaginated } from "../../_paginate";

const ALLOWED_PARAMS = [
  "q",
  "year",
  "industryId",
  "ownerUserId",
  "provinceId",
  "status",
  "isCustomer",
  "excludeDraft",
  "page",
  "pageSize",
] as const;

interface RawCustomerPortfolio {
  year: number;
  totalCustomers: number;
  newCustomersInPeriod: number;
  annualRevenue: number;
  openCrossSellCount: number;
  customers?: BackendPaginated<unknown>;
}

export async function GET(request: NextRequest) {
  const qs = forwardQueryParams(request.nextUrl.searchParams, ALLOWED_PARAMS);
  return forwardBackendJson<RawCustomerPortfolio>({
    request,
    backendPath: `${BackendApiPaths.CRM.CUSTOMER_PORTFOLIO}${qs}`,
    method: "GET",
    transformData: (raw) => ({
      ...raw,
      customers: normalizeCrmPage(raw.customers ?? {}),
    }),
  });
}
