import { NextResponse, type NextRequest } from "next/server";
import { backendPlannedExpenses, resolveDataEntrySource } from "@/app/api/_bff/data-entry-backend";
import { getMockDb } from "@/app/api/_mock-db/store";
import { MOCK_ACTOR, notFoundResponse, okResponse } from "@/app/api/mock/data-entry/_helpers";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
  const { id } = await context.params;
  const source = await resolveDataEntrySource(request);
  if (source instanceof NextResponse) return source;
  if (source === "backend") return backendPlannedExpenses.decide(request, id, "reject");

  const target = getMockDb().dataEntry.plannedExpenses.find((item) => item.id === Number(id));
  if (!target) return notFoundResponse("Không tìm thấy khoản dự chi.");

  target.approvalStatus = "REJECTED";
  target.updatedAt = new Date().toISOString();
  target.updatedBy = MOCK_ACTOR;

  return okResponse(target);
}
