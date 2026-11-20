import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiOverBudgetAction, AiProductBudgetPayload } from "@/features/ai-usage";
import { okResponse } from "@/app/api/_mock-db/ai-usage.calc";
import { getMockDb } from "@/app/api/_mock-db/store";

interface RouteContext {
  params: Promise<{ productId: string }>;
}

const ACTIONS: readonly AiOverBudgetAction[] = [
  "alertOnly",
  "downgradeModel",
  "requireApproval",
  "blockRequests",
];
const MAX_BUDGET_USD = 1_000_000;

const validationError = (field: string, message: string) =>
  NextResponse.json(
    {
      result: false,
      data: null,
      message,
      errors: [{ field, message }],
      statusCode: 400,
    },
    { status: 400 },
  );

export async function PUT(request: NextRequest, context: RouteContext) {
  const { productId } = await context.params;
  const body = (await request.json().catch(() => ({}))) as Partial<AiProductBudgetPayload>;
  const db = getMockDb();
  const product = db.aiProductUsage.find((p) => p.productId === productId);

  if (!product) {
    return NextResponse.json(
      { result: false, data: null, message: "Không tìm thấy sản phẩm.", statusCode: 404 },
      { status: 404 },
    );
  }
  const budget = Number(body.monthlyBudget);
  if (!Number.isFinite(budget) || budget <= 0 || budget > MAX_BUDGET_USD) {
    return validationError(
      "MonthlyBudget",
      "Ngân sách tháng phải lớn hơn 0 và tối đa 1.000.000 USD.",
    );
  }
  const action = ACTIONS.find((item) => item === body.overBudgetAction);
  if (!action) {
    return validationError("OverBudgetAction", "Hành động khi vượt ngân sách không hợp lệ.");
  }

  product.monthlyBudget = Math.round(budget);
  product.overBudgetAction = action;
  return NextResponse.json(okResponse(null));
}
