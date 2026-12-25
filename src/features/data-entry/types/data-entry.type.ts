export type DataEntryTabKey = "finance" | "accounting" | "hr" | "saas";

export type TabCompletionStatus = "complete" | "partial" | "empty";

export interface DataEntryAuditMeta {
  createdAt: string | null;
  updatedAt: string | null;
  updatedBy: string | null;
}

export interface MonthTabStatusMap {
  finance: TabCompletionStatus;
  accounting: TabCompletionStatus;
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

export type FinanceEntryType = "REVENUE" | "COST_OF_GOODS";
export type FinanceStream = "PROJECT" | "SAAS" | "SERVICE" | "TRAINING" | "OTHER";

export interface FinanceLedgerEntry {
  entryType: FinanceEntryType;
  stream: FinanceStream | null;
  amount: number | null;
}

export interface FinanceStreamAmounts {
  project: number | null;
  saas: number | null;
  service: number | null;
  other: number | null;
}

/** Doanh thu có thêm mảng Đào tạo (FINANCE.revenueTraining); giá vốn không có mảng này. */
export interface FinanceRevenueAmounts extends FinanceStreamAmounts {
  training: number | null;
}

export interface FinanceMonthData {
  revenue: FinanceRevenueAmounts;
  costOfGoods: FinanceStreamAmounts;
  /** Ghi chú của section FINANCE — BE bắt buộc khi `revenue.other > 0` (giải trình nguồn thu khác). */
  notes: string | null;
}

/**
 * Số tổng nhập tay theo tháng ở lưới tổng (tab Chi phí doanh nghiệp) — không cộng từ thành phần.
 * `revenue` = FINANCE.revenueTotal; `opportunity` = FINANCE.opportunityTotal (Tổng cơ hội, Flow).
 */
export interface FinanceTotals {
  revenue: number | null;
  opportunity: number | null;
}

/**
 * Một tháng (đồng, số phát sinh): tổng doanh thu nhập tay + số dự án + tổng các khoản doanh thu thành phần để so lệch.
 * `costTotal` KHÔNG nhập tay (07/12/2026): BE tự tính = Chi phí doanh nghiệp (không cộng giá vốn) của tháng, FE chỉ đọc.
 */
export interface RevenueCostMonth {
  /** 1–12 */
  month: number;
  revenueTotal: number | null;
  /** Tổng cơ hội nhập tay (FINANCE.opportunityTotal); `null` = tháng chưa nhập. */
  opportunityTotal: number | null;
  costTotal: number | null;
  revenueProject: number | null;
  costProject: number | null;
  /** Dự án + SaaS + Dịch vụ + Đào tạo + Khác ở tab Tài chính; `null` khi chưa nhập khoản nào. */
  revenueParts: number | null;
}

export interface RevenueCostYear {
  year: number;
  months: RevenueCostMonth[];
}

/** Lưu lưới tổng: chỉ các tháng đã sửa. */
export interface RevenueCostTotalsPayload {
  year: number;
  months: { month: number; revenueTotal: number | null; opportunityTotal: number | null }[];
}

export interface FinanceMonthRecord extends FinanceMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  entries: FinanceLedgerEntry[];
  previousMonth: FinanceMonthData | null;
  /** Tổng tháng này ở lưới tổng (tab Chi phí doanh nghiệp) — chỉ đọc ở tab Tài chính, để so lệch. */
  totals: FinanceTotals;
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
}

export interface CashFundData {
  bankBalance: number | null;
  cashOnHand: number | null;
  fundLoan: number | null;
}

export interface AccountingBalances {
  balanceSheet: BalanceSheetData;
  cashFund: CashFundData;
}

export interface AccountingMonthData extends AccountingBalances {
  /** PnL tính thuế của tháng, âm khi lỗ; nhập ở tab Kế toán nhưng BE lưu trong section FINANCE để tính thuế 20%. */
  taxableProfit: number | null;
}

export interface AccountingMonthRecord extends AccountingMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  /** Ngày cuối tháng `YYYY-MM-DD` */
  asOfDate: string;
  previousMonth: AccountingBalances | null;
}

export interface AccountingMonthUpsertPayload extends AccountingMonthData {
  periodStart: string;
  asOfDate: string;
}

/* ── 3. Nhân sự — mục HR_METRICS và PERSONNEL_COST ── */

/** Biến động và cơ cấu nhân sự nhập theo tháng: tuyển, nghỉ (luồng) và thâm niên, phòng ban (tồn cuối tháng). */
export type HrWorkforceKey =
  | "hires"
  | "leavers"
  | "tenureUnder3Months"
  | "tenure3To6Months"
  | "tenure6To12Months"
  | "tenureOver1Year";

