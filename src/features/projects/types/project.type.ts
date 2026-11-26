import type { PartnerLink, PartnerLinkWriteItem } from "@/features/partners";
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "../constants/project.constants";

export interface ProjectIndustry {
  id: number;
  code: string;
  name: string;
}

export interface ProjectConfiguration {
  progressMethod: string;
  delayWarningDays: number;
  notificationEnabled: boolean;
  extraSettings?: unknown;
}

export interface LatestFinanceSummary {
  contractRevenue: string;
  budgetCost: string;
  actualCostCumulative: string;
  estimatedRemainingCost: string | null;
  plannedPnL: string;
  forecastPnL: string | null;
  budgetUsagePercent: number | null;
  currency: string;
  recordedAt: string;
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
  managerUserId: number | null;
  managerName: string | null;
  industries: ProjectIndustry[];
  architectureType: string;
  technologyStack: string;
  headcount: number;
  estimatedManMonths: number;
  status: ProjectLifecycleStatus;
  scheduleStatus: ProjectScheduleStatus;
  progressPercent: number;
  startDate: string;
  plannedEndDate: string | null;
  plannedAcceptanceDate: string | null;
  actualEndDate: string | null;
  createdAt: string | null;
  updatedAt: string | null;
  latestFinance: LatestFinanceSummary | null;
}

export interface ProjectDetail extends ProjectListItem {
  objective: string;
  businessValue: string;
  configuration: ProjectConfiguration | null;
  products?: ProjectProductLink[];
  partners?: ProjectPartnerLink[];
}

export interface ProjectFinanceWritePayload {
  contractRevenue: number;
  budgetCost: number;
  actualCostCumulative: number;
  estimatedRemainingCost: number | null;
  notes: string | null;
}

export interface ProjectUpsertPayload {
  name: string;
  description: string | null;
  managerUserId: number | null;
  industryIds: number[];
  architectureType: string;
  technologyStack: string;
  objective: string;
  businessValue: string;
  headcount: number;
  estimatedManMonths: number;
  startDate: string;
  plannedEndDate: string | null;
  plannedAcceptanceDate: string | null;
  actualEndDate: string | null;
  configuration: ProjectConfiguration;
  initialFinance?: ProjectFinanceWritePayload | null;
}

export interface ProjectProgressWritePayload {
  progressPercent: number;
  scheduleStatus: ProjectScheduleStatus;
  summary: string;
  blockers: string | null;
}

export interface ProjectStatusWritePayload {
  status: ProjectLifecycleStatus;
}

export interface ProjectProductLinkWriteItem {
  productId: number;
  relationType: string;
}

export type ProjectPartnerLinkWriteItem = PartnerLinkWriteItem;

export interface ProjectListQuery {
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
}

export interface ProjectCountQuery {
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
}

export interface ProjectLookups {
  industries: ProjectIndustry[];
  managers: ProjectManagerOption[];
  projectStatuses: ProjectLifecycleStatus[];
  scheduleStatuses: ProjectScheduleStatus[];
}

export interface ProjectFilterDraft {
  status: string;
  scheduleStatus: string;
  industryId: string;
  managerUserId: string;
  from: string;
  to: string;
  minRevenue: string;
  maxRevenue: string;
}
