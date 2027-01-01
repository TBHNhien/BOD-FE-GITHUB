import type { UserSalutation } from "@/shared/types/user-salutation";
import type { SaasPlanTier } from "@/features/data-entry";
import type { PartnerLink, PartnerLinkWriteItem, ProjectContact } from "@/features/partners";
import type {
  ProjectContractStatus,
  ProjectFinanceSnapshotSource,
  ProjectLifecycleStatus,
  ProjectPhaseFinanceMode,
  ProjectPhasePaymentStatus,
  ProjectPhaseStatus,
  ProjectScheduleStatus,
} from "../constants/project.constants";
import type { DocumentFileAttachment, UpdateOrigin } from "./project-dossier.type";

export interface ProjectIndustry {
  id: number;
  code: string;
  name: string;
}

export interface ProjectCustomerRef {
  id: number;
  code: string;
  name: string;
  representativeName: string | null;
}

export interface ProjectConfiguration {
  progressMethod: string;
  delayWarningDays: number;
  notificationEnabled: boolean;
  extraSettings?: unknown;
}

export interface ProjectContractSummary {
  contractNumber: string;
  name: string;
  status: ProjectContractStatus;
  contractValue: string;
  taxAmount: string | null;
  totalValue: string | null;
  currency: string;
}

export interface LatestFinanceSummary {
  contractRevenue: string;
  /** Doanh thu ghi nhận cộng dồn từ các giai đoạn đã nghiệm thu. */
  recognizedRevenueCumulative?: string | null;
  receivedAmountCumulative?: string | number | null;
  actualPnL?: string | number | null;
  profitMarginPercent?: string | number | null;
  budgetCost: string;
  actualCostCumulative: string;
  estimatedRemainingCost: string | null;
  plannedPnL: string;
  forecastPnL: string | null;
  budgetUsagePercent: number | null;
  currency: string;
  recordedAt: string;
  snapshotSource?: ProjectFinanceSnapshotSource | null;
  isComplete?: boolean | null;
}

export interface ProjectFinanceSnapshot extends LatestFinanceSummary {
  id: number;
  projectId: number;
  notes: string | null;
  createdByUserId: number | null;
  createdByName: string | null;
}

export interface ProjectProgressReport {
  id: number;
  projectId: number;
  progressPercent: number;
  scheduleStatus: ProjectScheduleStatus;
  summary: string;
  blockers: string | null;
  updatedByUserId: number | null;
  updatedByName: string | null;
  recordedAt: string;
}

export interface ProjectProductLink {
  productId: number;
  productCode: string;
  productName: string;
  relationType: string;
}

/** Liên kết đối tác dùng chung shape với Sản phẩm — định nghĩa ở feature partners. */
export type ProjectPartnerLink = PartnerLink;

export interface ProjectListItem {
  id: number;
  code: string;
  name: string;
  description: string | null;
  customerPartnerId?: number | null;
  logoFileId?: number | null;
  customerLogoFileId?: number | null;
  customer?: ProjectCustomerRef | null;
  managerUserId: number | null;
  managerName: string | null;
  managerSalutation?: UserSalutation | null;
  industries: ProjectIndustry[];
  contacts: ProjectContact[];
  architectureType: string | null;
  technologyStack: string;
  headcount: number;
  estimatedManMonths: number;
  status: ProjectLifecycleStatus;
  scheduleStatus: ProjectScheduleStatus;
  progressPercent: number;
  startDate: string | null;
  plannedEndDate: string | null;
  plannedAcceptanceDate: string | null;
  actualEndDate: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  projectRevision?: number | null;
  contract?: ProjectContractSummary | null;
  phaseCount?: number;
  acceptedPhaseCount?: number;
  inProgressPhaseCount?: number;
  latestFinance: LatestFinanceSummary | null;
}

export interface ProjectDetail extends ProjectListItem {
  objective: string;
  businessValue: string;
  configuration: ProjectConfiguration | null;
  /** Liên kết sản phẩm cũ — chỉ đọc; nguồn chọn mới là `saasSubscriptions`. */
  products?: ProjectProductLink[];
  saasSubscriptions?: ProjectSaasSubscription[];
  partners?: ProjectPartnerLink[];
  salesUserIds?: number[];
  /** Hoa hồng chi một lần, BE ghi vào tháng khởi động; `null` = chưa nhập. */
  commissionAmount?: number | null;
  /** % hoa hồng trên giá trị hợp đồng chưa thuế; `undefined` = BE chưa hỗ trợ. */
  commissionPercent?: number | null;
  /** BE trả breakdown `items[]`; form map sang `resources` theo `r{resourceRoleId}` khi sửa. */
  resources?: ProjectResourceBreakdown | null;
}

