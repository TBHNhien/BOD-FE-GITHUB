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
  ON_TRACK: "var(--success)",
  AT_RISK: "var(--warning)",
  DELAYED: "var(--destructive)",
  NOT_ASSESSED: "var(--muted-foreground)",
};

export const projectDashboardYearOptions = (): string[] => {
  const current = new Date().getFullYear();
  return Array.from({ length: 6 }, (_, i) => String(current + 1 - i));
};
