import type { UserSalutation } from "@/shared/types/user-salutation";
import type { PaginatedData } from "@/shared/types/api.type";
import type { PartnerContact } from "@/features/partners";

export type CrmLeadSource =
  "WEBSITE" | "MANUAL" | "IMPORT" | "OCR" | "REFERRAL" | "EVENT" | "OTHER";

export type CrmLeadPriority = "HIGH" | "MEDIUM" | "LOW";

export type CrmLeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "CONVERTED" | "DISQUALIFIED";

export type CrmLeadNeedType = "PROJECT" | "SAAS" | "DIGITAL_TRANSFORMATION" | "OTHER";

export type CrmOpportunityType = "NEW_BUSINESS" | "CROSS_SELL" | "UPSELL";

export type CrmOpenPipelineStage = "DISCOVERY" | "PROPOSAL" | "QUOTATION" | "NEGOTIATION";

export type CrmPipelineStage = CrmOpenPipelineStage | "CLOSED_WON" | "CLOSED_LOST";

export type CrmWorkflowStep = "QUALIFY" | "PROPOSAL" | "NEGOTIATE" | "CONTRACT";

export interface CrmStageBreakdown {
  stage: CrmPipelineStage;
  stageLabel: string;
  workflowStep: CrmWorkflowStep;
  count: number;
  totalValue: number;
  weightedValue: number;
}

export interface CrmFunnelData {
  fromDate: string | null;
  toDate: string | null;
  leadCount: number;
  convertedLeadCount: number;
  opportunityCount: number;
  wonOpportunityCount: number;
  lostOpportunityCount: number;
  customerCount: number;
  newCustomerCount: number;
  leadToOpportunityRate: number;
  opportunityToCustomerRate: number;
  openPipelineCount: number;
  totalPipelineValue: number;
  weightedPipelineValue: number;
  wonValue: number;
  /** Số Opty thắng gắn Dự án (DASHBO-130). */
  wonProjectCount?: number;
  /** Số Opty thắng gắn thuê bao SaaS (DASHBO-130). */
  wonSaasCount?: number;
  stageBreakdowns: readonly CrmStageBreakdown[];
}

export interface CrmFunnelParams {
  fromDate?: string;
  toDate?: string;
  ownerUserId?: number;
  industryId?: number;
}

export interface CrmLeadOpportunityRef {
  id: number;
  code: string;
  name: string;
  stage: CrmPipelineStage;
  stageLabel?: string | null;
  expectedValue: number;
  probability: number;
  createdAt?: string | null;
  /** `YYYY-MM-DD` (DateOnly) — chỉ có khi cơ hội đã đóng. */
  closedAt?: string | null;
}

export interface CrmIndustryItem {
  id: number;
  /** Bản ghi cũ chưa backfill có thể trả `""` — chỉ hiển thị `name`. */
  code: string;
  name: string;
}

/** Lĩnh vực nhiều–nhiều (DASHBO-187): `industryId`/`industryName` là lĩnh vực chính (phần tử đầu). */
export interface CrmHasIndustries {
  industryIds?: number[];
  industries?: CrmIndustryItem[];
}

export interface CrmLeadListItem extends CrmHasIndustries {
  id: number;
  code: string;
  name?: string | null;
  companyName: string;
  contactName: string | null;
  email: string | null;
  phone: string | null;
  source: CrmLeadSource;
  needDescription: string | null;
  needDescriptionLabel?: string | null;
  industryId: number | null;
  industryName: string | null;
  priority: CrmLeadPriority;
  status: CrmLeadStatus;
  ownerUserId: number | null;
  ownerName: string | null;
  ownerSalutation?: UserSalutation | null;
  ownerAvatarFileId?: number | null;
  partnerId: number | null;
  partnerCode: string | null;
  partnerName: string | null;
  partnerStatus?: string | null;
  notes: string | null;
  createdAt: string;
  /** Ngày chuyển sang Cơ hội — `null` khi Lead chưa `CONVERTED`. */
  convertedAt?: string | null;
  /** Stage của Opty đại diện (BE ưu tiên CLOSED_WON → Opty đang mở mới nhất → CLOSED_LOST); `null` khi chưa có Opty. */
  convertedOpportunityStage?: CrmPipelineStage | null;
  updatedAt: string;
}

