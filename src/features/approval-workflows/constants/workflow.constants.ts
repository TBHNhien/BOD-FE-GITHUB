import type {
  ContractApproval,
  DocumentStatus,
  QuotationCategory,
  WorkflowStepKey,
} from "../types/workflow.type";

/** Thứ tự bước cố định của quy trình. */
export const STEP_KEYS: readonly WorkflowStepKey[] = [
  "PROPOSAL",
  "DOCUMENTS",
  "QUOTATION",
  "CONTRACT",
  "DEPLOYMENT",
];

export const isStepKey = (value: string): value is WorkflowStepKey =>
  (STEP_KEYS as readonly string[]).includes(value);

/** Cùng 5 nhóm với Chi phí doanh nghiệp (6.3) — nhãn lấy từ `companyExpenses.category.*`. */
export const QUOTATION_CATEGORIES: readonly QuotationCategory[] = [
  "PERSONNEL",
  "INFRASTRUCTURE_CLOUD",
  "EQUIPMENT_IOT",
  "OPERATIONS",
  "OTHER",
];

export const DOCUMENT_STATUSES: readonly DocumentStatus[] = ["draft", "final"];

export const CONTRACT_APPROVALS: readonly ContractApproval[] = [
  "draft",
  "pending",
  "approved",
  "rejected",
];
