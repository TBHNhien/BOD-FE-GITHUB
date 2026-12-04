/** BFF trạng thái nhập liệu theo tháng/năm → BE GET /api/monthly-metrics?from&to + GET /api/planned-expenses, /api/payment-milestones, /api/saas-subscriptions. */
import type { NextRequest } from "next/server";
import { openDataEntry } from "@/app/api/_bff/data-entry-backend";
import { computeDataEntryStatus, isValidMonthKey } from "@/app/api/_bff/data-entry-model";
import { badMonthResponse, okResponse } from "../_helpers";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const month = searchParams.get("month") ?? "";
  if (!isValidMonthKey(month)) return badMonthResponse();

  const rawYear = Number(searchParams.get("year"));
  const year =
    Number.isInteger(rawYear) && rawYear >= 2000 && rawYear <= 2100
      ? rawYear
      : Number(month.slice(0, 4));

  // Cả năm đang xem, kèm tháng đang chọn nếu nó nằm ngoài năm đó.
  const months = [`${year}-01`, `${year}-12`, month].sort();
  const access = await openDataEntry(request, {
    fromMonth: months[0],
    toMonth: months[2],
    lists: true,
  });
  if (access.kind === "error") return access.response;

  return okResponse({
    ...computeDataEntryStatus(access.state, month, year),
  });
}