export interface ProjectCreatedResult {
  id: number;
  code: string;
}

/** Trường hồ sơ dùng chung khi tạo / sửa (không gồm khách hàng & cấu hình). */
export interface ProjectProfileWriteFields {
  name: string;
  description: string | null;
  managerUserId: number | null;
  /** Bỏ field = giữ nguyên lĩnh vực; `[]` là xoá. Mục Chuyển đổi số không hiện ô này nên không gửi. */
  industryIds?: number[];
  /** Bỏ field / null = giữ nguyên; [] = gỡ hết liên hệ. Đổi khách hàng sẽ gỡ liên hệ công ty cũ. */
  contactIds?: number[] | null;
  architectureType: string | null;
  technologyStack: string | null;
  objective: string | null;
  businessValue: string | null;
  startDate: string | null;
  plannedEndDate: string | null;
  plannedAcceptanceDate: string | null;
  actualEndDate: string | null;
  /** Bỏ field = giữ nguyên; `null` = xoá. */
  commissionAmount?: number | null;
  commissionPercent?: number | null;
}

/** Một dòng ghi nhân sự (DASHBO-186): `unitCostOverride: null` = theo đơn giá cấu hình của vai trò. */
export interface ProjectResourceWriteItem {
  resourceRoleId: number;
  quantity: number;
  unitCostOverride: number | null;
  notes?: string | null;
}

/** BE thay toàn bộ danh sách: vai trò không có trong `items` bị gỡ khỏi dự án. */
export interface ProjectResourcesPayload {
  items: ProjectResourceWriteItem[];
}

/** Vai trò nhân sự đang dùng — `GET /projects/lookups` → `resourceRoles`. */
export interface ProjectResourceRoleOption {
  id: number;
  code: string;
  name: string;
  defaultUnitCost: number;
  currency: string;
  sortOrder: number;
}

/** Shape BE `resources.items[]` (detail, `/resources`, overview) — vai trò động theo danh mục. */
export interface ProjectResourceBreakdownItem {
  /** `null` ở dữ liệu cũ chưa map vào danh mục vai trò. */
  resourceRoleId?: number | null;
  /** Mã vai trò (DEV, BA…). */
  role: string;
  /** Tên hiển thị — BE cũ chưa trả thì dùng `role`. */
  roleName?: string | null;
  count: number | null;
  quantity?: number | null;
  percentage?: number | null;
  defaultUnitCost?: number | null;
  unitCostOverride?: number | null;
  /** Đơn giá áp dụng = `unitCostOverride ?? defaultUnitCost` (BE tính). */
  unitCost?: number | null;
  isCustomCost?: boolean;
  /** BE tính: `quantity × unitCost`. */
  totalCost?: number | null;
  notes?: string | null;
}

export interface ProjectResourceBreakdown {
  total: number | null;
  knownTotal?: number | null;
  isComplete?: boolean;
  currency?: string;
  /** BE tính: tổng `totalCost` của các vị trí đủ số lượng và chi phí (`null` nếu chưa có vị trí nào đủ). */
  totalEstimatedCost?: number | null;
  items: readonly ProjectResourceBreakdownItem[];
}

export interface ProjectCostLine {
  category: string;
  /** `null` = để trống: Hạ tầng & Cloud / Vận hành dùng chi phí đề xuất của BE. `0` = chủ động nhập 0. */
  amount: number | null;
}

