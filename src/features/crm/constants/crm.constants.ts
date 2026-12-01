import type { StatusTone } from "@/shared/components";
import type {
  CrmLeadPriority,
  CrmLeadSource,
  CrmLeadStatus,
  CrmOpenPipelineStage,
  CrmOpportunityType,
  CrmPipelineStage,
  CrmWorkflowStep,
} from "../types/crm.type";

export const CRM_LEAD_SOURCES: readonly CrmLeadSource[] = [
  "WEBSITE",
  "MANUAL",
  "IMPORT",
  "OCR",
  "REFERRAL",
  "EVENT",
  "OTHER",
];

export const CRM_LEAD_PRIORITIES: readonly CrmLeadPriority[] = ["HIGH", "MEDIUM", "LOW"];

export const CRM_LEAD_STATUSES: readonly CrmLeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "CONVERTED",
  "DISQUALIFIED",
];

export const CRM_EDITABLE_LEAD_STATUSES: readonly Exclude<CrmLeadStatus, "CONVERTED">[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "DISQUALIFIED",
];

export const CRM_OPPORTUNITY_TYPES: readonly CrmOpportunityType[] = [
  "NEW_BUSINESS",
  "CROSS_SELL",
  "UPSELL",
];

export const CRM_CROSS_SELL_TYPES: readonly Extract<CrmOpportunityType, "CROSS_SELL" | "UPSELL">[] =
  ["CROSS_SELL", "UPSELL"];

export const CRM_OPEN_STAGES: readonly CrmOpenPipelineStage[] = [
  "DISCOVERY",
  "EVALUATION",
  "PROPOSAL",
  "NEGOTIATION",
];

export const CRM_ALL_STAGES: readonly CrmPipelineStage[] = [
  ...CRM_OPEN_STAGES,
  "CLOSED_WON",
  "CLOSED_LOST",
];

export const CRM_WORKFLOW_STEPS: readonly CrmWorkflowStep[] = [
  "QUALIFY",
  "PROPOSAL",
  "NEGOTIATE",
  "CONTRACT",
];

export const CRM_STAGE_DEFAULT_PROBABILITY: Record<CrmPipelineStage, number> = {
  DISCOVERY: 20,
  EVALUATION: 40,
  PROPOSAL: 60,
  NEGOTIATION: 80,
  CLOSED_WON: 100,
  CLOSED_LOST: 0,
};

export const CRM_PRIORITY_TONE: Record<CrmLeadPriority, StatusTone> = {
  HIGH: "danger",
  MEDIUM: "warning",
  LOW: "neutral",
};

export const CRM_LEAD_STATUS_TONE: Record<CrmLeadStatus, StatusTone> = {
  NEW: "info",
  CONTACTED: "warning",
  QUALIFIED: "success",
  CONVERTED: "success",
  DISQUALIFIED: "neutral",
};

export const CRM_STAGE_TONE: Record<CrmPipelineStage, StatusTone> = {
  DISCOVERY: "info",
  EVALUATION: "warning",
  PROPOSAL: "info",
  NEGOTIATION: "success",
  CLOSED_WON: "success",
  CLOSED_LOST: "danger",
};

export const CRM_STAGE_COLOR: Record<CrmOpenPipelineStage, string> = {
  DISCOVERY: "var(--chart-4)",
  EVALUATION: "var(--chart-2)",
  PROPOSAL: "var(--chart-3)",
  NEGOTIATION: "var(--chart-1)",
};

export const CRM_OPPORTUNITY_TYPE_TONE: Record<CrmOpportunityType, StatusTone> = {
  NEW_BUSINESS: "info",
  CROSS_SELL: "warning",
  UPSELL: "success",
};

export const resolveCustomerStatusTone = (status: string): StatusTone => {
  const normalized = status.trim().toUpperCase();
  if (normalized === "ACTIVE") return "success";
  if (normalized === "INACTIVE" || normalized === "SUSPENDED") return "danger";
  return "warning";
};
