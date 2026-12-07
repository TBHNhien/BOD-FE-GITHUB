import type { StatusTone } from "@/shared/components";
import type { AccountingDocumentStatus } from "../types/accounting-document.type";

export const ACCOUNTING_STATUS_TONE: Record<AccountingDocumentStatus, StatusTone> = {
  RECONCILING: "warning",
  CLOSED: "success",
};
