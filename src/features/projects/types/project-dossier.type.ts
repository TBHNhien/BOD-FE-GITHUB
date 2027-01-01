import type { UserSalutation } from "@/shared/types/user-salutation";
import type { ProjectContact } from "@/features/partners";
import type {
  ProjectContractStatus,
  ProjectLifecycleStatus,
  ProjectPhaseStatus,
} from "../constants/project.constants";
import type {
  ProjectContract,
  ProjectPhase,
  ProjectPhaseFinance,
  ProjectSaasSubscription,
} from "./project.type";

export type UpdateOrigin = "MANUAL" | "ACCEPTANCE" | "ADDENDUM" | "SYSTEM";

/** Mã loại hồ sơ FE đã có nhãn (FE_PROJECT_DOCUMENT_TYPES_CONTRACT.md). Danh sách thật lấy từ lookup `documentTypes`. */
export const KNOWN_PROJECT_DOCUMENT_KINDS = [
  "CONTRACT",
  "ADDENDUM",
  "SOW",
  "ACCEPTANCE",
  "LIQUIDATION",
  "INVOICE",
  "PAYMENT_REQUEST",
] as const;

export type KnownProjectDocumentKind = (typeof KNOWN_PROJECT_DOCUMENT_KINDS)[number];

/** BE có thể trả thêm mã mới chưa có nhãn — vẫn nhận để hiển thị nguyên mã. */
export type ProjectDocumentKind = KnownProjectDocumentKind | (string & {});

export const isKnownProjectDocumentKind = (code: string): code is KnownProjectDocumentKind =>
  (KNOWN_PROJECT_DOCUMENT_KINDS as readonly string[]).includes(code);

export interface ProjectDocumentFile {
  fileAttachmentId: number;
  fileName: string;
  size: number;
  contentType: string | null;
  downloadUrl: string;
}

export interface ProjectDocumentItem {
  id: number;
  projectId: number;
  type: ProjectDocumentKind;
  displayName: string;
  documentStatus: string | null;
  documentDate: string | null;
  notes: string | null;
  phaseId: number | null;
  file: ProjectDocumentFile;
}

export interface ProjectDocumentList {
  projectId: number;
  projectRevision: number;
  items: ProjectDocumentItem[];
}

export interface SaveProjectDocumentPayload {
  type: ProjectDocumentKind;
  fileAttachmentId?: number | null;
  phaseId?: number | null;
  displayName?: string | null;
  documentStatus?: string | null;
  documentDate?: string | null;
  notes?: string | null;
  expectedProjectRevision: number;
}

export type DossierDocumentStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "PENDING_SIGNATURE"
  | "PENDING_CONFIRMATION"
  | "SIGNED"
  | "CONFIRMED"
  | "CANCELLED"
  | "VOIDED"
  | "SUPERSEDED";

export interface ExpectedRevisionPayload {
  expectedProjectRevision: number;
}

export interface ProjectDossierMutationResult {
  id: number;
  projectRevision: number;
  status: string;
  details?: unknown;
}

export interface DossierTransitionPayload extends ExpectedRevisionPayload {
  reason?: string | null;
}

export type DocumentFileRole = "DRAFT" | "SIGNED_COPY" | "CONFIRMATION_EVIDENCE" | "SUPPORTING";

export type DossierLifecycleAction =
  "submit" | "returnToDraft" | "cancel" | "void" | "replacementDraft";

export type DossierLifecycleTarget =
  | { kind: "addendum"; addendumId: number }
  | { kind: "acceptance"; acceptanceId: number }
  | { kind: "sowVersion"; sowId: number; versionId: number };

export interface DocumentFileAttachment {
  fileAttachmentId: number;
  fileRole: DocumentFileRole;
  caption: string | null;
  fileName: string;
  size?: number | null;
  sizeBytes?: number | null;
  contentType: string;
  attachedByUserId: number | null;
  attachedAt: string;
  downloadUrl?: string | null;
}

/** Tệp vừa tải lên kho hồ sơ, chờ gắn vào chứng từ bằng `attach*File`. */
export interface UploadedDocumentFile {
  fileAttachmentId: number;
  fileName?: string;
  contentType?: string;
  size?: number | null;
  sizeBytes?: number | null;
}