export interface CrmLeadDetail extends CrmLeadListItem {
  representativeName: string | null;
  contacts: readonly PartnerContact[];
  opportunities: readonly CrmLeadOpportunityRef[];
}

export interface CrmLeadListParams {
  q?: string;
  priority?: CrmLeadPriority;
  status?: CrmLeadStatus;
  source?: CrmLeadSource;
  needDescription?: CrmLeadNeedType;
  industryId?: number;
  ownerUserId?: number;
  partnerId?: number;
  page?: number;
  pageSize?: number;
  sortBy?:
    | "companyName"
    | "code"
    | "priority"
    | "createdAt"
    | "convertedAt"
    | "updatedAt"
    | "expectedValue";
  sortDir?: "asc" | "desc";
}

export interface CrmLeadCreatePayload {
  /** Tên tiềm năng (tuỳ chọn, tối đa 250 ký tự). */
  name?: string | null;
  /** Tuỳ chọn — `null` sẽ tự tạo Customer `DRAFT`; có giá trị thì gắn vào Customer hiện có. */
  partnerId?: number | null;
  /** Bắt buộc khi `partnerId = null` (trừ trường hợp Chuyển Đổi Số đã chọn `provinceId`). */
  companyName?: string | null;
  /** Tuỳ chọn — chỉ dùng khi tạo mới mảng `DIGITAL_TRANSFORMATION` với `partnerId = null`. */
  provinceId?: number | null;
  contactName?: string | null;
  email?: string | null;
  phone?: string | null;
  source: CrmLeadSource;
  needDescription?: CrmLeadNeedType | null;
  /** Bỏ qua (undefined) khi gắn khách cũ để BE kế thừa lĩnh vực từ hồ sơ khách; `[]` = xóa hết. */
  industryIds?: number[];
  priority: CrmLeadPriority;
  ownerUserId?: number | null;
  notes?: string | null;
  /** Tuỳ chọn `YYYY-MM-DD` — ngày tạo lịch sử; bỏ trống = hôm nay. */
  createdAt?: string | null;
  allowDuplicate?: boolean;
}

export interface CrmLeadCreatedResult {
  id: number;
  code: string;
  name?: string | null;
  partnerId: number | null;
  partnerCode: string | null;
  partnerName: string | null;
  partnerStatus: string | null;
  partnerCreated: boolean;
}

export interface CrmLeadUpdatePayload extends Omit<
  CrmLeadCreatePayload,
  "allowDuplicate" | "provinceId" | "createdAt"
> {
  status: Exclude<CrmLeadStatus, "CONVERTED">;
}

export interface CrmLeadConvertPayload {
  partnerId?: number | null;
  opportunityType: CrmOpportunityType;
  expectedValue: number;
  probability: number;
  expectedCloseDate?: string | null;
  /** Tuỳ chọn `YYYY-MM-DD` — ngày chuyển đổi lịch sử; bỏ trống = hôm nay. */
  convertedAt?: string | null;
  ownerUserId?: number | null;
  notes?: string | null;
}

/** PATCH `/leads/{id}/dates` — partial update, ít nhất 1 trường. */
export interface CrmLeadDatesPayload {
  createdAt?: string;
  /** Chỉ gửi khi `lead.status === "CONVERTED"`. */
  convertedAt?: string;
}

/** PATCH `/opportunities/{id}/dates` — partial update, ít nhất 1 trường. */
export interface CrmOpportunityDatesPayload {
  createdAt?: string;
  /** `null` = xoá ngày dự kiến chốt. */
  expectedCloseDate?: string | null;
  /** Chỉ gửi khi cơ hội đã `CLOSED_WON` / `CLOSED_LOST`, không được `null`. */
  closedAt?: string;
}

