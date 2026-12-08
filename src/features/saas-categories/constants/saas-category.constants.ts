import type { SaasBillingCycle } from "../types/saas-category.type";

export const SAAS_BILLING_CYCLES: readonly SaasBillingCycle[] = [
  "MONTHLY",
  "QUARTERLY",
  "YEARLY",
] as const;

export const SAAS_BILLING_CYCLE_MONTHS: Record<SaasBillingCycle, number> = {
  MONTHLY: 1,
  QUARTERLY: 3,
  YEARLY: 12,
};