export interface HrMetricsData {
  workforce: Record<HrWorkforceKey, number | null>;
  /** Tổng quân số cuối tháng, BE lấy đúng bằng Hiện hữu (tháng cũ: số nhập tay); chỉ đọc. */
  headcount: number | null;
  /** Tổng số người đang có cuối tháng, đã gồm tuyển mới và trừ người nghỉ (mã `existingHeadcount`). */
  existingHeadcount: number | null;
  /** Nhân viên chính thức (mã `officialHeadcount`); không chính thức = Hiện hữu − Chính thức, không nhập. */
  officialHeadcount: number | null;
  /** Quân số từng đơn vị trên Sơ đồ tổ chức: khoá = `orgUnitId` (BE lưu thành mã `dept:{orgUnitId}`). */
  departments: Record<string, number | null>;
}

export interface PersonnelCostData {
  baseSalary: number | null;
  bonusAllowance: number | null;
  insuranceWelfare: number | null;
  trainingRecruiting: number | null;
  /** Tổng chi phí nhân sự của tháng do BE gom từ `company_expenses` nhóm `PERSONNEL`; chỉ đọc, không gửi lên khi PUT. */
  personnelCostTotal?: number | null;
}

export interface HrMonthData {
  metrics: HrMetricsData;
  personnelCost: PersonnelCostData;
}

export interface HrMonthRecord extends HrMonthData, DataEntryAuditMeta {
  /** `YYYY-MM-01` */
  periodStart: string;
  previousMonth: HrMonthData | null;
}

export interface HrMonthUpsertPayload {
  periodStart: string;
  metrics: Omit<HrMetricsData, "headcount">;
  personnelCost: PersonnelCostData;
}

/* ── 5. SaaS — thuê bao và chi phí sản phẩm (mục SAAS_COST) ── */

export type SaasPlanTier = "STARTER" | "PRO" | "ENTERPRISE";
export type SaasSubscriptionStatus = "NEW" | "ACTIVE" | "RENEWED" | "INACTIVE" | "CANCELED";
export type SaasBillingCycle = "MONTHLY" | "QUARTERLY" | "YEARLY";
export type ProductCostType = "INFRASTRUCTURE" | "SUPPORT" | "RND" | "OTHER";

export interface SaasSubscriptionProductShare {
  productId: number;
  productCode: string;
  productName: string;
  revenueSharePercent: number | null;
}

export interface SaasSubscriptionRecord extends DataEntryAuditMeta {
  id: number;
  partnerId: number | null;
  partnerCode: string | null;
  partnerName: string | null;
  productId: number | null;
  productCode: string | null;
  productName: string;
  customerName: string;
  saasCategoryId: number | null;
  saasCategoryCode: string | null;
  saasCategoryName: string | null;
  saasCategoryPrice: number | null;
  saasCategoryBillingCycle: SaasBillingCycle | null;
  isCombo: boolean;
  products: SaasSubscriptionProductShare[];
  /** Legacy — chỉ đọc; write dùng saasCategoryId. */
  planTier: SaasPlanTier | null;
  listPrice: number | null;
  mrr: number | null;
  /** Hoa hồng chi một lần, BE ghi vào tháng của Ngày bắt đầu; `null` = chưa nhập. */
  commissionAmount: number | null;
  /** Thuê bao gắn với cơ hội đã Chốt Thắng — chỉ khi đó mới nhập / sửa được hoa hồng. */
  isClosedWon: boolean;
  currency: string;
  startDate: string;
  endDate: string | null;
  status: SaasSubscriptionStatus;
  renewedAt: string | null;
  notes: string | null;
}

export interface SaasSubscriptionUpsertPayload {
  partnerId: number;
  saasCategoryId: number | null;
  productId: number | null;
  mrr: number | null;
  /** PUT ghi đè toàn bộ: luôn gửi, `null` = xoá. */
  commissionAmount: number | null;
  startDate: string;
  endDate: string | null;
  status: SaasSubscriptionStatus;
  renewedAt: string | null;
  notes: string | null;
}

export interface SaasSubscriptionPageParams {
  status?: string;
  partnerId?: number;
  productId?: number;
  saasCategoryId?: number;
  search?: string;
  page: number;
  pageSize: number;
}

export interface SaasSubscriptionPageResult extends SaasSubscriptionListResult {
  size: number;
  page: number;
  totalPages: number;
}

export interface SaasSubscriptionListResult {
  items: SaasSubscriptionRecord[];
  total: number;
}

/** Chi phí vận hành sản phẩm theo tháng (mục SAAS_COST): chỉ còn đọc từ BE, màn Nhập số liệu không còn ô nhập (BOD 17/12). */
export interface SaasCostsMonthData {
  infrastructure: number | null;
  support: number | null;
  rnd: number | null;
  other: number | null;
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
  /** Bỏ trống = tab không có gì để sao chép từ tháng trước. */
  copyFromPrevious?: () => void;
}
