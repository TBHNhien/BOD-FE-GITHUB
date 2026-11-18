import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductOwnerOption, ProductOwnerOptionsResult } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { getServerEnv } from "@/shared/config/env";

interface BackendUserItem {
  id: number;
  username?: string | null;
  email?: string | null;
  fullName?: string | null;
}

interface BackendUsersPage {
  items?: BackendUserItem[];
}

export async function GET(request: NextRequest) {
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (!IS_BACKEND_AUTH) {
    const mockResult: ProductOwnerOptionsResult = {
      canListUsers: true,
      items: [
        {
          id: 1,
          fullName: "Trương Ngọc Thịnh",
          email: "thinh.truong@mebisoft.vn",
          username: "thinh.truong",
        },
        {
          id: 2,
          fullName: "Nguyễn Minh Khoa",
          email: "khoa.nguyen@mebisoft.vn",
          username: "khoa.nguyen",
        },
      ],
    };

    return NextResponse.json({
      result: true,
      data: mockResult,
      message: "OK",
      statusCode: 200,
    });
  }

  const response = await forwardBackendJson<BackendUsersPage, ProductOwnerOptionsResult>({
    request,
    backendPath: `${BackendApiPaths.USERS.ROOT}?page=1&pageSize=100`,
    method: "GET",
    transformData: (raw) => {
      const list = Array.isArray(raw.items) ? raw.items : [];
      const items: ProductOwnerOption[] = list.map((u) => ({
        id: u.id,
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
