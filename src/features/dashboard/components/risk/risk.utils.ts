import type { ProgressTone, StatusTone } from "@/shared/components";
import type { RiskScale, RiskStatus } from "../../types/risk.type";

export const RISK_SCALE_ORDER: readonly RiskScale[] = [
  "veryHigh",
  "high",
  "medium",
  "low",
  "veryLow",
];

export const RISK_LEVEL_TONE: Record<RiskScale, StatusTone> = {
  veryHigh: "danger",
  high: "danger",
  medium: "warning",
  low: "success",
  veryLow: "info",
};

export const RISK_LEVEL_PROGRESS: Record<RiskScale, ProgressTone> = {
  veryHigh: "danger",
  high: "brand",
  medium: "warning",
  low: "success",
  veryLow: "info",
};

export const RISK_LEVEL_COLOR: Record<RiskScale, string> = {
  veryHigh: "var(--destructive)",
  high: "var(--chart-3)",
  medium: "var(--chart-2)",
  low: "var(--chart-1)",
  veryLow: "var(--chart-4)",
};

export const RISK_STATUS_TONE: Record<RiskStatus, StatusTone> = {
  processing: "success",
  overdue: "danger",
  monitoring: "warning",
  resolved: "success",
};

export const RISK_STATUS_TEXT: Record<RiskStatus, string> = {
  processing: "text-primary",
  overdue: "text-destructive",
  monitoring: "text-warning",
  resolved: "text-success",
};
