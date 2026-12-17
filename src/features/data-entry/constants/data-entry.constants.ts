import type {
  ClosingStatus,
  DataEntryTabKey,
  HrWorkforceKey,
  PaymentMilestoneStatus,
  PlannedExpenseApprovalStatus,
  SaasPlanTier,
  SaasSubscriptionStatus,
} from "../types/data-entry.type";

/** Thứ tự các ô nhập "Biến động & cơ cấu nhân sự". */
export const HR_WORKFORCE_KEYS: readonly HrWorkforceKey[] = [
  "hires",
  "leavers",
  "tenureUnder3Months",
  "tenure3To6Months",
  "tenure6To12Months",
  "tenureOver1Year",
  "levelExecutive",
  "levelManager",
  "levelStaff",
  "levelContractor",
  "levelIntern",
];

export const DATA_ENTRY_TABS: readonly DataEntryTabKey[] = [
  "finance",
  "accounting",
  "planned-expenses",
  "payment-milestones",
  "hr",
  "saas",
] as const;

export const isDataEntryTab = (value: string): value is DataEntryTabKey =>
  (DATA_ENTRY_TABS as readonly string[]).includes(value);

export const CLOSING_STATUSES: readonly ClosingStatus[] = ["OPEN", "CLOSING", "CLOSED"] as const;

export const PLANNED_EXPENSE_STATUSES: readonly PlannedExpenseApprovalStatus[] = [
  "PENDING",
  "APPROVED",
  "REJECTED",
] as const;

export const PAYMENT_MILESTONE_STATUSES: readonly PaymentMilestoneStatus[] = [
  "PLANNED",
  "INVOICED",
  "PAID",
] as const;

export const SAAS_PLAN_TIERS: readonly SaasPlanTier[] = ["STARTER", "PRO", "ENTERPRISE"] as const;

export const SAAS_SUBSCRIPTION_STATUSES: readonly SaasSubscriptionStatus[] = [
  "NEW",
  "ACTIVE",
  "RENEWED",
  "INACTIVE",
  "CANCELED",
] as const;

export const MONTHLY_FORM_TABS: ReadonlySet<DataEntryTabKey> = new Set<DataEntryTabKey>([
  "finance",
  "accounting",
  "hr",
  "saas",
]);

export const MONTH_PATTERN = /^\d{4}-(0[1-9]|1[0-2])$/;