export interface CrmLeadConvertResult {
  leadId?: number;
  leadCode?: string;
  opportunityId: number;
  opportunityCode: string;
  opportunityName?: string;
  stage: CrmPipelineStage;
  workflowStep: CrmWorkflowStep;
  partnerId?: number | null;
  partnerCode?: string | null;
  partnerName?: string | null;
  partnerStatus?: string | null;
  partnerActivated?: boolean;
  convertedAt?: string | null;
}

/** Payload chuyển thẳng Lead → Customer (mọi field optional — `{}` = 1-click). */
export interface CrmConvertLeadToCustomerPayload {
  customerName?: string | null;
  taxCode?: string | null;
  address?: string | null;
  opportunityType?: CrmOpportunityType;
  finalValue?: number;
  closedAt?: string | null;
  partnerId?: number | null;
  projectId?: number | null;
  ownerUserId?: number | null;
  notes?: string | null;
}

export interface CrmConvertLeadToCustomerResult {
  leadId: number;
  leadCode: string;
  opportunityId: number;
  opportunityCode: string;
  opportunityName: string;
  stage: "CLOSED_WON";
  partnerId: number;
  partnerCode: string;
  partnerName: string;
  partnerCreated: boolean;
  projectId: number | null;
  finalValue: number;
  closedAt: string;
}

export interface CrmStatusCountItem {
  status: string;
  label: string;
  count: number;
  percentage: number;
}

export interface CrmOpportunityStageCountItem extends CrmStatusCountItem {
  totalValue: number;
}

export interface CrmStatusBreakdownData {
  fromDate: string | null;
  toDate: string | null;
  leads: {
    total: number;
    items: readonly CrmStatusCountItem[];
  };
  opportunities: {
    total: number;
    totalValue: number;
    items: readonly CrmOpportunityStageCountItem[];
  };
  customers: {
    total: number;
    items: readonly CrmStatusCountItem[];
  };
}

export interface CrmOpportunityListItem {
  id: number;
  code: string;
  name: string;
  leadId?: number | null;
  leadCompanyName: string | null;
  partnerId?: number | null;
  partnerName: string | null;
  needDescription?: string | null;
  needDescriptionLabel?: string | null;
  projectId?: number | null;
  projectCode?: string | null;
  projectName?: string | null;
  saasSubscriptionId?: number | null;
  saasProductId?: number | null;
  saasProductName?: string | null;
  saasCategoryId?: number | null;
  saasCategoryName?: string | null;
  opportunityType: CrmOpportunityType;
  stage: CrmPipelineStage;
  stageLabel: string;
  workflowStep: CrmWorkflowStep;
  expectedValue: number;
  weightedValue: number;
  probability: number;
  expectedCloseDate: string | null;
  closedAt?: string | null;
  ownerUserId?: number | null;
  ownerName: string | null;
  ownerSalutation?: UserSalutation | null;
  ownerAvatarFileId?: number | null;
}

export interface CrmPipelineColumn {
  stage: CrmOpenPipelineStage;
  stageLabel: string;
  workflowStep: CrmWorkflowStep;
  count: number;
  totalValue: number;
  weightedValue: number;
  items: readonly CrmOpportunityListItem[];
}

export interface CrmOpportunityPipelineData {
  totalOpenCount: number;
  totalPipelineValue: number;
  totalWeightedValue: number;
  columns: readonly CrmPipelineColumn[];
}

export interface CrmPipelineParams {
  q?: string;
  opportunityType?: CrmOpportunityType;
  needDescription?: CrmLeadNeedType;
  ownerUserId?: number;
}

export interface CrmOpportunityListParams {
  q?: string;
  stage?: CrmPipelineStage;
  opportunityType?: CrmOpportunityType;
  needDescription?: CrmLeadNeedType;
  ownerUserId?: number;
  partnerId?: number;
  leadId?: number;
  page?: number;
  pageSize?: number;
}

export interface CrmOpportunityStageHistory {
  id?: number;
  fromStage?: CrmPipelineStage | null;
  toStage?: CrmPipelineStage | null;
  stage?: CrmPipelineStage | null;
  stageLabel?: string | null;
  probability?: number | null;
  expectedValue?: number | null;
  notes?: string | null;
  changedByName?: string | null;
  changedAt?: string | null;
  createdAt?: string | null;
}

