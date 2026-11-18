import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { forwardBackendJson } from "@/app/api/_bff/forward-backend";
import type { ProductRecord, ProductUpsertPayload } from "@/features/products";
import { BackendApiPaths } from "@/shared/api/api-routes";
import { ROLE_COOKIE_NAME } from "@/shared/auth/auth.types";
import { getServerEnv } from "@/shared/config/env";

interface BackendPagedProducts {
  page: number;
  size: number;
  total: number;
  totalPages: number;
  items: ProductRecord[];
}

export interface MockProductStore {
  nextId: number;
  items: ProductRecord[];
  reservedCodes: Set<string>;
}

const GLOBAL_MOCK_PRODUCTS_KEY = "__mebisoft_mock_products_v2__";

export const getMockProductStore = (): MockProductStore => {
  const globalBag = globalThis as unknown as Record<string, MockProductStore | undefined>;
  if (!globalBag[GLOBAL_MOCK_PRODUCTS_KEY]) {
    const initialItems: ProductRecord[] = [
      {
        id: 1,
        code: "MEBI-CRM",
        name: "MebiCRM Đa Ngành",
        description:
          "Nền tảng quản trị quan hệ khách hàng B2B đa tenant tích hợp trợ lý AI bán hàng.",
        status: "Active",
        pricingModel: "Subscription",
        ownerUserId: 1,
        demoUrl: "https://crm-demo.mebisoft.vn",
        creatorId: 1,
        createdAt: "2026-11-10T08:00:00Z",
        lastModifierId: 1,
        lastModifiedAt: "2026-11-18T08:00:00Z",
      },
      {
        id: 2,
        code: "MEBI-CDP",
        name: "MebiCDP 360",
        description: "Hợp nhất dữ liệu khách hàng đa điểm chạm và tự động hoá chiến dịch chăm sóc.",
        status: "Active",
        pricingModel: "UsageBased",
        ownerUserId: 1,
        demoUrl: "https://cdp-demo.mebisoft.vn",
        creatorId: 1,
        createdAt: "2026-11-12T08:00:00Z",
        lastModifierId: 1,
        lastModifiedAt: "2026-11-18T08:00:00Z",
      },
      {
        id: 3,
        code: "MEBI-VOICE-AI",
        name: "MebiOS Voice Concierge",
        description:
          "Tổng đài AI tự động nhắc lịch, phân loại cuộc gọi khẩn và ghi nhận phiếu hỗ trợ.",
        status: "Beta",
        pricingModel: "UsageBased",
        ownerUserId: 2,
        demoUrl: null,
        creatorId: 1,
        createdAt: "2026-11-15T08:00:00Z",
        lastModifierId: null,
        lastModifiedAt: null,
      },
    ];

    globalBag[GLOBAL_MOCK_PRODUCTS_KEY] = {
      nextId: 4,
      items: initialItems,
      reservedCodes: new Set(initialItems.map((item) => item.code)),
    };
  }
  return globalBag[GLOBAL_MOCK_PRODUCTS_KEY]!;
};

const buildQueryString = (sp: URLSearchParams): string => {
  const forwarded = new URLSearchParams();
  const page = sp.get("page") || "1";
  const pageSize = sp.get("pageSize") || "10";
  forwarded.set("page", page);
  forwarded.set("pageSize", pageSize);

  const search = sp.get("search")?.trim();
  if (search) forwarded.set("search", search);

  const status = sp.get("status")?.trim();
  if (status) forwarded.set("status", status);

  const pricingModel = sp.get("pricingModel")?.trim();
  if (pricingModel) forwarded.set("pricingModel", pricingModel);

  const ownerUserId = sp.get("ownerUserId")?.trim();
  if (ownerUserId) forwarded.set("ownerUserId", ownerUserId);

  return `?${forwarded.toString()}`;
};