export interface DocumentFilesUploadResult {
  projectRevision: number;
  files: UploadedDocumentFile[];
}

export interface AttachFilePayload extends ExpectedRevisionPayload {
  fileRole: DocumentFileRole;
  caption?: string | null;
}

export type DocumentFileTarget =
  | { kind: "contract" }
  | { kind: "addendum"; addendumId: number }
  | { kind: "acceptance"; acceptanceId: number }
  | { kind: "sowVersion"; sowId: number; versionId: number };

export interface AttachFileResult {
  projectRevision?: number | null;
}

export interface DossierListParams {
  q?: string;
  status?: string;
  phaseId?: number;
  fromDate?: string;
  toDate?: string;
  missingSignedCopy?: boolean;
  page?: number;
  pageSize?: number;
}

export interface DossierListResult<T> {
  items: T[];
  page: number;
  size: number;
  total: number;
  totalPages: number;
}

export interface ProjectOverviewContract {
  contractNumber: string | null;
  status: ProjectContractStatus | null;
  baselineContractValue: string | null;
  addendumValueDelta: string | null;
  currentContractValue: string | null;
  currency: string;
  termsAsOfDate: string | null;
  missingSignedCopy: boolean;
}

/* ── GET /api/projects/{id}/overview?year&asOfDate — Chi Tiết Dự Án 360° (BE develop 07/12/2026) ── */

/** Tiền BE trả dạng số; để trống = chưa có số (khác 0). */
type Money = number | string | null;

export interface ProjectOverviewQuery {
  year?: number;
  /** `yyyy-MM-dd`, BE tự chặn không vượt hôm nay. */
  asOfDate?: string;
}

export type ProjectCostCategory =
  | "PERSONNEL"
  | "INFRA_CLOUD"
  | "EQUIPMENT_IOT"
  | "OUTSOURCE"
  | "OPERATIONS"
  | "COMMISSION"
  | "OTHER";
/** Trạng thái thanh toán người dùng chọn trên Phase (`null` = chưa chọn); BE không còn tự tính. */
export type ProjectPaymentStatus = NonNullable<ProjectPhase["paymentStatus"]>;
export type ProjectOverviewWarning =
  | "CONTRACT_MISSING"
  | "CUSTOMER_MISSING"
  | "FINANCE_INCOMPLETE"
  | "PHASE_VALUES_DIFFER_FROM_CONTRACT"
  | "GENERAL_FINANCE_UNALLOCATED_ONLY"
  /** Còn Phase ở mô hình tài chính cũ: cần người dùng rà soát và xác nhận thực thu chưa VAT. */
  | "LEGACY_PHASE_FINANCE_REQUIRES_REVIEW";

export interface ProjectOverviewFinance {
  contractRevenue: Money;
  recognizedRevenueCumulative: Money;
  actualCostCumulative: Money;
  actualPnL: Money;
  profitMarginPercent: Money;
  receivedAmountCumulative: Money;
  paidCostCumulative: Money;
  netCashFlow: Money;
  currency: string;
}

/** Mã mốc Tiến Trình (FE_PROJECT_MILESTONES_API.md): 1 KickOff · 2 Final Requirement · 3 Develop · 4 UAT · 5 GoLive. */
export const PROJECT_MILESTONE_TYPES = [1, 2, 3, 4, 5] as const;
export type ProjectMilestoneType = (typeof PROJECT_MILESTONE_TYPES)[number];

/** Khoá nhãn i18n theo mã mốc — giao diện luôn tra qua đây, mã số chỉ dùng khi giao tiếp API. */
export const PROJECT_MILESTONE_KEY: Record<
  ProjectMilestoneType,
  "kickoff" | "finalRequirement" | "develop" | "uat" | "golive"
> = { 1: "kickoff", 2: "finalRequirement", 3: "develop", 4: "uat", 5: "golive" };

/** Trạng thái mốc (nhập thủ công, BE lưu): 1 Chưa Bắt Đầu · 2 Đang Thực Hiện · 3 Hoàn Thành. */
export const PROJECT_MILESTONE_STATUSES = [1, 2, 3] as const;
export type ProjectMilestoneStatus = (typeof PROJECT_MILESTONE_STATUSES)[number];