export interface CrmOpportunityDetail extends CrmOpportunityListItem {
  representativeName: string | null;
  contacts: readonly PartnerContact[];
  finalValue?: number | null;
  closedAt?: string | null;
  lostReason: string | null;
  notes: string | null;
  projectCode: string | null;
  projectName: string | null;
  partnerCode?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  stageHistories: readonly CrmOpportunityStageHistory[];
}

export interface CrmOpportunityCreatePayload {
  name: string;
  leadId?: number | null;
  partnerId?: number | null;
  needDescription?: CrmLeadNeedType | null;
  opportunityType: CrmOpportunityType;
  stage?: CrmOpenPipelineStage;
  expectedValue: number;
  probability: number;
  expectedCloseDate?: string | null;
  ownerUserId?: number | null;
  notes?: string | null;
}

export interface CrmOpportunityUpdatePayload {
  name: string;
  partnerId?: number | null;
  needDescription?: CrmLeadNeedType | null;
  opportunityType: CrmOpportunityType;
  expectedValue: number;
  probability: number;
  expectedCloseDate?: string | null;
  projectId?: number | null;
  saasSubscriptionId?: number | null;
  ownerUserId?: number | null;
  notes?: string | null;
}

export interface CrmOpportunityStagePayload {
  stage: CrmOpenPipelineStage;
  probability?: number;
  expectedValue?: number;
  notes?: string | null;
}

export type CrmCloseWonSaasStatus = "NEW" | "ACTIVE" | "CANCELED";

export type CrmCloseWonBillingCycle = "MONTHLY" | "QUARTERLY" | "YEARLY";

export interface CrmCloseWonPayload {
  finalValue?: number | null;
  closedAt?: string | null;
  /** Có sẵn → gắn project đó (`projectCreated: false`); null/omit → BE tạo Project `PLANNED`. */
  projectId?: number | null;
  projectName?: string | null;
  projectDescription?: string | null;
  projectStartDate?: string | null;
  managerUserId?: number | null;
  /** Chuyển Đổi Số: bật cờ Partner khi chưa là digital-transform. */
  provinceId?: number | null;
  /** SaaS: gắn thuê bao có sẵn — khi có thì không cần `productId`. */
  saasSubscriptionId?: number | null;
  productId?: number | null;
  saasCategoryId?: number | null;
  billingCycle?: CrmCloseWonBillingCycle | null;
  mrr?: number | null;
  saasStartDate?: string | null;
  saasEndDate?: string | null;
  saasStatus?: CrmCloseWonSaasStatus | null;
  cost?: number | null;
  costNote?: string | null;
  /** MebiOS: hoa hồng chi một lần, BE lưu vào thuê bao và ghi vào tháng của Ngày bắt đầu. */
  commissionAmount?: number | null;
  notes?: string | null;
}

export interface CrmCloseWonResult {
  opportunityId?: number;
  opportunityCode?: string;
  partnerId: number;
  partnerCode: string;
  partnerName: string;
  partnerStatus?: string | null;
  partnerCreated: boolean;
  partnerActivated?: boolean;
  projectId: number | null;
  projectCode: string | null;
  projectName: string | null;
  projectCreated: boolean;
  needDescription?: string | null;
  needDescriptionLabel?: string | null;
  saasSubscriptionId?: number | null;
  saasProductId?: number | null;
  saasProductName?: string | null;
  saasCategoryId?: number | null;
  saasCategoryName?: string | null;
  saasSubscriptionCreated?: boolean;
  finalValue?: number;
  closedAt?: string;
}

export interface CrmCloseLostPayload {
  lostReason: string;
  closedAt: string;
}

export interface CrmCustomerListItem extends CrmHasIndustries {
  id: number;
  code: string;
  name: string;
  logoFileId?: number | null;
  partnerType: string;
  taxCode: string | null;
  representativeName: string | null;
  email: string | null;
  phone: string | null;
  status: string;
  onboardedDate: string | null;
  industryName: string | null;
  ownerName: string | null;
  ownerSalutation?: UserSalutation | null;
  projectCount: number;
  saasProductCount: number;
  openOpportunityCount: number;
  totalRevenue: number;
  /** Có khi portfolio không lọc cứng `isCustomer`. */
  isCustomer?: boolean;
  isDigitalTransformation?: boolean;
  provinceId?: number | null;
  provinceCode?: string | null;
  provinceName?: string | null;
}

