import dayjs from "dayjs";
import { COST_BURN_TOLERANCE_PERCENT, PROJECT_LIFECYCLE } from "../constants/project.constants";
import type { LatestFinanceSummary, ProjectListItem } from "../types/project.type";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { vndStringToBillion } from "@/shared/utils/vnd-money";

export const EM_DASH = "—";

const roundOne = (value: number): number => Math.round(value * 10) / 10;

export const getDurationMonths = (startDate: string, endDate: string): number => {
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  if (!start.isValid() || !end.isValid() || end.isBefore(start)) return 0;
  return roundOne(end.diff(start, "month", true));
};

export interface ProjectFigures {
  revenueBillion: number | null;
  budgetBillion: number | null;
  actualBillion: number | null;
  plannedPnlBillion: number | null;
  forecastPnlBillion: number | null;
  marginPercent: number | null;
  budgetUsagePercent: number | null;
  isCostOverrun: boolean;
  durationMonths: number;
  costPerManMonthMillion: number | null;
}

const acceptanceDateOf = (
  project: Pick<ProjectListItem, "plannedAcceptanceDate" | "plannedEndDate">,
): string => project.plannedAcceptanceDate || project.plannedEndDate || "";

const calcPlannedMarginPercent = (
  plannedPnL: string | undefined,
  contractRevenue: string | undefined,
): number | null => {
  if (!plannedPnL || !contractRevenue) return null;
  const rev = Number(contractRevenue);
  const pnl = Number(plannedPnL);
  if (!Number.isFinite(rev) || !Number.isFinite(pnl) || rev === 0) return null;
  return Math.round((pnl / rev) * 10000) / 100;
};

export const readProjectFigures = (
  project: Pick<
    ProjectListItem,
    | "latestFinance"
    | "progressPercent"
    | "estimatedManMonths"
    | "startDate"
    | "plannedAcceptanceDate"
    | "plannedEndDate"
  >,
): ProjectFigures => {
  const finance = project.latestFinance;
  const revenueBillion = vndStringToBillion(finance?.recognizedRevenueCumulative);
  const budgetBillion = vndStringToBillion(finance?.budgetCost);
  const actualBillion = vndStringToBillion(finance?.actualCostCumulative);
  const plannedPnlBillion = vndStringToBillion(finance?.plannedPnL);
  const forecastPnlBillion = vndStringToBillion(finance?.forecastPnL);
  const marginPercent = calcPlannedMarginPercent(finance?.plannedPnL, finance?.contractRevenue);
  const budgetUsagePercent = finance?.budgetUsagePercent ?? null;
  const durationMonths = getDurationMonths(project.startDate ?? "", acceptanceDateOf(project));
  const costPerManMonthMillion =
    budgetBillion !== null && project.estimatedManMonths > 0
      ? (budgetBillion / project.estimatedManMonths) * 1000
      : null;

  return {
    revenueBillion,
    budgetBillion,
    actualBillion,
    plannedPnlBillion,
    forecastPnlBillion,
    marginPercent,
    budgetUsagePercent,
    isCostOverrun:
      budgetUsagePercent !== null &&
      budgetUsagePercent - project.progressPercent > COST_BURN_TOLERANCE_PERCENT,
    durationMonths,
    costPerManMonthMillion,
  };
};

export const getPnlToneClass = (value: number | null): string => {
  if (value === null) return "text-muted-foreground";
  return value < 0 ? "text-destructive" : "text-success";
};

export type ProjectScheduleState =
  | { kind: "done" }
  | { kind: "unset" }
  | { kind: "today" }
  | { kind: "remaining"; days: number }
  | { kind: "overdue"; days: number };

/** Đếm ngày tới hạn nghiệm thu theo giờ Việt Nam. Không quyết định `scheduleStatus`. */
export const getProjectScheduleState = (
  project: Pick<ProjectListItem, "status" | "plannedAcceptanceDate">,
  today: string = todayInBusinessZone(),
): ProjectScheduleState => {
  if (
    project.status === PROJECT_LIFECYCLE.ACCEPTED ||
    project.status === PROJECT_LIFECYCLE.CANCELLED
  ) {
    return { kind: "done" };
  }
  if (!project.plannedAcceptanceDate) return { kind: "unset" };
  const daysLeft = dayjs(project.plannedAcceptanceDate).diff(dayjs(today), "day");
  if (daysLeft === 0) return { kind: "today" };
  if (daysLeft < 0) return { kind: "overdue", days: Math.abs(daysLeft) };
  return { kind: "remaining", days: daysLeft };
};

export const industryLabel = (industries: ProjectListItem["industries"]): string =>
  industries.length > 0 ? industries.map((industry) => industry.name).join(", ") : EM_DASH;

export const hasFinance = (
  finance: LatestFinanceSummary | null | undefined,
): finance is LatestFinanceSummary => finance !== null && finance !== undefined;
