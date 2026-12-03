import type { ProjectScheduleStatus } from "@/features/projects";
import type { ProjectDashboardFeaturedTab } from "../types/project-dashboard.type";

export const FEATURED_TAB_VALUES = [
  "ALL",
  "IN_PROGRESS",
  "COMPLETED",
  "DELAYED",
] as const satisfies readonly ProjectDashboardFeaturedTab[];

export type FeaturedTabUi = (typeof FEATURED_TAB_VALUES)[number];

export const SCHEDULE_COLOR: Record<ProjectScheduleStatus, string> = {
  ON_TRACK: "var(--chart-1)",
  AT_RISK: "var(--chart-2)",
  DELAYED: "var(--destructive)",
  NOT_ASSESSED: "var(--muted-foreground)",
};

export const projectDashboardYearOptions = (): string[] => {
  const current = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => String(current + 1 - i));
};

export const BILLION_VND = 1_000_000_000;

export const toBillionVnd = (amount: number): number => amount / BILLION_VND;
