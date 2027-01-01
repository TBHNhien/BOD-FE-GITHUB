import { normalizeUserSalutation } from "@/shared/types/user-salutation";
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { UserDetail, UserRoleRef } from "@/features/users";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface RouteContext {
  params: Promise<{ id: string }>;
}

interface BackendUserRole {
  name?: string | null;
  normalizedName?: string | null;
}

interface BackendUserDetail {
  id: number;
  username?: string | null;
  email?: string | null;
  salutation?: unknown;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;
  phoneNumber?: string | null;
  managerId?: number | null;
  status?: boolean | string | null;
  avatar?: { id?: number | null } | null;
  userRoles?: BackendUserRole[] | null;
  createdAt?: string | null;
}

const toVerified = (value: unknown): boolean => {
  if (typeof value === "boolean") return value;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "true" || normalized === "verified") return true;
    if (normalized === "false" || normalized === "disabled") return false;
  }
  return true;
};

const mapRoles = (roles: BackendUserRole[] | null | undefined): UserRoleRef[] =>
  (Array.isArray(roles) ? roles : [])
    .map((role) => ({
      name: role.name?.trim() || "",
      normalizedName: role.normalizedName?.trim() || "",
    }))
    .filter((role) => role.name.length > 0 || role.normalizedName.length > 0);

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<BackendUserDetail, UserDetail>({
    request,
    backendPath: BackendApiPaths.USERS.DETAIL(id),
    method: "GET",
    transformData: (raw) => {
      const firstName = raw.firstName?.trim() || "";
      const lastName = raw.lastName?.trim() || "";
      const fullName =
        raw.fullName?.trim() ||
        [lastName, firstName].filter(Boolean).join(" ") ||
        raw.username?.trim() ||
        `User #${raw.id}`;
      return {
        id: raw.id,
        username: raw.username?.trim() || "",
        email: raw.email?.trim() || "",
        salutation: normalizeUserSalutation(raw.salutation),
        firstName,
        lastName,
        fullName,
        phoneNumber: raw.phoneNumber?.trim() || null,
        managerId: typeof raw.managerId === "number" ? raw.managerId : null,
        status: toVerified(raw.status),
        avatarFileId: raw.avatar?.id ?? null,
        userRoles: mapRoles(raw.userRoles),
        createdAt: raw.createdAt ?? null,
      };
    },
  });
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.USERS.DETAIL(id),
    method: "PATCH",
    body: await readJson(request),
    successMessage: "validation.users.accountUpdated",
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.USERS.DETAIL(id),
    method: "DELETE",
    successMessage: "validation.users.accountDeleted",
  });
}
