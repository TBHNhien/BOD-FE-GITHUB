import type { StatusTone } from "@/shared/components";
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "../constants/project.constants";

export const LIFECYCLE_TONE: Record<ProjectLifecycleStatus, StatusTone> = {
  PLANNED: "info",
  IN_PROGRESS: "success",
  ON_HOLD: "warning",
  ACCEPTED: "neutral",
  CANCELLED: "danger",
};

/** Màu cột và thẻ Kanban theo trạng thái. */
export const LIFECYCLE_COLOR: Record<ProjectLifecycleStatus, string> = {
  PLANNED: "var(--chart-4)",
  IN_PROGRESS: "var(--chart-1)",
  ON_HOLD: "var(--chart-2)",
  ACCEPTED: "var(--chart-5)",
  CANCELLED: "var(--destructive)",
};

export const SCHEDULE_TONE: Record<ProjectScheduleStatus, StatusTone> = {
  NOT_ASSESSED: "neutral",
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
};
