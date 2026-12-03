import { openDashboardEntries, type DataEntryAccess } from "@/app/api/_bff/data-entry-backend";
import type { RollupPeriodParams } from "@/app/api/_mock-db/overview/entry-rollup";

/**
 * Số liệu nhập tay cho một kỳ của dashboard: lấy từ đầu năm trước tới hết kỳ đang xem,
 * đủ cho kỳ so sánh và cho số tồn "tháng cuối có dữ liệu".
 */
export const loadEntriesForPeriod = (
  request: Request,
  params: RollupPeriodParams,
): Promise<DataEntryAccess> => {
  const lastMonth =
    params.period === "month"
      ? (params.month ?? 12)
      : params.period === "quarter"
        ? (params.quarter ?? 1) * 3
        : 12;
  return openDashboardEntries(
    request,
    `${params.year - 1}-01`,
    `${params.year}-${String(lastMonth).padStart(2, "0")}`,
  );
};
