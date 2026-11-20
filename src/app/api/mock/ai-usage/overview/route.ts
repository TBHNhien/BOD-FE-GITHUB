import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiUsageOverview } from "@/features/ai-usage";
import {
  buildDailySeries,
  okResponse,
  parsePeriod,
  parseStage,
  periodRange,
  round,
  sum,
  sumStageCost,
  toProductRow,
} from "@/app/api/_mock-db/ai-usage.calc";
import {
  AI_ALERTS,
  AI_DAILY_COST_CURRENT_MONTH,
  AI_USAGE_MONTH,
} from "@/app/api/_mock-db/ai-usage.seeds";
import { getMockDb } from "@/app/api/_mock-db/store";

const RECENT_ALERT_LIMIT = 4;

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const period = parsePeriod(search.get("period"));
  const stage = parseStage(search.get("stage"));
  const productId = search.get("productId") ?? "";
  const db = getMockDb();

  const scoped = db.aiProductUsage.filter((p) => !productId || p.productId === productId);
  const rows = scoped.map((p) => toProductRow(p, period, stage));
  const monthRows = scoped.map((p) => toProductRow(p, "month", null));

  const requests = sum(rows.map((r) => r.requests));
  const weightedSuccess = sum(rows.map((r) => (r.successRate ?? 0) * r.requests));
  const successRate = requests > 0 ? weightedSuccess / requests : 0;
  const monthToDateCost = sum(monthRows.map((r) => r.monthToDateCost));
  const monthlyBudget = sum(monthRows.map((r) => r.monthlyBudget ?? 0));
  const stageCostOfScope = stage
    ? sum(monthRows.map((r) => r.costByStage[stage]))
    : monthToDateCost;
  const scopeShare = monthToDateCost / sum(AI_DAILY_COST_CURRENT_MONTH);
  const stageShare = monthToDateCost > 0 ? stageCostOfScope / monthToDateCost : 0;
  const range = periodRange(period);

  const data: AiUsageOverview = {
    periodStart: range.start,
    periodEnd: range.end,
    summary: {
      productsUsingAi: rows.filter((r) => r.budgetStatus !== "unused").length,
      productsTotal: rows.length,
      cost: round(sum(rows.map((r) => r.cost)), 2),
      previousCost: round(sum(rows.map((r) => r.previousCost)), 2),
      requests,
      tokensMillion: round(sum(rows.map((r) => r.tokensMillion)), 1),
      successRate: round(successRate, 1),
      failedRequests: Math.round(requests * (1 - successRate / 100)),
      activeAgents: db.aiAgents.filter((agent) => agent.status !== "training").length,
      monthlyBudget,
      monthToDateCost,
      forecastMonthCost: round(
        (monthToDateCost / AI_USAGE_MONTH.daysElapsed) * AI_USAGE_MONTH.daysInMonth,
        0,
      ),
    },
    dailyCost: buildDailySeries(period, scopeShare * stageShare),
    dailyBudget:
      stage || monthlyBudget === 0 ? null : round(monthlyBudget / AI_USAGE_MONTH.daysInMonth, 2),
    costByStage: sumStageCost(rows),
    products: [...rows].sort((a, b) => b.cost - a.cost),
    recentAlerts: AI_ALERTS.slice(0, RECENT_ALERT_LIMIT),
  };

  return NextResponse.json(okResponse(data));
}
