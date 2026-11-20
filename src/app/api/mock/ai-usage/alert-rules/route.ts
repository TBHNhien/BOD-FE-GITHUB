import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import type { AiAlertRulesPayload } from "@/features/ai-usage";
import { okResponse } from "@/app/api/_mock-db/ai-usage.calc";
import { getMockDb } from "@/app/api/_mock-db/store";

export async function PUT(request: NextRequest) {
  const body = (await request.json().catch(() => ({}))) as Partial<AiAlertRulesPayload>;
  const db = getMockDb();
  const updates = new Map((body.rules ?? []).map((rule) => [rule.id, Boolean(rule.enabled)]));

  db.aiAlertRules = db.aiAlertRules.map((rule) =>
    updates.has(rule.id) ? { ...rule, enabled: updates.get(rule.id) ?? rule.enabled } : rule,
  );

  return NextResponse.json(okResponse(db.aiAlertRules));
}