/** Một nhóm chi phí trong `costBreakdown.items[]` (FE_PROJECT_SUGGESTED_COST_CONTRACT.md). */
export interface ProjectCostBreakdownItem {
  category?: string | null;
  /** Chi phí ÁP DỤNG = `configuredAmount ?? suggestedAmount` — dùng cho tổng / biểu đồ, KHÔNG nạp vào ô nhập. */
  amount?: number | string | null;
  /** Số người dùng tự nhập — nguồn duy nhất để nạp ô nhập. `null` = để trống (dùng đề xuất), `0` = nhập 0. */
  configuredAmount?: number | string | null;
  /** Đề xuất BE tính (chỉ INFRA_CLOUD / OPERATIONS) = Σ từng tháng (chi phí doanh nghiệp × số ngày dự án hoạt động ÷ tổng số ngày hoạt động của các Dự án & CĐS). */
  suggestedAmount?: number | string | null;
  /** `true` khi đang áp dụng số đề xuất (`configuredAmount = null` và có `suggestedAmount`). */
  isSuggested?: boolean | null;
}

/** Một tháng trong chi phí đề xuất cộng dồn; BE tính sẵn, FE chỉ hiển thị công thức. */
export interface ProjectSuggestedCostMonth {
  periodStart: string;
  /** Số Dự án & CĐS hoạt động trong tháng (mẫu số của công thức cũ; BE mới chỉ còn để chú thích). */
  activeProjectCount: number;
  /** Số ngày dự án này hoạt động trong tháng (tử số ngày); BE bản cũ chưa trả. */
  projectActiveDays?: number | null;
  /** Tổng số ngày hoạt động của mọi Dự án & CĐS trong tháng (mẫu số ngày); BE bản cũ chưa trả. */
  totalActiveDays?: number | null;
  /** Chi phí doanh nghiệp của tháng (tử số); `null` = tháng chưa nhập. */
  infraCloudCompanyExpense?: number | string | null;
  operationsCompanyExpense?: number | string | null;
  infraCloudSuggested?: number | string | null;
  operationsSuggested?: number | string | null;
}

export interface ProjectFinancialDetails {
  projectRevision?: number | null;
  costBreakdown?: {
    reportDate?: string | null;
    notes?: string | null;
    /** Tháng đầu / tháng cuối được cộng vào chi phí đề xuất (tháng khởi động → tháng hiện tại hoặc kết thúc thực tế). */
    suggestedPeriodStart?: string | null;
    suggestedPeriodEnd?: string | null;
    /** Số tháng được cộng vào chi phí đề xuất. */
    suggestedActiveMonthCount?: number | null;
    /** Số Dự án & CĐS đang hoạt động của tháng CUỐI; mẫu số từng tháng nằm ở `suggestedMonthlyBreakdown`. */
    activeProjectCount?: number | null;
    suggestedMonthlyBreakdown?: ProjectSuggestedCostMonth[] | null;
    /** Tổng chi phí áp dụng đủ 6 nhóm; `null` khi còn nhóm chưa có giá trị (hoặc dự án chưa lưu cơ cấu lần nào). */
    totalBreakdown?: number | string | null;
    /** Tổng các nhóm đã có giá trị áp dụng (gồm cả số đề xuất). */
    knownSubtotal?: number | string | null;
    isComplete?: boolean | null;
    items?: ProjectCostBreakdownItem[] | null;
  } | null;
  /**
   * CHỈ ĐỌC: tổng công nợ các Phase thật (không gồm dòng chung chưa phân bổ), BE tổng hợp.
   * `amount = null` = có Phase chưa đủ số; `knownPhaseCount` cho biết số Phase đã có dữ liệu.
   */
  accountsReceivable?: {
    amount?: number | string | null;
    currency?: string | null;
    knownPhaseCount?: number | null;
    phaseCount?: number | null;
    reportDate?: string | null;
    notes?: string | null;
  } | null;
}

/** BE chỉ nhận `costBreakdown`; gửi `accountsReceivable` sẽ bị từ chối. */
export interface SaveProjectFinancialDetailsPayload {
  expectedProjectRevision: number;
  costBreakdown: {
    /** Tuỳ chọn, không dùng để phân bổ chi phí vào tháng. */
    reportDate?: string | null;
    notes: string | null;
    items: ProjectCostLine[];
  };
}

export interface ProjectCreatePayload extends ProjectProfileWriteFields {
  /** Không bắt buộc: `null` = tạo dự án chưa có khách hàng, gán sau khi sửa dự án. */
  customerPartnerId: number | null;
  configuration: ProjectConfiguration;
  salesUserIds: number[];
  resources: ProjectResourcesPayload;
}