/** Khoá trạng thái theo mã BE — FE dùng thẳng để map nhãn và màu, không tự suy từ ngày. */
export const PROJECT_MILESTONE_STATUS_KEY: Record<
  ProjectMilestoneStatus,
  "pending" | "current" | "done"
> = { 1: "pending", 2: "current", 3: "done" };

/** Ngày của một mốc — phần chung giữa request và response. */
export interface ProjectMilestone {
  type: ProjectMilestoneType;
  /** `YYYY-MM-DD`; `null` = chưa nhập. */
  plannedDate: string | null;
  actualDate: string | null;
}

/** Phần tử gửi lên PUT: luôn gửi cả 2 ngày (`null` = xoá); `status` bỏ trống / `null` = chỉ sửa ngày, giữ trạng thái. */
export interface ProjectMilestoneWrite extends ProjectMilestone {
  status?: ProjectMilestoneStatus | null;
}

/** Phần tử BE trả về (GET overview / GET-PUT milestones của giai đoạn) — luôn có `status`. */
export interface ProjectMilestoneView extends ProjectMilestone {
  status: ProjectMilestoneStatus;
}

export interface ProjectMilestonesTimeline {
  /** Mã mốc DUY NHẤT có `status: 2`; `null` khi không có hoặc có nhiều mốc đang thực hiện. */
  currentMilestone: ProjectMilestoneType | null;
  milestones: ProjectMilestoneView[];
}

/** `PUT /projects/{id}/phases/{phaseId}/milestones` — BE từ chối field lạ (`currentMilestone` → 400). */
export interface SaveProjectMilestonesPayload {
  expectedProjectRevision: number;
  milestones: ProjectMilestoneWrite[];
}

/** GET / PUT Tiến Trình của một giai đoạn (FE_PROJECT_PHASE_MILESTONES_CONTRACT.md). */
export interface ProjectMilestonesResult extends ProjectMilestonesTimeline {
  /** Giai đoạn của response — đối chiếu khi người dùng đổi giai đoạn liên tiếp. */
  phaseId: number;
  projectRevision: number;
}

