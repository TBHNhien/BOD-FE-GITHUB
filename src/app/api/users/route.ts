import { normalizeUserSalutation } from "@/shared/types/user-salutation";
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import { readJson } from "@/app/api/_bff/read-json";
import type { UserListItem, UserListResult } from "@/features/users";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendUserItem {
  id: number;
  username?: string | null;
  email?: string | null;
  salutation?: unknown;
  firstName?: string | null;
  lastName?: string | null;
  fullName?: string | null;
  phoneNumber?: string | null;
  status?: boolean | string | null;
  roleName?: string | null;
  createdAt?: string | null;
}

interface BackendPagedUsers {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: BackendUserItem[];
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

const displayName = (item: BackendUserItem): string => {
  const full = item.fullName?.trim();
  if (full) return full;
  const parts = [item.lastName, item.firstName].map((part) => part?.trim()).filter(Boolean);
  if (parts.length > 0) return parts.join(" ");
  return item.username?.trim() || item.email?.trim() || `User #${item.id}`;
};

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  forwarded.set("page", sp.get("page") || "1");
  forwarded.set("pageSize", sp.get("pageSize") || "10");
  const search = sp.get("searchTerm")?.trim() || sp.get("q")?.trim() || sp.get("search")?.trim();
  if (search) forwarded.set("searchTerm", search);
  const status = sp.get("status");
  if (status === "true" || status === "false") forwarded.set("status", status);
  const roleId = sp.get("roleId")?.trim();
  if (roleId) forwarded.set("roleId", roleId);
  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  return forwardBackendJson<BackendPagedUsers, UserListResult>({
    request,
    backendPath: `${BackendApiPaths.USERS.ROOT}${buildQueryString(request.nextUrl.searchParams)}`,
    method: "GET",
    transformData: (raw) => {
      const items: UserListItem[] = (Array.isArray(raw.items) ? raw.items : []).map((item) => ({
        id: item.id,
        username: item.username?.trim() || "",
        email: item.email?.trim() || "",
        salutation: normalizeUserSalutation(item.salutation),
        firstName: item.firstName?.trim() || "",
        lastName: item.lastName?.trim() || "",
        fullName: displayName(item),
        phoneNumber: item.phoneNumber?.trim() || null,
        status: toVerified(item.status),
        roleName: item.roleName?.trim() || null,
        createdAt: item.createdAt ?? null,
      }));
      return {
        items,
        page: raw.page ?? 1,
        pageSize: raw.size ?? 10,
        total: raw.total ?? 0,
        totalPages: raw.totalPages ?? 0,
      };
    },
  });
}

export async function POST(request: NextRequest) {
  return forwardBackendJson<null, null>({
    request,
    backendPath: BackendApiPaths.USERS.ROOT,
    method: "POST",
    body: await readJson(request),
    successMessage: "validation.users.accountCreated",
  });
}