export interface ProjectUpdatePayload extends ProjectProfileWriteFields {
  expectedProjectRevision: number;
  /** Luôn gửi khi lưu form — `null` = bỏ gắn khách hàng chính. */
  customerPartnerId: number | null;
  configuration?: ProjectConfiguration;
  salesUserIds: number[];
  /** Bỏ trống = BE giữ nguyên phân bổ nhân sự. */
  resources?: ProjectResourcesPayload;
}

export type ProjectUpsertPayload = ProjectCreatePayload | ProjectUpdatePayload;

export interface ProjectProgressWritePayload {
  reportDate: string;
  progressPercent: number;
  /** `null` = chưa có kế hoạch. */
  plannedProgressPercent: number | null;
  scheduleStatus: ProjectScheduleStatus;
  summary: string;
  blockers: string | null;
  expectedProjectRevision: number;
}

export interface ProjectStatusWritePayload {
  status: ProjectLifecycleStatus;
  expectedProjectRevision: number;
  /** Bắt buộc khi mở khóa dự án ACCEPTED / CANCELLED (BE DocumentCorrect). */
  reason?: string | null;
}

/** Thuê bao SaaS của khách hàng chính gắn vào dự án (`GET /api/projects/{id}/saas-subscriptions`). */
export interface ProjectSaasSubscription {
  id: number;
  productId: number | null;
  productName: string;
  saasCategoryName: string | null;
  planTier: SaasPlanTier | null;
  startDate: string;
  endDate: string | null;
  /** BE có thể trả thêm trạng thái mới ngoài bộ FE đang biết — hiển thị nguyên mã khi chưa có nhãn. */
  status: string;
}

export type ProjectPartnerLinkWriteItem = PartnerLinkWriteItem;

export interface ProjectContract {
  projectId: number;
  contractNumber: string;
  name: string;
  description: string | null;
  contractValue: string;
  taxAmount: string | null;
  totalValue: string | null;
  currency: string;
  status: ProjectContractStatus;
  signedDate: string | null;
  effectiveDate: string | null;
  expiryDate: string | null;
  paymentTerms: string | null;
  notes: string | null;
  baselineContractValue?: string | null;
  addendumValueDelta?: string | null;
  termsAsOfDate?: string | null;
  appliedAddendumIds?: number[];
  ownerUserId?: number | null;
  ourSignerName?: string | null;
  ourSignerTitle?: string | null;
  customerSignerName?: string | null;
  customerSignerTitle?: string | null;
  files?: DocumentFileAttachment[];
  missingSignedCopy?: boolean;
  missingSignedCopyReason?: string | null;
  projectRevision?: number | null;
}

export interface ProjectContractWritePayload {
  valueAsOfDate: string;
  contractNumber: string;
  name: string;
  description: string | null;
  contractValue: number;
  taxAmount: number | null;
  currency: string;
  status: ProjectContractStatus;
  signedDate: string | null;
  effectiveDate: string | null;
  expiryDate: string | null;
  paymentTerms: string | null;
  notes: string | null;
  expectedProjectRevision: number;
  ownerUserId?: number | null;
}

export interface ProjectPhaseFinance {
  id: number;
  phaseId: number;
  allocatedValue: string | null;
  budgetCost: string | null;
  actualCostCumulative: string | null;
  estimatedRemainingCost: string | null;
  acceptedAmountCumulative: string | null;
  recognizedRevenueCumulative: string | null;
  receivedAmountCumulative: string | null;
  paidCostCumulative: string | null;
  expectedPaymentDate: string | null;
  expectedPaymentAmount: string | null;
  currency: string;
  recordedAt: string;
  createdByUserId: number | null;
  notes: string | null;
  plannedPnL: string | null;
  actualPnL: string | null;
  forecastPnL: string | null;
  budgetUsagePercent: number | null;
  netCashFlow: string | null;
  updateOrigin?: UpdateOrigin | null;
  lastManualUpdatedAt?: string | null;
  projectRevision?: number | null;
  sourceAcceptanceId?: number | null;
  sourceAddendumId?: number | null;
  changeSetId?: number | null;
}

export interface ProjectPhaseFinanceWritePayload {
  expectedProjectRevision: number;
  expectedPaymentCondition?: string | null;
  allocatedValue?: number | null;
  budgetCost?: number | null;
  actualCostCumulative?: number | null;
  estimatedRemainingCost?: number | null;
  acceptedAmountCumulative?: number | null;
  recognizedRevenueCumulative?: number | null;
  receivedAmountCumulative?: number | null;
  paidCostCumulative?: number | null;
  expectedPaymentDate?: string | null;
  expectedPaymentAmount?: number | null;
  recordedAt?: string | null;
  notes?: string | null;
}