export interface ProjectOverview {
  projectId: number;
  projectRevision: number;
  asOfDate: string;
  metadataScope: "CURRENT";
  project: {
    id: number;
    code: string;
    name: string;
    description: string | null;
    objective: string | null;
    architectureType: string | null;
    status: ProjectLifecycleStatus;
    scheduleStatus: string | null;
    progressPercent: Money;
    plannedProgressPercent: Money;
    progressReportDate: string | null;
    startDate: string | null;
    plannedEndDate: string | null;
    actualStartDate: string | null;
    actualEndDate: string | null;
    /** Lĩnh vực DỰ ÁN; `null` khi dự án có 0 hoặc > 1 lĩnh vực (FE_PROJECT_360_MAPPING.md). */
    industry: { id: number; code: string; name: string } | null;
    contacts: ProjectContact[];
  };
  contract: {
    contractValue: Money;
    taxAmount: Money;
    currency: string;
    expiryDate: string | null;
    paymentTerms: string | null;
    asOfDate: string;
  } | null;
  salesAccounts: { userId: number; name: string | null; salutation?: UserSalutation | null }[];
  /**
   * Giai đoạn mặc định của Tiến Trình: giai đoạn `createdAt` mới nhất (bằng nhau lấy ID lớn hơn),
   * không theo `sequence` hay bộ lọc năm. `null` khi dự án chưa có giai đoạn.
   */
  milestonePhaseId?: number | null;
  /** 5 mốc của `milestonePhaseId` (sắp theo `type`); `[]` khi chưa có giai đoạn. */
  milestones?: ProjectMilestoneView[];
  /** Mốc đang thực hiện của `milestonePhaseId`; `null` khi không có đúng một mốc đang thực hiện. */
  currentMilestone?: ProjectMilestoneType | null;
  resourceBreakdown: {
    total: number | null;
    knownTotal: number;
    isComplete: boolean;
    /** Vai trò động theo danh mục `/resource-roles`; `roleName` là nhãn hiển thị. */
    items: {
      resourceRoleId?: number | null;
      role: string;
      roleName?: string | null;
      count: number | null;
      percentage: Money;
    }[];
  };
  /** Liên kết sản phẩm cũ (chỉ `IMPLEMENTATION`) — chỉ dùng khi chưa có thuê bao. */
  products: { productId: number; code: string; name: string; description: string | null }[];
  saasSubscriptions?: ProjectSaasSubscription[];
  customer: {
    id: number;
    code: string | null;
    name: string;
    representativeName: string | null;
    email: string | null;
    phone: string | null;
    address: string | null;
    industryId: number | null;
    /** Khách hàng chuyển đổi số có tỉnh; Dự án thường có thể có hoặc không. */
    isDigitalTransformation?: boolean;
    provinceId?: number | null;
    provinceName?: string | null;
  } | null;
  customerPortfolio: {
    projectCount: number;
    items: {
      id: number;
      code: string;
      name: string;
      currency: string;
      contractValue: Money;
      /** Doanh thu ghi nhận — KHÔNG phải đã thu. */
      revenue: Money;
      /** Đã thu lũy kế (thu thuần) của dự án. */
      receivedAmount?: Money;
      cost?: Money;
      /** BE tính: `receivedAmount − cost`. */
      profit?: Money;
      ar: Money;
    }[];
    /** Tổng theo khách hàng, tách theo loại tiền. Thiếu dữ liệu ở 1 dự án → tổng tương ứng `null`. */
    byCurrency: {
      currency: string;
      projectCount: number;
      contractValue: Money;
      revenue: Money;
      receivedAmount?: Money;
      cost?: Money;
      /** BE tính: `receivedAmount − cost`. */
      profit?: Money;
      knownReceivedAmountCount?: number;
      knownCostCount?: number;
      knownProfitCount?: number;
      accountsReceivable: Money;
      knownARCount: number;
    }[];
  };
  finance: ProjectOverviewFinance;
  /**
   * 12 tháng của `year`, số LŨY KẾ của dự án tới `asOfDate` (gồm cả số trước năm đang xem) — không cộng các tháng.
   * Tháng tương lai: `asOfDate` và mọi số = null.
   */
  monthlyFinance: {
    year: number;
    month: number;
    isCumulative?: boolean;
    /** Cuối tháng, hoặc ngày chốt nếu tháng chưa kết thúc. */
    asOfDate?: string | null;
    /** Doanh thu ghi nhận lũy kế. */
    revenue: Money;
    /** Chi phí lũy kế theo snapshot gần nhất tại/trước `asOfDate`. */
    cost: Money;
    profit: Money;
    /** Đã thu lũy kế — nguồn của cột Đã Thu trên biểu đồ Hiệu Quả. */
    receivedAmount?: Money;
    paidAmount?: Money;
    cumulativeRevenue?: Money;
    cumulativeCost?: Money;
    cumulativeProfit?: Money;
    finance: Pick<ProjectOverviewFinance, "receivedAmountCumulative" | "paidCostCumulative"> | null;
  }[];
  unassignedPhaseCount?: number;
  costBreakdown: {
    currency: string;
    /** Tổng chi phí Project = tổng đủ sáu nhóm; `null` khi thiếu nhóm (không coi là 0). */
    projectTotalCost?: Money;
    /** Đã bỏ: BE trả null, không dùng để đối chiếu với tổng cơ cấu. */
    phaseTotalCost?: Money;
    totalBreakdown: Money;
    isComplete: boolean;
    isReconciled?: boolean;
    canRenderDonut: boolean;
    /** Tháng đầu / tháng cuối được cộng vào chi phí đề xuất Hạ tầng & Cloud / Vận hành. */
    suggestedPeriodStart?: string | null;
    suggestedPeriodEnd?: string | null;
    suggestedActiveMonthCount?: number | null;
    activeProjectCount?: number | null;
    items: {
      category: ProjectCostCategory;
      /** Chi phí ÁP DỤNG = số nhập tay ?? số đề xuất. */
      amount: Money;
      percentage: Money;
      configuredAmount?: Money;
      suggestedAmount?: Money;
      /** Nhóm đang dùng số đề xuất (chia từ Chi phí doanh nghiệp tháng). */
      isSuggested?: boolean;
    }[];
  };
  /**
   * AR chung do người dùng báo cho cả Project (`Project AR`) — khác AR của khách hàng
   * (`customerPortfolio.byCurrency[].accountsReceivable`) và công nợ riêng từng Phase (`phase.phaseReceivableAmount`).
   * Không tự tính từ HĐ − doanh thu / thực thu; `amount = null` = chưa báo.
   */
  accountsReceivable: {
    amount: Money;
    currency: string;
    reportDate: string | null;
    recordedAt: string | null;
  };
  cashCollection: {
    /** Cơ sở số tiền: `NET_EXCLUDING_TAX` (thực thu chưa VAT). Dùng nguyên số BE, không tự tính lại. */
    basis?: string | null;
    currency: string;
    remainingContractAmount: Money;
    overCollectedAmount: Money;
  };
  documents: ProjectDocumentItem[];
  phases: {
    phase: {
      id: number;
      code: string;
      name: string;
      sequence: number;
      status: ProjectPhase["status"];
      /** Nguồn hiển thị trạng thái thanh toán của overview (theo hướng dẫn BE). */
      paymentStatus?: ProjectPaymentStatus | null;
      /** `RECEIPT_NET` hoặc `LEGACY`; số legacy vẫn đọc theo nguồn cũ. */
      financeMode?: ProjectPhase["financeMode"];
      /** Giá trị HĐ phân bổ cho Phase (BE đặt tên `contractValue`, nguồn `AllocatedValue`). */
      contractValue: Money;
      /** Công nợ riêng của Phase = `contractValue` − doanh thu; BE tính, chỉ đọc, không gửi lại khi lưu. */
      phaseReceivableAmount: Money;
      revenue?: Money;
      /** BE hiện chưa trả tiến độ / ngày kế hoạch của Phase trong overview; giữ tuỳ chọn để nhận khi BE bổ sung. */
      progressPercent?: Money;
      plannedEndDate?: string | null;
      expectedAcceptanceDate?: string | null;
      actualEndDate?: string | null;
      /** Ngày nghiệm thu thực tế (tháng doanh thu). */
      actualAcceptanceDate?: string | null;
      /** Ngày nhận tiền (tháng thực thu), không phải ngày nghiệm thu. */
      acceptedDate: string | null;
    };
    collectibleAmount: Money;
    receivedAmountCumulative: Money;
    remainingAmount: Money;
    /** Bản sao của `phase.paymentStatus`; FE đọc `phase.paymentStatus`. */
    paymentStatus: ProjectPaymentStatus | null;
    isOverdue: boolean;
    contractSharePercent: Money;
  }[];
  warnings: ProjectOverviewWarning[];
}

