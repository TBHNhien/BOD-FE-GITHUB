import dayjs from "dayjs";
import { COST_BURN_TOLERANCE_PERCENT, PROJECT_STATUS } from "../constants/project.constants";
import type { ProjectRecord } from "../types/project.type";

export type ProjectMetricsInput = Pick<
  ProjectRecord,
  | "contractValue"
  | "costBudget"
  | "actualCost"
  | "headcount"
  | "manMonths"
  | "progress"
  | "startDate"
  | "endDate"
>;

export interface ProjectMetrics {
  plannedPnl: number;
  plannedMarginPercent: number;
  /** Chi phí dự báo khi hoàn thành = chi phí thực tế ÷ tiến độ (EAC theo tốc độ giải ngân hiện tại). */
  forecastCost: number;
  forecastPnl: number;
  costUsedPercent: number;
  isCostOverrun: boolean;
  durationMonths: number;
  suggestedManMonths: number;
  costPerManMonthMillion: number;
}

const roundOne = (value: number): number => Math.round(value * 10) / 10;

export const getDurationMonths = (startDate: string, endDate: string): number => {
  const start = dayjs(startDate);
  const end = dayjs(endDate);
  if (!start.isValid() || !end.isValid() || end.isBefore(start)) return 0;
  return roundOne(end.diff(start, "month", true));
};

export const computeProjectMetrics = (input: ProjectMetricsInput): ProjectMetrics => {
  const { contractValue, costBudget, actualCost, headcount, manMonths, progress } = input;

  const plannedPnl = roundOne(contractValue - costBudget);
  const plannedMarginPercent = contractValue > 0 ? (plannedPnl / contractValue) * 100 : 0;

  const forecastCost = progress > 0 ? actualCost / (progress / 100) : costBudget;
  const forecastPnl = roundOne(contractValue - forecastCost);

  const costUsedPercent = costBudget > 0 ? (actualCost / costBudget) * 100 : 0;
  const durationMonths = getDurationMonths(input.startDate, input.endDate);

  return {
    plannedPnl,
    plannedMarginPercent,
    forecastCost: roundOne(forecastCost),
    forecastPnl,
    costUsedPercent,
    isCostOverrun: costUsedPercent - progress > COST_BURN_TOLERANCE_PERCENT,
    durationMonths,
    suggestedManMonths: roundOne(headcount * durationMonths),
    costPerManMonthMillion: manMonths > 0 ? (costBudget / manMonths) * 1000 : 0,
  };
};

export const getPnlToneClass = (value: number): string =>
  value < 0 ? "text-destructive" : "text-success";

export type ProjectScheduleState =
  { kind: "done" } | { kind: "remaining"; days: number } | { kind: "overdue"; days: number };

export const getProjectScheduleState = (
  project: Pick<ProjectRecord, "endDate" | "status">,
): ProjectScheduleState => {
  if (project.status === PROJECT_STATUS.COMPLETED) return { kind: "done" };
  const daysLeft = dayjs(project.endDate).diff(dayjs().startOf("day"), "day");
  if (daysLeft < 0) return { kind: "overdue", days: Math.abs(daysLeft) };
  return { kind: "remaining", days: daysLeft };
};
