import type { GeneralMockData } from "@/features/dashboard";

const MONTHS = ["T1", "T2", "T3", "T4", "T5", "T6", "T7", "T8", "T9", "T10", "T11", "T12"];
const PROJECT = [0.2, 0.22, 0.28, 0.32, 0.38, 0.45, 0.5, 0.55, 0.62, 0.7, 0.78, 0.95];
const SAAS = [0.1, 0.12, 0.15, 0.18, 0.22, 0.25, 0.3, 0.35, 0.42, 0.5, 0.6, 0.7];
const OTHER = [0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.18, 0.2, 0.22, 0.25, 0.28, 0.4];

const cumulative = PROJECT.reduce<number[]>((acc, p, i) => {
  const prev = acc[i - 1] ?? 0;
  return [...acc, Math.round((prev + p + SAAS[i] + OTHER[i]) * 100) / 100];
}, []);

/** MOCK 1.5 — số liệu mẫu theo ảnh thiết kế mới (5-TQ-ref); BE chưa có (xem `BE-data-gap-phan-he-1-tong-quan.md`). */
export const GENERAL_MOCK = {
  customers: { value: 210, deltaPercent: 17.3 },
  recurringRevenue: { percent: 29, deltaPoints: 4.8 },
  monthly: {
    labels: MONTHS,
    projectBillion: PROJECT,
    saasBillion: SAAS,
    otherBillion: OTHER,
    cumulativeBillion: cumulative,
  },
  revenueMix: [
    { code: "project", amountBillion: 5.83 },
    { code: "saas", amountBillion: 3.67 },
    { code: "other", amountBillion: 3.18 },
  ],
  contractMix: [
    { code: "project", amountBillion: 10.148 },
    { code: "saas", amountBillion: 5.535 },
    { code: "other", amountBillion: 2.767 },
  ],
  fieldGrowth: [
    { code: "agri", amountBillion: 4.86 },
    { code: "manufacturing", amountBillion: 2.53 },
    { code: "commerce", amountBillion: 2.12 },
    { code: "government", amountBillion: 1.82 },
    { code: "otherField", amountBillion: 1.35 },
  ],
  efficiency: {
    customerGrowthPercent: 17.3,
    renewalRatePercent: 92,
    leadConversionPercent: 27.8,
    avgRevenuePerCustomerMillion: 60.4,
  },
  projectPillar: {
    fallbackRevenueBillion: 5.83,
    marginPercent: 31.5,
    fallbackAcceptanceRatePercent: 64.2,
    docs: [
      { code: "contract", completedCount: 18, totalCount: 18 },
      { code: "appendix", completedCount: 11, totalCount: 12 },
      { code: "sow", completedCount: 16, totalCount: 18 },
      { code: "acceptance", completedCount: 12, totalCount: 18 },
    ],
    crm: {
      openOpportunities: 14,
      pipelineBillion: 8.6,
      winRatePercent: 34.2,
      wonInPeriod: 6,
    },
  },
  saasPillar: {
    fallbackRevenueBillion: 3.67,
    grossMarginPercent: 72.4,
    customerGroups: {
      current: 148,
      newCount: 24,
      renewed: 46,
      churned: 4,
      netRetentionPercent: 106.5,
    },
    pricingTiers: [
      { code: "enterprise", customerCount: 22, revenueSharePercent: 48 },
      { code: "pro", customerCount: 54, revenueSharePercent: 36 },
      { code: "starter", customerCount: 72, revenueSharePercent: 16 },
    ],
  },
} satisfies GeneralMockData;