export interface ProjectContractSigner {
  ourSignerName: string | null;
  ourSignerTitle: string | null;
  customerSignerName: string | null;
  customerSignerTitle: string | null;
}

export interface ProjectContractSignPayload
  extends ExpectedRevisionPayload, Partial<ProjectContractSigner> {
  signedDate: string;
  effectiveDate?: string | null;
  expiryDate?: string | null;
  fileIds?: number[];
  missingSignedCopyReason?: string | null;
}

/** BE §5.3: `contractValue` là giá trị HĐ gốc; không có `description` / `notes` / `currency` / `files`. */
export interface ProjectContractCorrectionPayload
  extends ExpectedRevisionPayload, Partial<ProjectContractSigner> {
  reason: string;
  contractNumber?: string;
  name?: string;
  contractValue?: number;
  taxAmount?: number | null;
  signedDate?: string | null;
  effectiveDate?: string | null;
  expiryDate?: string | null;
  paymentTerms?: string | null;
  missingSignedCopyReason?: string | null;
}

export interface ProjectContractStatusPayload extends ExpectedRevisionPayload {
  status: ProjectContractStatus;
  reason?: string | null;
  effectiveDate?: string | null;
}

export interface ProjectContractTerms extends Pick<
  ProjectContract,
  "contractValue" | "taxAmount" | "totalValue" | "currency" | "paymentTerms" | "expiryDate"
