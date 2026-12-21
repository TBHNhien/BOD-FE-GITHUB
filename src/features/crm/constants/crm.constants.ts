import type { StatusTone } from "@/shared/components";
import type {
  CrmHasIndustries,
  CrmLeadNeedType,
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

export const CRM_LEAD_NEED_TYPES: readonly CrmLeadNeedType[] = [
  "PROJECT",
  "SAAS",
  "DIGITAL_TRANSFORMATION",
  "OTHER",
];

export const normalizeLeadNeedType = (raw?: string | null): CrmLeadNeedType | null => {
  if (!raw) return null;
  const upper = raw.trim().toUpperCase();
  if (!upper) return null;
  const canonical = upper === "OTHERS" ? "OTHER" : upper;
  return (CRM_LEAD_NEED_TYPES as readonly string[]).includes(canonical)
    ? (canonical as CrmLeadNeedType)
    : null;
};

/** Các lĩnh vực của Lead/Khách hàng nối bằng ", "; bản ghi cũ chưa có `industries` thì dùng `industryName`. Rỗng → "". */
export const formatIndustryNames = (
  item: CrmHasIndustries & { industryName?: string | null },
): string => {
  const names = (item.industries ?? []).map((industry) => industry.name).filter(Boolean);
  return names.length > 0 ? names.join(", ") : (item.industryName ?? "");
};

export const CRM_LEAD_STATUSES: readonly CrmLeadStatus[] = [
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "DISQUALIFIED",
  "CONVERTED",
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
  "PROPOSAL",
  "QUOTATION",
  "NEGOTIATION",
];

export const CRM_ALL_STAGES: readonly CrmPipelineStage[] = [
  ...CRM_OPEN_STAGES,
  "CLOSED_WON",
  "CLOSED_LOST",
];

export const normalizeCrmStage = (stage: string): CrmPipelineStage => {
  const upper = stage.trim().toUpperCase();
  if (upper === "EVALUATION") return "DISCOVERY";
  if ((CRM_ALL_STAGES as readonly string[]).includes(upper)) return upper as CrmPipelineStage;
  return "DISCOVERY";
};

export const CRM_WORKFLOW_STEPS: readonly CrmWorkflowStep[] = [
  "QUALIFY",
  "PROPOSAL",
  "NEGOTIATE",
  "CONTRACT",
];

export type CrmProgressStep = CrmOpenPipelineStage | Extract<CrmWorkflowStep, "CONTRACT">;

export const CRM_PROGRESS_STEPS: readonly CrmProgressStep[] = [
  "DISCOVERY",
  "PROPOSAL",
  "QUOTATION",
  "NEGOTIATION",
  "CONTRACT",
];

export const resolveCrmProgressStepIndex = (stage: CrmPipelineStage): number => {
  const normalized = normalizeCrmStage(stage);
  if (normalized === "DISCOVERY") return 0;
  if (normalized === "PROPOSAL") return 1;
  if (normalized === "QUOTATION") return 2;
  if (normalized === "NEGOTIATION") return 3;
  if (normalized === "CLOSED_WON") return 4;
  return -1;
};

export const CRM_STAGE_DEFAULT_PROBABILITY: Record<CrmPipelineStage, number> = {
  DISCOVERY: 20,
  PROPOSAL: 40,
  QUOTATION: 60,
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

export type CrmLeadConversionKey = "opty" | "won" | "lost";

/** Lead đã chuyển đổi thành gì, theo stage Opty BE trả về; `null` → giữ nhãn chung "Đã Chuyển Đổi". */
export const resolveLeadConversion = (
  stage: CrmPipelineStage | null | undefined,
): { key: CrmLeadConversionKey; tone: StatusTone } | null => {
  if (!stage) return null;
  if (stage === "CLOSED_WON") return { key: "won", tone: "success" };
  if (stage === "CLOSED_LOST") return { key: "lost", tone: "danger" };
  return { key: "opty", tone: "info" };
};

export const CRM_STAGE_TONE: Record<CrmPipelineStage, StatusTone> = {
  DISCOVERY: "info",
  PROPOSAL: "warning",
  QUOTATION: "info",
  NEGOTIATION: "success",
  CLOSED_WON: "success",
  CLOSED_LOST: "danger",
};

export const CRM_STAGE_COLOR: Record<CrmOpenPipelineStage, string> = {
  DISCOVERY: "var(--chart-4)",
  PROPOSAL: "var(--chart-2)",
  QUOTATION: "var(--chart-3)",
  NEGOTIATION: "var(--chart-1)",
};

/** Màu cố định theo mã trạng thái Lead (status-breakdown). */
export const CRM_LEAD_STATUS_COLOR: Record<CrmLeadStatus, string> = {
  NEW: "var(--chart-4)",
  CONTACTED: "var(--chart-2)",
  QUALIFIED: "var(--chart-3)",
  DISQUALIFIED: "var(--muted-foreground)",
  CONVERTED: "var(--chart-1)",
};

export const CRM_PIPELINE_STAGE_COLOR: Record<CrmPipelineStage, string> = {
  DISCOVERY: "var(--chart-4)",
  PROPOSAL: "var(--chart-5)",
  QUOTATION: "var(--chart-2)",
  NEGOTIATION: "var(--chart-1)",
  CLOSED_WON: "var(--success)",
  CLOSED_LOST: "var(--destructive)",
};

export const CRM_CUSTOMER_STATUS_COLOR: Record<string, string> = {
  ACTIVE: "var(--chart-1)",
  INACTIVE: "var(--muted-foreground)",
};

export const resolveStatusBreakdownColor = (
  bucket: "leads" | "opportunities" | "customers",
  status: string,
): string => {
  const key = status.trim().toUpperCase();
  if (bucket === "leads" && key in CRM_LEAD_STATUS_COLOR) {
    return CRM_LEAD_STATUS_COLOR[key as CrmLeadStatus];
  }
  if (bucket === "opportunities" && key in CRM_PIPELINE_STAGE_COLOR) {
    return CRM_PIPELINE_STAGE_COLOR[key as CrmPipelineStage];
  }
  if (bucket === "customers") {
    return CRM_CUSTOMER_STATUS_COLOR[key] ?? "var(--chart-5)";
  }
  return "var(--chart-5)";
};

export const CRM_OPPORTUNITY_TYPE_TONE: Record<CrmOpportunityType, StatusTone> = {
  NEW_BUSINESS: "info",
  CROSS_SELL: "warning",
  UPSELL: "success",
};

export const CRM_NEED_TYPE_TONE: Record<CrmLeadNeedType, StatusTone> = {
  PROJECT: "info",
  SAAS: "success",
  DIGITAL_TRANSFORMATION: "warning",
  OTHER: "neutral",
};

export const CRM_CLOSE_WON_BILLING_CYCLES = ["MONTHLY", "QUARTERLY", "YEARLY"] as const;

export const CRM_CLOSE_WON_SAAS_STATUSES = ["NEW", "ACTIVE"] as const;

export const resolveCustomerStatusTone = (status: string): StatusTone => {
  const normalized = status.trim().toUpperCase();
  if (normalized === "ACTIVE") return "success";
  if (normalized === "DRAFT") return "warning";
  if (normalized === "INACTIVE" || normalized === "SUSPENDED") return "danger";
  return "neutral";
};
