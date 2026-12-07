export type DataEntryTabKey =
  "finance" | "accounting" | "planned-expenses" | "payment-milestones" | "hr" | "saas";

export type TabCompletionStatus = "complete" | "partial" | "empty";

export interface DataEntryAuditMeta {
  createdAt: string | null;
  updatedAt: string | null;
  updatedBy: string | null;
}

export interface MonthTabStatusMap {
  finance: TabCompletionStatus;
  accounting: TabCompletionStatus;
  plannedExpenses: TabCompletionStatus;
  paymentMilestones: TabCompletionStatus;
  hr: TabCompletionStatus;
  saas: TabCompletionStatus;
}

export interface YearMonthOverviewItem {
  /** `YYYY-MM` */
  month: string;
  completedTabs: number;
  totalTabs: number;
  status: TabCompletionStatus;
}

export interface DataEntryStatusResponse {
  month: string;
  year: number;
  monthStatus: MonthTabStatusMap;
  completedTabs: number;
  totalTabs: number;
  yearOverview: YearMonthOverviewItem[];
}

/* ── 1. Tài chính — mục FINANCE ── */

export type FinanceEntryType = "REVENUE" | "COST_OF_GOODS" | "TAX";
export type FinanceStream = "PROJECT" | "SAAS" | "SERVICE" | "OTHER";

export interface FinanceLedgerEntry {
  entryType: FinanceEntryType;
  stream: FinanceStream | null;
  amount: number | null;
  notes: string | null;
}

export interface FinanceStreamAmounts {
  project: number | null;
  saas: number | null;
  service: number | null;
  other: number | null;
}

export interface FinanceMonthData {
  revenue: FinanceStreamAmounts;
  costOfGoods: FinanceStreamAmounts;
  taxAmount: number | null;
  notes: string | null;
}

/** Một tháng của lưới "Doanh thu – Chi phí dự án" (số phát sinh trong tháng, đồng). Lưu ở FINANCE.revenueProject / cogsProject. */
export interface ProjectRevenueCostMonth {
  /** 1–12 */
  month: number;
  revenue: number | null;
  cost: number | null;
}

export interface ProjectRevenueCostYear {
  year: number;
  months: ProjectRevenueCostMonth[];
}

export interface FinanceMonthRecord extends FinanceMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  entries: FinanceLedgerEntry[];
  previousMonth: FinanceMonthData | null;
}

export interface FinanceMonthUpsertPayload extends FinanceMonthData {
  periodStart: string;
  entries: FinanceLedgerEntry[];
}

/* ── 2. Kế toán — mục BALANCE_SHEET và CASH_FUND ── */

export type ClosingStatus = "OPEN" | "CLOSING" | "CLOSED";

export interface BalanceSheetData {
  currentAssets: number | null;
  nonCurrentAssets: number | null;
  currentLiabilities: number | null;
  longTermLiabilities: number | null;
  equity: number | null;
  closingStatus: ClosingStatus;
  notes: string | null;
}

export interface CashFundData {
  bankBalance: number | null;
  cashOnHand: number | null;
  operatingReserveMonths: number | null;
  notes: string | null;
}

export interface AccountingMonthData {
  balanceSheet: BalanceSheetData;
  cashFund: CashFundData;
}

export interface AccountingMonthRecord extends AccountingMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  /** Ngày cuối tháng `YYYY-MM-DD` */
  asOfDate: string;
  previousMonth: AccountingMonthData | null;
}

export interface AccountingMonthUpsertPayload extends AccountingMonthData {
  periodStart: string;
  asOfDate: string;
}

/* ── 3. Dự chi ── */

export type PlannedExpenseApprovalStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface PlannedExpenseRecord extends DataEntryAuditMeta {
  id: number;
  title: string;
  categoryId: number;
  categoryCode: string;
  categoryName: string;
  /** `YYYY-MM-DD` */
  dueDate: string;
  amount: number | null;
  approvalStatus: PlannedExpenseApprovalStatus;
  notes: string | null;
}

export interface PlannedExpenseUpsertPayload {
  title: string;
  categoryId: number;
  dueDate: string;
  amount: number | null;
  notes: string | null;
}

export interface PlannedExpenseListResult {
  items: PlannedExpenseRecord[];
  total: number;
}

/* ── 4. Thu tiền ── */