> {
  baselineContractValue: string | null;
  addendumValueDelta: string | null;
  termsAsOfDate: string | null;
  appliedAddendumIds: number[];
  projectRevision?: number | null;
}

export interface ProjectContractTermsParams {
  asOfDate?: string;
}

/** BE §6.2 — alias cũ giữ optional để không vỡ nếu BE còn trả tên cũ. */
export interface PhaseAllocationItem {
  phaseId: number;
  code?: string | null;
  name?: string | null;
  phaseCode?: string | null;
  phaseName?: string | null;
  sequence?: number | null;
  status: ProjectPhaseStatus;
  allocatedValue: string | number | null;
  allocatedPercent?: number | null;
  paymentCondition?: string | null;
  acceptedAmount?: string | number | null;
  acceptedAmountCumulative?: string | number | null;
}

export interface PhaseAllocationsData {
  projectRevision: number;
  contractValue: string | number | null;
  currency?: string | null;
  knownAllocatedValue?: string | number | null;
  allocatedTotal?: string | number | null;
  unallocatedValue: string | number | null;
  isComplete?: boolean;
  items: PhaseAllocationItem[];
}

/** BE §6.2: chỉ `phaseId` + `allocatedValue` (`null` = chưa xác định). */
export interface PhaseAllocationWriteItem {
  phaseId: number;
  allocatedValue: number | null;
}

export interface PhaseAllocationsWritePayload extends ExpectedRevisionPayload {
  items: PhaseAllocationWriteItem[];
  reason?: string | null;
}

export type AddendumAffectedScope = "WHOLE_PROJECT" | "SELECTED_PHASES";

export interface AddendumPhaseRef {
  phaseId: number;
  notes?: string | null;
}

