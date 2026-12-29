import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiProductUsageDetail } from "@/features/ai-usage";
import {
  AI_TENANT_TEMPLATE_PRODUCT_ID,
  buildModelMix,
  buildTenantRows,
  matchesQuery,
  okResponse,
  parsePeriod,
  parseStage,
  periodRange,
  toProductRow,
} from "@/app/api/_mock-db/ai-usage.calc";
import { getMockDb } from "@/app/api/_mock-db/store";

interface RouteContext {
  params: Promise<{ productId: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  const { productId } = await context.params;
  const search = request.nextUrl.searchParams;
  const period = parsePeriod(search.get("period"));
  const stage = parseStage(search.get("stage"));
  const q = (search.get("q") ?? "").trim().toLowerCase();
  const db = getMockDb();

  const product = db.aiProductUsage.find((p) => p.productId === productId);
  const template = db.aiProductUsage.find((p) => p.productId === AI_TENANT_TEMPLATE_PRODUCT_ID);
  if (!product || !template) {
    return NextResponse.json(
      { result: false, data: null, message: "validation.aiUsage.productNotFound", statusCode: 404 },
      { status: 404 },
    );
  }

  const row = toProductRow(product, period, stage);
  const range = periodRange(period);
  const data: AiProductUsageDetail = {
    periodStart: range.start,
    periodEnd: range.end,
    product: row,
    models: buildModelMix(row),
    tenants: buildTenantRows(product, template, period)
      .filter((tenant) => !stage || tenant.stage === stage)
      .filter((tenant) => matchesQuery(q, tenant.name, tenant.industry, tenant.plan))
      .sort((a, b) => b.cost - a.cost),
  };

  return NextResponse.json(okResponse(data));
}
