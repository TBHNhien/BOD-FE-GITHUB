import { ChartColumnIncreasing, Gauge, UsersRound, type LucideIcon } from "lucide-react";

/** Icon của 3 màn phân hệ Tổng quan — dùng chung cho menu sidebar và tiêu đề trang để luôn đồng bộ. */
export const OVERVIEW_ICONS = {
  executive: Gauge,
  hr: UsersRound,
  general: ChartColumnIncreasing,
} as const satisfies Record<string, LucideIcon>;
