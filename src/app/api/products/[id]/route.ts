import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductRecord, ProductUpsertPayload } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { ROLE_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";
import { getMockProductStore } from "../route";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    return forwardBackendJson<ProductRecord>({
      request,
      backendPath: BackendApiPaths.PRODUCTS.DETAIL(id),
      method: "GET",
    });
  }

  const numericId = Number(id);
  const store = getMockProductStore();
  const found = store.items.find((item) => item.id === numericId);

  if (!found) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Sản phẩm không tồn tại hoặc đã bị xoá.",
        statusCode: 404,
      },
      { status: 404 },
    );
  }

  return NextResponse.json({
    result: true,
    data: found,
    message: "OK",
    statusCode: 200,
  });
}

export async function PUT(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  let body: Partial<ProductUpsertPayload> = {};
  try {
    body = (await request.json()) as Partial<ProductUpsertPayload>;
  } catch {
    body = {};
  }

  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PRODUCTS.DETAIL(id),
      method: "PUT",
      body,
      conflictField: "code",
      successMessage: "Cập nhật sản phẩm thành công!",
    });
  }

  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Bạn không có quyền cập nhật sản phẩm (Thiếu quyền Product.Update).",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  const numericId = Number(id);
  const store = getMockProductStore();
  const index = store.items.findIndex((item) => item.id === numericId);

  if (index < 0) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Sản phẩm không tồn tại hoặc đã bị xoá.",
        statusCode: 404,
      },
      { status: 404 },
    );
  }

  const existing = store.items[index]!;
  const nextCode = (body.code ?? existing.code).trim();

  if (nextCode !== existing.code && store.reservedCodes.has(nextCode)) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: `Mã sản phẩm "${nextCode}" đã tồn tại trên hệ thống.`,
        statusCode: 409,
        errors: [{ field: "code", message: `Mã sản phẩm "${nextCode}" đã tồn tại trên hệ thống.` }],
      },
      { status: 409 },
    );
  }

  store.reservedCodes.add(nextCode);
  store.items[index] = {
    ...existing,
    code: nextCode,
    name: (body.name ?? existing.name).trim(),
    status: (body.status ?? existing.status).trim(),
    description: body.description !== undefined ? body.description : existing.description,
    pricingModel: body.pricingModel !== undefined ? body.pricingModel : existing.pricingModel,
    ownerUserId: body.ownerUserId !== undefined ? body.ownerUserId : existing.ownerUserId,
    demoUrl: body.demoUrl !== undefined ? body.demoUrl : existing.demoUrl,
    lastModifierId: 1,
    lastModifiedAt: new Date().toISOString(),
  };

  return NextResponse.json({
    result: true,
    data: null,
    message: "Cập nhật sản phẩm thành công!",
    statusCode: 200,
  });
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    return forwardBackendJson<null, null>({
      request,
      backendPath: BackendApiPaths.PRODUCTS.DETAIL(id),
      method: "DELETE",
      successMessage: "Đã xoá sản phẩm khỏi danh mục.",
    });
  }

  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Bạn không có quyền xoá sản phẩm (Thiếu quyền Product.Delete).",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  const numericId = Number(id);
  const store = getMockProductStore();
  const index = store.items.findIndex((item) => item.id === numericId);

  if (index < 0) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Sản phẩm không tồn tại hoặc đã bị xoá.",
        statusCode: 404,
      },
      { status: 404 },
    );
  }

  store.items.splice(index, 1);

  return NextResponse.json({
    result: true,
    data: null,
    message: "Đã xoá sản phẩm khỏi danh mục.",
    statusCode: 200,
  });
}
