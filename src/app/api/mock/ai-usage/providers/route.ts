import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiProvider, AiProviderUsage } from "@/features/ai-usage";
import {
  matchesQuery,
  monthTotalOf,
  okResponse,
  parsePeriod,
  parseProvider,
  parseStage,
  periodRange,
  periodScale,
  round,
  sum,
} from "@/app/api/_mock-db/ai-usage.calc";
import { AI_MODEL_USAGE } from "@/app/api/_mock-db/ai-usage.seeds";
import { getMockDb } from "@/app/api/_mock-db/store";

const PROVIDER_ORDER: readonly AiProvider[] = ["OpenAI", "Anthropic", "Google"];

export async function GET(request: NextRequest) {
  const search = request.nextUrl.searchParams;
  const period = parsePeriod(search.get("period"));
  const stage = parseStage(search.get("stage"));
  const provider = parseProvider(search.get("provider"));
  const q = (search.get("q") ?? "").trim().toLowerCase();
  const products = getMockDb().aiProductUsage;

  const monthTotal = sum(products.map(monthTotalOf));
  const stageTotal = stage ? sum(products.map((p) => p.costByStage[stage])) : monthTotal;
  const factor = (monthTotal > 0 ? stageTotal / monthTotal : 0) * periodScale(period);
  const totalCost = round(sum(AI_MODEL_USAGE.map((m) => m.cost)) * factor, 2);
  const share = (cost: number) => (totalCost > 0 ? round((cost / totalCost) * 100, 1) : 0);
  const range = periodRange(period);

  const data: AiProviderUsage = {
    periodStart: range.start,
    periodEnd: range.end,
    totalCost,
    providers: PROVIDER_ORDER.map((name) => {
      const models = AI_MODEL_USAGE.filter((m) => m.provider === name);
      const cost = round(sum(models.map((m) => m.cost)) * factor, 2);
      return { provider: name, cost, sharePercent: share(cost), modelCount: models.length };
    }),
    models: AI_MODEL_USAGE.filter((m) => !provider || m.provider === provider)
      .filter((m) => matchesQuery(q, m.provider, m.model, ...m.products))
      .map((m) => {
        const cost = round(m.cost * factor, 2);
        return {
          provider: m.provider,
          model: m.model,
          usage: round(m.usage * factor, 1),
          usageUnit: m.usageUnit,
          cost,
          sharePercent: share(cost),
          successRate: m.successRate,
          products: m.products,
        };
      })
      .sort((a, b) => b.cost - a.cost),
  };

  return NextResponse.json(okResponse(data));
}
