import { STEP_KEYS } from "../constants/workflow.constants";
import type { QuotationItem, WorkflowProcess, WorkflowStepKey } from "../types/workflow.type";

export const quotationTotal = (items: readonly QuotationItem[]): number =>
  items.reduce((sum, item) => sum + (Number.isFinite(item.amount) ? item.amount : 0), 0);

export const doneCount = (process: WorkflowProcess): number =>
  STEP_KEYS.filter((key) => process.stepStatus[key] === "done").length;

/** Bước đang xử lý: bước đầu tiên chưa hoàn thành (xong hết thì là bước cuối). */
export const currentStep = (process: WorkflowProcess): WorkflowStepKey =>
  STEP_KEYS.find((key) => process.stepStatus[key] !== "done") ?? STEP_KEYS[STEP_KEYS.length - 1];

export type CompletionBlocker =
  | "previousNotDone"
  | "needRequirement"
  | "needDocuments"
  | "needQuotationItems"
  | "contractNotApproved";

/** Lý do chưa thể đánh dấu hoàn thành bước (`null` = được phép). Dùng cho nút "Hoàn thành bước". */
export const completionBlocker = (
  process: WorkflowProcess,
  key: WorkflowStepKey,
): CompletionBlocker | null => {
  const index = STEP_KEYS.indexOf(key);
  if (index > 0 && process.stepStatus[STEP_KEYS[index - 1]] !== "done") return "previousNotDone";
  if (key === "PROPOSAL" && !process.proposal.requirement.trim()) return "needRequirement";
  if (key === "DOCUMENTS" && process.documents.length === 0) return "needDocuments";
  if (key === "QUOTATION" && process.quotation.items.length === 0) return "needQuotationItems";
  if (key === "CONTRACT" && process.contract.approvalStatus !== "approved") {
    return "contractNotApproved";
  }
  return null;
};

/** Mở lại bước chỉ khi bước sau chưa hoàn thành (không đảo ngược quy trình đã đi tiếp). */
export const canReopenStep = (process: WorkflowProcess, key: WorkflowStepKey): boolean => {
  const next = STEP_KEYS[STEP_KEYS.indexOf(key) + 1];
  return next === undefined || process.stepStatus[next] !== "done";
};