export type PhaseCashSource = "MONTHLY_CASH" | "LEGACY_UNASSIGNED_TOTAL" | "UNKNOWN";

export interface PhaseMonthlyCash {
  month: string;
  receivedAmount: string | number | null;
  paidAmount: string | number | null;
  recordedAt?: string | null;
}

export interface PhaseMonthlyCashWrite {
  month: string;
  receivedAmount: number | null;
  paidAmount: number | null;
}

export interface PhaseContractValueWarning {
  code: string;
  message: string;
}

export interface PhaseContractValueCheck {
  projectContractValue: string | number | null;
  totalPhaseContractValue: string | number | null;
  knownPhaseContractValue: string | number | null;
  missingPhaseValueCount: number;
  isExceeded: boolean | null;
  exceededAmount: string | number | null;
  warnings: PhaseContractValueWarning[];
  projectRevision: number;
  currency: string;
}

export interface PhaseContractValueCheckPayload {
  phaseId?: number;
  contractValue: number | null;
}

export interface ProjectPhase {
  id: number;
  projectId: number;
  code: string;
  name: string;
  description: string | null;
  sequence: number;
  status: ProjectPhaseStatus;
  /** Trạng thái thanh toán người dùng chọn; `null` = chưa chọn. Số thực thu/công nợ vẫn đọc từ field tài chính. */
  paymentStatus?: ProjectPhasePaymentStatus | null;
  progressPercent?: number | null;
  plannedStartDate: string | null;
  plannedEndDate: string | null;
  actualStartDate: string | null;
  actualEndDate: string | null;
  /** Ngày nghiệm thu thực tế; quyết định tháng ghi nhận doanh thu. */
  actualAcceptanceDate?: string | null;
  /** Ngày NHẬN TIỀN (tên field của BE dễ nhầm với ngày nghiệm thu); quyết định tháng thực thu. */
  acceptedDate: string | null;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
  latestFinance: ProjectPhaseFinance | null;
  /** `RECEIPT_NET` (thực thu chưa VAT) hoặc `LEGACY` (số cũ, không tự coi doanh thu cũ là thực thu). */
  financeMode?: ProjectPhaseFinanceMode | null;
  contractValue?: string | number | null;
  /** Phase mới: bằng `receivedAmount`. Phase legacy: số doanh thu cũ. */
  revenue?: string | number | null;
  /** Output: giá trị HĐ − thực thu; có thể ÂM khi thu vượt HĐ, không ép về 0. Không gửi khi lưu. */
  phaseReceivableAmount?: string | number | null;
  actualCost?: string | number | null;
  profit?: string | number | null;
  receivedAmount?: string | number | null;
  paidAmount?: string | number | null;
  collectibleAmount?: string | number | null;
  cashSource?: PhaseCashSource | null;
  monthlyCash?: PhaseMonthlyCash[] | null;
  contractValueCheck?: PhaseContractValueCheck | null;
  ownerUserId?: number | null;
  blockerSummary?: string | null;
  nextAction?: string | null;
  nextActionDueDate?: string | null;
  situationUpdatedAt?: string | null;
  situationUpdatedByUserId?: number | null;
  finalAcceptanceId?: number | null;
  isGeneralFinance?: boolean;
}

/**
 * Một lần lưu giai đoạn (FE_PROJECT_RECEIPT_FINANCE_CONTRACT). Bỏ field = giữ nguyên, `null` = xoá giá trị.
 * `paymentStatus` do BE tự tính từ thực thu, không gửi (POST có field này bị trả 400).
 * BE từ chối (không âm thầm bỏ qua) `revenue`, `actualCost`, `paidAmount`, `monthlyCash`, `% tiến độ`,
 * nên các field đó không còn trong payload.
 */