export async function GET(request: NextRequest) {
  const { IS_BACKEND_AUTH } = getServerEnv();

  if (IS_BACKEND_AUTH) {
    const qs = buildQueryString(request.nextUrl.searchParams);
    return forwardBackendJson<
      BackendPagedProducts,
      {
        items: ProductRecord[];
        page: number;
        pageSize: number;
        total: number;
        totalPages: number;
      }
    >({
      request,
      backendPath: `${BackendApiPaths.PRODUCTS.ROOT}${qs}`,
      method: "GET",
      transformData: (raw) => ({
        items: Array.isArray(raw.items) ? raw.items : [],
        page: raw.page ?? 1,
        pageSize: raw.size ?? 10,
        total: raw.total ?? 0,
        totalPages: raw.totalPages ?? 0,
      }),
    });
  }

  const sp = request.nextUrl.searchParams;
  const search = (sp.get("search") ?? "").trim().toLowerCase();
  const status = (sp.get("status") ?? "").trim();
  const pricingModel = (sp.get("pricingModel") ?? "").trim();
  const ownerUserIdRaw = sp.get("ownerUserId");
  const ownerUserId = ownerUserIdRaw ? Number(ownerUserIdRaw) : null;
  const page = Math.max(1, Number(sp.get("page") ?? "1") || 1);
  const pageSize = Math.max(1, Math.min(100, Number(sp.get("pageSize") ?? "10") || 10));

  const store = getMockProductStore();
  const filtered = store.items.filter((item) => {
    if (
      search &&
      !item.code.toLowerCase().includes(search) &&
      !item.name.toLowerCase().includes(search) &&
      !(item.description ?? "").toLowerCase().includes(search)
    ) {
      return false;
    }
    if (status && item.status !== status) return false;
    if (pricingModel && item.pricingModel !== pricingModel) return false;
    if (ownerUserId && item.ownerUserId !== ownerUserId) return false;
    return true;
  });

  const total = filtered.length;
  const startIndex = (page - 1) * pageSize;
  const items = filtered.slice(startIndex, startIndex + pageSize);

  return NextResponse.json({
    result: true,
    data: {
      items,
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
    message: "OK",
    statusCode: 200,
  });
}

export async function POST(request: NextRequest) {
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
      backendPath: BackendApiPaths.PRODUCTS.ROOT,
      method: "POST",
      body,
      conflictField: "code",
      successMessage: "Khởi tạo sản phẩm thành công!",
    });
  }

  const cookieStore = await cookies();
  if (cookieStore.get(ROLE_COOKIE_NAME)?.value === "viewer") {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: "Bạn không có quyền khởi tạo sản phẩm (Thiếu quyền Product.Create).",
        statusCode: 403,
        errorCode: "FORBIDDEN",
      },
      { status: 403 },
    );
  }

  const store = getMockProductStore();
  const code = (body.code ?? "").trim();

  if (store.reservedCodes.has(code)) {
    return NextResponse.json(
      {
        result: false,
        data: null,
        message: `Mã sản phẩm "${code}" đã tồn tại trên hệ thống.`,
        statusCode: 409,
        errors: [{ field: "code", message: `Mã sản phẩm "${code}" đã tồn tại trên hệ thống.` }],
      },
      { status: 409 },
    );
  }

  const nowIso = new Date().toISOString();
  const created: ProductRecord = {
    id: store.nextId++,
    code,
    name: (body.name ?? "").trim(),
    status: (body.status ?? "Active").trim(),
    description: body.description?.trim() || null,
    pricingModel: body.pricingModel?.trim() || null,
    ownerUserId: body.ownerUserId ?? null,
    demoUrl: body.demoUrl?.trim() || null,
    creatorId: 1,
    createdAt: nowIso,
    lastModifierId: 1,
    lastModifiedAt: nowIso,
  };

  store.items.unshift(created);
  store.reservedCodes.add(code);

  return NextResponse.json({
    result: true,
    data: null,
    message: "Khởi tạo sản phẩm thành công!",
    statusCode: 200,
  });
}
