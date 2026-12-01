/**
 * 6.4 Workflow & Phê duyệt — 1 quy trình = 1 hồ sơ khách hàng đi qua 5 bước:
 * Tiếp nhận đề xuất → Soạn tài liệu → Báo giá (kèm chi phí từng hạng mục) → Hợp đồng (duyệt) → Triển khai dự án.
 * BE chưa có API: dữ liệu mock `/api/mock/settings/workflows`.
 */
export type WorkflowStepKey = "PROPOSAL" | "DOCUMENTS" | "QUOTATION" | "CONTRACT" | "DEPLOYMENT";

export type StepStatus = "pending" | "in_progress" | "done";

export type QuotationCategory =
  "PERSONNEL" | "INFRASTRUCTURE_CLOUD" | "EQUIPMENT_IOT" | "OPERATIONS" | "OTHER";

export type DocumentStatus = "draft" | "final";

export type ContractApproval = "draft" | "pending" | "approved" | "rejected";

export interface ProposalStep {
  /** `YYYY-MM-DD` */
  receivedDate: string;
  contactPerson: string;
  requirement: string;
  owner: string;
}

export interface WorkflowDocument {
  name: string;
  status: DocumentStatus;
}

export interface QuotationItem {
  name: string;
  category: QuotationCategory;
  /** VND */
  amount: number;
}

export interface QuotationStep {
  items: QuotationItem[];
  /** Ngày gửi báo giá, rỗng = chưa gửi. */
  sentDate: string;
  validDays: number;
}

export interface ContractStep {
  contractNo: string;
  signedDate: string;
  approvalStatus: ContractApproval;
  approver: string;
}

export interface DeploymentStep {
  projectName: string;
  manager: string;
  startDate: string;
  plannedEndDate: string;
}

export interface WorkflowProcess {
  id: number;
  code: string;
  customerName: string;
  title: string;
  stepStatus: Record<WorkflowStepKey, StepStatus>;
  proposal: ProposalStep;
  documents: WorkflowDocument[];
  quotation: QuotationStep;
  contract: ContractStep;
  deployment: DeploymentStep;
}

/** Cập nhật từng phần (mỗi bước lưu riêng) — chỉ gửi phần thay đổi. */
export type WorkflowPatch = Partial<Omit<WorkflowProcess, "id" | "code">>;

export interface WorkflowCreatePayload {
  customerName: string;
  title: string;
}

export interface WorkflowListResult {
  items: WorkflowProcess[];
}