export interface ProjectPhaseWritePayload {
  expectedProjectRevision: number;
  name?: string;
  status?: ProjectPhaseStatus;
  /** Giá trị HĐ chưa VAT. */
  contractValue?: number | null;
  /** Thực thu chưa VAT — một tổng duy nhất cho cả Phase, nhận tại `acceptedDate`. */
  receivedAmount?: number | null;
  /** Ngày bắt đầu / kết thúc chỉ để tham khảo, không phân bổ tài chính. */
  actualStartDate?: string | null;
  actualEndDate?: string | null;
  /** Ngày nghiệm thu thực tế; quyết định tháng ghi nhận doanh thu. Độc lập với `acceptedDate`. */
  actualAcceptanceDate?: string | null;
  /** Ngày nhận tiền của toàn bộ thực thu hiện hành; quyết định tháng thực thu. */
  acceptedDate?: string | null;
  notes?: string | null;
}

export type ProjectPhaseCreatePayload = ProjectPhaseWritePayload;

export type ProjectPhaseUpdatePayload = ProjectPhaseWritePayload;

/** Phạm vi nhóm Project: `false` = mục Dự án, `true` = Chuyển Đổi Số; bỏ field = cả hai nhóm. */
export interface ProjectScopeQuery {
  isDigitalTransformation?: boolean;
  provinceId?: number;
  customerPartnerId?: number;
}

export interface ProjectListQuery extends ProjectScopeQuery {
  q?: string;
  status?: ProjectLifecycleStatus;
  scheduleStatus?: ProjectScheduleStatus;
  managerUserId?: number;
  industryId?: number;
  fromDate?: string;
  toDate?: string;
  minContractRevenue?: string;
  maxContractRevenue?: string;
  page?: number;
  pageSize?: number;
}

/** Bộ lọc dùng chung cho các cột Kanban; trạng thái và phân trang do từng cột tự quản. */
export type ProjectKanbanFilters = Omit<ProjectListQuery, "status" | "page" | "pageSize">;

/** Dự án đang chờ BE xác nhận đổi trạng thái: `project` giữ trạng thái CŨ, `to` là cột đích. */
export interface MovingProject {
  project: ProjectListItem;
  to: ProjectLifecycleStatus;
  /** BE đã lưu, còn chờ tải lại dữ liệu cùng các thẻ đang lưu khác. */
  isSaved: boolean;
}

export interface ProjectCountQuery extends ProjectScopeQuery {
  q?: string;
  scheduleStatus?: ProjectScheduleStatus;
  managerUserId?: number;
  industryId?: number;
  fromDate?: string;
  toDate?: string;
}

export interface ProjectStatusCounts {
  planned: number;
  inProgress: number;
  onHold: number;
  accepted: number;
  cancelled: number;
}

export interface ProjectManagerOption {
  id: number;
  name: string;
  salutation?: UserSalutation | null;
}

export interface ProjectCustomerOption {
  id: number;
  code: string;
  name: string;
  representativeName: string | null;
  isDigitalTransformation?: boolean;
  provinceId?: number | null;
  provinceName?: string | null;
}

/** Query của `GET /api/projects/lookups`: chỉ lọc `customers`, các danh mục khác giữ nguyên. */
export interface ProjectLookupsQuery {
  isDigitalTransformation?: boolean;
  provinceId?: number;
  /** Mặc định true: không đưa khách hàng nháp vào danh mục chọn. */
  excludeDraft?: boolean;
  /** Trạng thái khách hàng; mặc định ACTIVE. */
  status?: string;
}

export interface ProjectLookups {
  industries: ProjectIndustry[];
  managers: ProjectManagerOption[];
  customers?: ProjectCustomerOption[];
  projectStatuses: ProjectLifecycleStatus[];
  scheduleStatuses: ProjectScheduleStatus[];
  projectContractStatuses?: ProjectContractStatus[];
  projectPhaseStatuses?: ProjectPhaseStatus[];
  salesAccounts?: ProjectManagerOption[];
  /** Mã loại hồ sơ (`CONTRACT`, `INVOICE`…) — dropdown Loại tài liệu. */
  documentTypes?: string[];
  /** Vai trò nhân sự đang dùng (DASHBO-186) — dựng các dòng Cơ cấu nhân sự. */
  resourceRoles?: ProjectResourceRoleOption[];
}

export interface ProjectFilterDraft {
  status: string;
  scheduleStatus: string;
  industryId: string;
  provinceId: string;
  managerUserId: string;
  from: string;
  to: string;
  minRevenue: string;
  maxRevenue: string;
}
