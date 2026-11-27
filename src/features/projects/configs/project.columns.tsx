import type { StatusTone } from "@/shared/components";
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "../constants/project.constants";

export const LIFECYCLE_TONE: Record<ProjectLifecycleStatus, StatusTone> = {
  PLANNED: "info",
  IN_PROGRESS: "success",
  ON_HOLD: "warning",
  ACCEPTED: "neutral",
  CANCELLED: "danger",
};

export const SCHEDULE_TONE: Record<ProjectScheduleStatus, StatusTone> = {
  NOT_ASSESSED: "neutral",
  ON_TRACK: "success",
  AT_RISK: "warning",
  DELAYED: "danger",
};