export type PaymentMilestoneStatus = "PLANNED" | "INVOICED" | "PAID";

export interface PaymentMilestoneRecord extends DataEntryAuditMeta {
  id: number;
  projectId: number | null;
  projectName: string;
  title: string;
  /** `YYYY-MM-DD` */
  dueDate: string;
  amount: number | null;
  status: PaymentMilestoneStatus;
  paidDate: string | null;
  paidAmount: number | null;
  notes: string | null;
}

export interface PaymentMilestoneUpsertPayload {
  projectId: number | null;
  projectName: string;
  title: string;
  dueDate: string;
  amount: number | null;
  status: PaymentMilestoneStatus;
  paidDate: string | null;
  paidAmount: number | null;
  notes: string | null;
}

export interface PaymentMilestoneListResult {
  items: PaymentMilestoneRecord[];
  total: number;
}

/* ── 5. Nhân sự — mục HR_METRICS, HIRING_PLAN và PERSONNEL_COST ── */

/** Biến động và cơ cấu nhân sự nhập theo tháng: tuyển, nghỉ (luồng) và thâm niên, phòng ban (tồn cuối tháng). */
export type HrWorkforceKey =
  | "hires"
  | "leavers"
  | "tenureUnder3Months"
  | "tenure3To6Months"
  | "tenure6To12Months"
  | "tenureOver1Year"
  | "levelExecutive"
  | "levelManager"
  | "levelStaff";

export interface HrMetricsData {
  workforce: Record<HrWorkforceKey, number | null>;
  trainingHours: number | null;
  mandatoryTrainingPercent: number | null;
  enps: number | null;
  headcount: number | null;
}

export interface HrHiringPlanData {
  plannedHires: number | null;
  notes: string | null;
}

export interface PersonnelCostData {
  baseSalary: number | null;
  bonusAllowance: number | null;
  insuranceWelfare: number | null;
  trainingRecruiting: number | null;
  notes: string | null;
}

export interface HrMonthData {
  metrics: HrMetricsData;
  hiringPlan: HrHiringPlanData;
  personnelCost: PersonnelCostData;
}

export interface HrMonthRecord extends HrMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  previousMonth: HrMonthData | null;
}

export interface HrMonthUpsertPayload extends HrMonthData {
  periodStart: string;
}

/* ── 6. SaaS — thuê bao và chi phí sản phẩm (mục SAAS_COST) ── */

export type SaasPlanTier = "STARTER" | "PRO" | "ENTERPRISE";
export type SaasSubscriptionStatus = "ACTIVE" | "CANCELED";
export type ProductCostType = "INFRASTRUCTURE" | "SUPPORT" | "RND" | "OTHER";

export interface SaasSubscriptionRecord extends DataEntryAuditMeta {
  id: number;
  productId: number | null;
  productName: string;
  customerName: string;
  planTier: SaasPlanTier;
  mrr: number | null;
  startDate: string;
  endDate: string | null;
  status: SaasSubscriptionStatus;
  renewedAt: string | null;
  notes: string | null;
}

export interface SaasSubscriptionUpsertPayload {
  productId: number | null;
  productName: string;
  customerName: string;
  planTier: SaasPlanTier;
  mrr: number | null;
  startDate: string;
  endDate: string | null;
  status: SaasSubscriptionStatus;
  renewedAt: string | null;
  notes: string | null;
}

export interface SaasSubscriptionListResult {
  items: SaasSubscriptionRecord[];
  total: number;
}

export interface SaasCostEntry {
  costType: ProductCostType;
  amount: number | null;
}

export interface SaasCostsMonthData {
  infrastructure: number | null;
  support: number | null;
  rnd: number | null;
  other: number | null;
  notes: string | null;
}

export interface SaasCostsMonthRecord extends SaasCostsMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  entries: SaasCostEntry[];
  previousMonth: SaasCostsMonthData | null;
}

export interface SaasCostsMonthUpsertPayload extends SaasCostsMonthData {
  periodStart: string;
  entries: SaasCostEntry[];
}

/* ── Cầu nối giữa form theo tháng đang mở và thanh trên cùng ── */

export interface ActiveTabController {
  isDirty: boolean;
  isSaving: boolean;
  canSave: boolean;
  hasPreviousMonthData: boolean;
  lastSavedAt: string | null;
  updatedBy: string | null;
  save: () => void;
  copyFromPrevious: () => void;
}
