import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiBudgetOverview } from "@/features/ai-usage";
import { matchesQuery, okResponse, toProductRow } from "@/app/api/_mock-db/ai-usage.calc";
import { AI_ALERTS, AI_PLAN_QUOTAS, AI_USAGE_MONTH } from "@/app/api/_mock-db/ai-usage.seeds";
import { getMockDb } from "@/app/api/_mock-db/store";

export async function GET(request: NextRequest) {
  const q = (request.nextUrl.searchParams.get("q") ?? "").trim().toLowerCase();
  const db = getMockDb();

  const data: AiBudgetOverview = {
    month: AI_USAGE_MONTH.label,
    daysElapsed: AI_USAGE_MONTH.daysElapsed,
    daysInMonth: AI_USAGE_MONTH.daysInMonth,
    products: db.aiProductUsage
      .filter((p) => matchesQuery(q, p.name))
      .map((p) => toProductRow(p, "month", null))
      .sort((a, b) => (b.budgetUsedPercent ?? -1) - (a.budgetUsedPercent ?? -1)),
    plans: AI_PLAN_QUOTAS,
    alertRules: db.aiAlertRules,
    alerts: AI_ALERTS,
  };

  return NextResponse.json(okResponse(data));
}
