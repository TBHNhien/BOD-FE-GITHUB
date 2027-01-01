import { normalizeUserSalutation } from "@/shared/types/user-salutation";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductOwnerOption, ProductOwnerOptionsResult } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";

interface BackendUserItem {
  id: number;
  username?: string | null;
  email?: string | null;
  fullName?: string | null;
  salutation?: unknown;
}

interface BackendUsersPage {
  items?: BackendUserItem[];
}

export async function GET(request: NextRequest) {
  const response = await forwardBackendJson<BackendUsersPage, ProductOwnerOptionsResult>({
    request,
    backendPath: `${BackendApiPaths.USERS.ROOT}?page=1&pageSize=100`,
    method: "GET",
    transformData: (raw) => {
      const list = Array.isArray(raw.items) ? raw.items : [];
      const items: ProductOwnerOption[] = list.map((u) => ({
        id: u.id,
        salutation: normalizeUserSalutation(u.salutation),
        fullName: u.fullName?.trim() || u.username?.trim() || u.email?.trim() || `User #${u.id}`,
        email: u.email?.trim() || "",
        username: u.username?.trim() || "",
      }));
      return {
        canListUsers: true,
        items,
      };
    },
  });

  // Nếu user có quyền Product.* nhưng không có User.ReadAll (403), trả mảng rỗng êm ái để form fallback sang ô nhập ID
  if (response.status === 403) {
    return NextResponse.json({
      result: true,
      data: {
        canListUsers: false,
        items: [],
      } satisfies ProductOwnerOptionsResult,
      message: "OK",
      statusCode: 200,
    });
  }

  return response;
}