export interface ProjectAddendumListItem {
  id: number;
  /** BE `number` — alias cũ `addendumNumber` nếu có. */
  number: string;
  addendumNumber?: string | null;
  name: string;
  title?: string | null;
  status: DossierDocumentStatus;
  displayStatus?: string | null;
  valueDelta: string | null;
  currency: string;
  signedDate: string | null;
  effectiveDate: string | null;
  missingSignedCopy: boolean;
  fileCount: number;
  replacesAddendumId: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectAddendum extends ProjectAddendumListItem {
  projectId: number;
  projectRevision: number | null;
  summary?: string | null;
  changeSummary?: string | null;
  description?: string | null;
  reason?: string | null;
  affectsScope?: boolean;
  affectsValue?: boolean;
  affectsTax?: boolean;
  affectsSchedule?: boolean;
  affectsPaymentTerms?: boolean;
  affectsOther?: boolean;
  taxDelta?: string | number | null;
  newExpiryDate: string | null;
  newPaymentTerms: string | null;
  affectedScope?: AddendumAffectedScope | null;
  phases?: AddendumPhaseRef[];
  phaseAllocationChanges: PhaseAllocationWriteItem[];
  missingSignedCopyReason: string | null;
  signer: ProjectContractSigner | null;
  files: DocumentFileAttachment[];
  createdByUserId: number | null;
}

export interface AddendumWritePayload extends ExpectedRevisionPayload {
  number: string;
  name: string;
  summary?: string | null;
  affectsScope: boolean;
  affectsValue: boolean;
  affectsTax: boolean;
  affectsSchedule: boolean;
  affectsPaymentTerms: boolean;
  affectsOther: boolean;
  changeSummary?: string | null;
  valueDelta: number;
  taxDelta?: number | null;
  effectiveDate?: string | null;
  newExpiryDate?: string | null;
  newPaymentTerms?: string | null;
  affectedScope: AddendumAffectedScope;
  phases: AddendumPhaseRef[];
}

export type AddendumPatchPayload = ExpectedRevisionPayload &
  Partial<Omit<AddendumWritePayload, "expectedProjectRevision">>;

/** BE §7.2: ngày hiệu lực nằm trên PL (create/PATCH), không gửi trong body ký/preview. */
export interface AddendumSignPayload
  extends ExpectedRevisionPayload, Partial<ProjectContractSigner> {
  signedDate: string;
  missingSignedCopyReason?: string | null;
  reason?: string | null;
  allocations?: PhaseAllocationWriteItem[];
  reopenPhaseIds?: number[];
  reopenProject?: boolean;
  fileIds?: number[];
}

/** Điều khoản HĐ trước/sau khi ký PL (BE §7.2). */
export interface SignPreviewTerms {
  contractValue?: string | number | null;
  taxAmount?: string | number | null;
  currency?: string | null;
  expiryDate?: string | null;
  paymentTerms?: string | null;
  asOfDate?: string | null;
  appliedAddendumIds?: number[];
}

export interface SignPreviewResult {
  /** BE trả `canConfirm`; `canSign` chỉ tương thích cũ nếu có. */
  canConfirm?: boolean;
  canSign?: boolean;
  warnings: string[];
  blockers: string[];
  projectRevision: number;
  before?: SignPreviewTerms | null;
  after?: SignPreviewTerms | null;
  /** Alias phẳng (BBNT / payload cũ). */
  contractValueBefore?: string | number | null;
  contractValueAfter?: string | number | null;
  acceptedAmountBefore?: string | number | null;
  acceptedAmountAfter?: string | number | null;
  affectedPhaseIds?: number[];
  financeChanges?: Partial<ProjectPhaseFinance>[];
}

export interface SowVersionPhase {
  phaseId: number;
  phaseCode?: string | null;
  phaseName?: string | null;
  notes?: string | null;
}

/** Phiên bản SOW theo BE §8 — tên, trạng thái, giai đoạn và nội dung phạm vi nằm ở đây, không ở gốc SOW. */
export interface SowVersion {
  id: number;
  sowId?: number;
  versionNumber: number;
  projectRevision?: number | null;
  status: DossierDocumentStatus;
  displayStatus?: string | null;
  name: string;
  summary?: string | null;
  scopeText?: string | null;
  deliverablesText?: string | null;
  acceptanceCriteriaText?: string | null;
  outOfScopeText?: string | null;
  customerResponsibilitiesText?: string | null;
  plannedStartDate?: string | null;
  plannedEndDate?: string | null;
  basisAddendumId?: number | null;
  phases?: SowVersionPhase[];
  confirmationDate?: string | null;
  confirmationMethod?: string | null;
  confirmedByName?: string | null;
  missingSignedCopy?: boolean;
  missingSignedCopyReason?: string | null;
  files?: DocumentFileAttachment[];
  createdAt?: string;
  updatedAt?: string;
  /** Alias cũ — chỉ để chuyển dần, BE không trả. */
  title?: string | null;
  scopeSummary?: string | null;
  deliverables?: string | null;
  assumptions?: string | null;
  exclusions?: string | null;
  effectiveDate?: string | null;
  confirmedDate?: string | null;
}

/** SOW theo BE §8: gốc chỉ có số, phiên bản hiện hành và danh sách phiên bản. */
export interface ProjectSow {
  id: number;
  number: string;
  currentVersionId: number | null;
  versions: SowVersion[];
  projectRevision?: number | null;
  projectId?: number;
  createdAt?: string;
  updatedAt?: string;
  /** Alias cũ của `number` — chỉ để tương thích. */
  code?: string | null;
}

export interface SowPhaseRef {
  phaseId: number;
  notes?: string | null;
}

/** BE §8.2: nội dung ghi của một version SoW (tạo SoW, tạo version, PATCH version). */
export interface SowVersionWriteFields {
  name: string;
  summary?: string | null;
  scopeText: string;
  deliverablesText: string;
  acceptanceCriteriaText: string;
  outOfScopeText?: string | null;
  customerResponsibilitiesText?: string | null;
  plannedStartDate?: string | null;
  plannedEndDate?: string | null;
  basisAddendumId?: number | null;
  phases: SowPhaseRef[];
}

/** `number` chỉ gửi khi tạo SoW gốc; bỏ trống để BE tự sinh (`SOW-01`…). */
export interface SowCreatePayload extends ExpectedRevisionPayload, SowVersionWriteFields {
  number?: string | null;
}

export type SowVersionCreatePayload = ExpectedRevisionPayload & SowVersionWriteFields;

export type SowConfirmationMethod = "SIGNED_DOCUMENT" | "EMAIL" | "OTHER";

/** BE §8.3 V2: không gửi `number` / `versionNumber`; BE tự cấp số SoW khi còn trống. */
export interface SowConfirmPayload extends ExpectedRevisionPayload {
  confirmationMethod: SowConfirmationMethod;
  confirmationDate: string;
  confirmationDescription?: string | null;
  signedDate?: string | null;
  missingSignedCopyReason?: string | null;
  fileIds?: number[];
}

export type AcceptanceValueKind = "MONETARY" | "TECHNICAL_ONLY";

export interface AcceptancePhaseLine {
  phaseId: number;
  phaseCode?: string;
  phaseName?: string;
  acceptedContent: string | null;
  valueKind: AcceptanceValueKind;
  acceptedValue: string | number | null;
  completesPhaseScope: boolean;
  remainingIssues?: string | null;
  issueDueDate?: string | null;
  sowVersionIds: number[];
}

export interface ProjectAcceptanceListItem {
  id: number;
  number: string;
  name: string;
  status: DossierDocumentStatus;
  displayStatus?: string | null;
  acceptanceDate: string | null;
  acceptedValueThisTime: string | number | null;
  currency: string;
  isCurrent?: boolean;
  missingSignedCopy: boolean;
  fileCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectAcceptance extends ProjectAcceptanceListItem {
  projectId?: number;
  projectRevision: number | null;
  summary?: string | null;
  resultSummary?: string | null;
  openIssues?: string | null;
  reportedCumulativeAmount?: string | number | null;
  basisAddendumIds?: number[];
  phases: AcceptancePhaseLine[];
  missingSignedCopyReason: string | null;
  ownerUserId?: number | null;
  ourSignerName?: string | null;
  ourSignerTitle?: string | null;
  customerSignerName?: string | null;
  customerSignerTitle?: string | null;
  files?: DocumentFileAttachment[];
}

export interface AcceptancePhaseLineWriteItem {
  phaseId: number;
  acceptedContent: string;
  valueKind: AcceptanceValueKind;
  acceptedValue: number | null;
  completesPhaseScope: boolean;
  remainingIssues?: string | null;
  issueDueDate?: string | null;
  sowVersionIds: number[];
}

export interface AcceptanceWritePayload extends ExpectedRevisionPayload {
  number: string;
  name: string;
  summary?: string | null;
  acceptanceDate?: string | null;
  resultSummary?: string | null;
  openIssues?: string | null;
  reportedCumulativeAmount?: number | null;
  basisAddendumIds?: number[];
  ownerUserId?: number | null;
  ourSignerName?: string | null;
  ourSignerTitle?: string | null;
  customerSignerName?: string | null;
  customerSignerTitle?: string | null;
  phases: AcceptancePhaseLineWriteItem[];
}

export interface AcceptanceSignPayload
  extends ExpectedRevisionPayload, Partial<ProjectContractSigner> {
  signedDate: string;
  missingSignedCopyReason?: string | null;
  reason?: string | null;
  reopenPhaseIds?: number[];
  reopenProject?: boolean;
  fileIds?: number[];
}

export interface PhaseAcceptPayload extends ExpectedRevisionPayload {
  acceptanceId: number;
}

export interface PhaseReopenPayload extends ExpectedRevisionPayload {
  reason: string;
}

/** API tài chính Phase riêng chỉ nhận thực thu chưa VAT và ghi chú (FE_PROJECT_RECEIPT_FINANCE_CONTRACT). */
export interface PhaseFinanceUpdatePayload extends ExpectedRevisionPayload {
  receivedAmount?: number | null;
  notes?: string | null;
}

export interface PhaseDossier {
  phase: ProjectPhase;
  projectRevision: number;
  allocation: PhaseAllocationItem | null;
  latestFinance: ProjectPhaseFinance | null;
  sows: ProjectSow[];
  acceptances: ProjectAcceptanceListItem[];
  addenda: ProjectAddendumListItem[];
}
