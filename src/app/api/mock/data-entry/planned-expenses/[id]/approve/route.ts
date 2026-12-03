import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import { MOCK_ACTOR, notFoundResponse, okResponse } from "@/app/api/mock/data-entry/_helpers";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(_request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const target = getMockDb().dataEntry.plannedExpenses.find((item) => item.id === Number(id));
  if (!target) return notFoundResponse("Không tìm thấy khoản dự chi.");

  target.approvalStatus = "APPROVED";
  target.updatedAt = new Date().toISOString();
  target.updatedBy = MOCK_ACTOR;

  return okResponse(target);
}