export interface CrmCreateCustomerPayload {
  name: string;
  code?: string | null;
  isDigitalTransformation?: boolean;
  provinceId?: number | null;
  partnerType?: string | null;
  taxCode?: string | null;
  representativeName?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  notes?: string | null;
  status?: string | null;
  onboardedDate?: string | null;
  /** `[]` = xóa hết lĩnh vực; BE tự đặt lĩnh vực chính = phần tử đầu. */
  industryIds?: number[];
  ownerUserId?: number | null;
}

export interface CrmUpdateCustomerPayload {
  name: string;
  code?: string | null;
  isDigitalTransformation?: boolean;
  provinceId?: number | null;
  partnerType?: string | null;
  taxCode?: string | null;
  representativeName?: string | null;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
  notes?: string | null;
  status: string;
  onboardedDate?: string | null;
  industryIds?: number[];
  ownerUserId?: number | null;
}

export interface CrmCustomerCreatedResult {
  id: number;
  code: string;
}

export interface CrmCustomerPortfolioData {
  year: number;
  totalCustomers: number;
  newCustomersInPeriod: number;
  annualRevenue: number;
  openCrossSellCount: number;
  customers: PaginatedData<CrmCustomerListItem>;
}

export interface CrmCustomerPortfolioParams {
  q?: string;
  year?: number;
  industryId?: number;
  ownerUserId?: number;
  provinceId?: number;
  status?: string;
  /** `true` = chỉ khách hàng CRM (bắt buộc cho màn danh mục KH). */
  isCustomer?: boolean;
  /** `true` = ẩn khách hàng nháp (BE lọc cả danh sách lẫn KPI). */
  excludeDraft?: boolean;
  page?: number;
  pageSize?: number;
}

export interface CrmCustomerRevenueSummary {
  projectContractRevenue: number;
  nonProjectWonValue: number;
  totalRevenue: number;
  openPipelineValue: number;
}

export interface CrmCustomerProjectRef {
  id: number;
  code: string;
  name: string;
  status: string;
  scheduleStatus: string | null;
  progressPercent: number;
  contractRevenue: number;
  startDate: string | null;
  plannedEndDate: string | null;
}

export interface CrmCustomerSaasRef {
  productId: number;
  code: string;
  name: string;
  pricingModel: string | null;
  status: string;
  relationType: string | null;
}

export interface CrmCustomer360Data extends CrmHasIndustries {
  contacts: PartnerContact[];
  id: number;
  code: string;
  name: string;
  logoFileId?: number | null;
  partnerType: string;
  taxCode: string | null;
  representativeName: string | null;
  email: string | null;
  phone: string | null;
  address: string | null;
  notes?: string | null;
  status: string;
  onboardedDate: string | null;
  industryId?: number | null;
  industryName: string | null;
  ownerUserId?: number | null;
  ownerName: string | null;
  ownerSalutation?: UserSalutation | null;
  isDigitalTransformation?: boolean;
  provinceId?: number | null;
  provinceCode?: string | null;
  provinceName?: string | null;
  revenueSummary: CrmCustomerRevenueSummary;
  projects: readonly CrmCustomerProjectRef[];
  saasProducts: readonly CrmCustomerSaasRef[];
  opportunities: readonly CrmOpportunityListItem[];
  leads: readonly CrmLeadListItem[];
}

export interface CrmCrossSellPayload {
  name: string;
  opportunityType: Extract<CrmOpportunityType, "CROSS_SELL" | "UPSELL">;
  expectedValue: number;
  probability: number;
  expectedCloseDate?: string | null;
  ownerUserId?: number | null;
  notes?: string | null;
}

export interface CrmLookupOption {
  id: number;
  label: string;
  sublabel?: string;
}
