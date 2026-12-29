import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { PartnerDetail } from "@/features/partners";
import { BackendApiPaths } from "@/shared/api/api-routes";

type DetailOptionalKeys =
  | "products"
  | "projects"
  | "isDigitalTransformation"
  | "provinceId"
  | "provinceCode"
  | "provinceName";
type BackendPartnerDetail = Omit<PartnerDetail, DetailOptionalKeys> &
  Partial<Pick<PartnerDetail, DetailOptionalKeys>>;

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<BackendPartnerDetail, PartnerDetail>({
    request,
    backendPath: BackendApiPaths.PARTNERS.DETAIL(id),
    method: "GET",
    transformData: (raw) => ({
      ...raw,
      isDigitalTransformation: Boolean(raw.isDigitalTransformation),
      provinceId: raw.provinceId ?? null,
      provinceCode: raw.provinceCode ?? null,
      provinceName: raw.provinceName ?? null,
      products: raw.products ?? [],
      projects: raw.projects ?? [],
    }),
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PARTNERS.DETAIL(id),
    method: "PUT",
    body: await readJson(request),
    conflictField: "name",
    successMessage: "validation.partners.partnerUpdatedSuccessfully",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.PARTNERS.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.partners.partnerRemovedFromTheCatalogue",
  });
}
