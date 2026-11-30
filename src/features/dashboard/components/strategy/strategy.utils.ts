import type { ProgressTone, StatusTone } from "@/shared/components";
import type { OkrPriority, OkrStatus } from "../../types/strategy.type";

export const OKR_STATUS_TONE: Record<OkrStatus, StatusTone> = {
  onTrack: "success",
  atRisk: "warning",
  delayed: "danger",
  done: "info",
};

export const OKR_PRIORITY_TONE: Record<OkrPriority, StatusTone> = {
  high: "danger",
  medium: "warning",
  low: "neutral",
};

export const OKR_PROGRESS_TONE: Record<OkrStatus, ProgressTone> = {
  onTrack: "success",
  atRisk: "warning",
  delayed: "danger",
  done: "success",
};

export const OKR_STATUS_TEXT: Record<OkrStatus, string> = {
  onTrack: "text-success",
  atRisk: "text-warning",
  delayed: "text-destructive",
  done: "text-success",
};

/** Màu phân khúc biểu đồ vòng theo token `--chart-*`. */
export const SEGMENT_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const;
