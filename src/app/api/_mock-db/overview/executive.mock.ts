import type { ExecutiveExtraData } from "@/features/dashboard";

// Kiểu dữ liệu: `ExecutiveExtraData` (features/dashboard/types/executive.type.ts). Tầng app không được import sâu vào feature.

/** MOCK 1.1 — số liệu mẫu theo ảnh thiết kế mới (1-TQ-ref); BE chưa có (xem `BE-data-gap-phan-he-1-tong-quan.md`). */
export const EXECUTIVE_EXTRA_MOCK = {
  netCashflowBillion: 3.12,
  profitability: {
    grossMarginPercent: 38.4,
    grossMarginDeltaPoints: 1.8,
    grossProfitBillion: 4.87,
    profitBeforeTaxBillion: 3.33,
    profitBeforeTaxDeltaPercent: 19.4,
    profitBeforeTaxMarginPercent: 26.3,
    profitAfterTaxBillion: 2.66,
    profitAfterTaxDeltaPercent: 21.2,
    taxRatePercent: 20,
    taxAmountBillion: 0.67,
  },
  revenueStructure: [
    { key: "project", label: "Dự án triển khai", valueBillion: 5.83, percent: 46 },
    { key: "saas", label: "SaaS & MebiOS", valueBillion: 3.67, percent: 29 },
    { key: "service", label: "Dịch vụ khác", valueBillion: 3.18, percent: 25 },
  ],
  costStructure: [
    { key: "people", label: "Nhân sự", valueBillion: 4.409, percent: 44 },
    { key: "cloud", label: "Hạ tầng & Cloud", valueBillion: 1.804, percent: 18 },
    { key: "device", label: "Thiết bị & IoT", valueBillion: 1.503, percent: 15 },
    { key: "ops", label: "Vận hành", valueBillion: 1.203, percent: 12 },
    { key: "other", label: "Khác", valueBillion: 1.101, percent: 11 },
  ],
  business: { customers: 210, customerRevenueBillion: 12.68, saasCustomers: 368 },
  receivables: {
    collectedBillion: 7.98,
    upcomingBillion: 3.12,
    overdueBillion: 1.58,
    totalContractBillion: 20.19,
  },
  accounting: {
    bctc: {
      status: "reconciling",
      periodLabel: "Q4/2026",
      updatedAt: "01/12/2026",
      totalAssetsBillion: 28.4,
      currentAssetsBillion: 19.2,
      totalLiabilitiesBillion: 9.6,
      debtToAssetPercent: 33.8,
      equityBillion: 18.8,
      equityGrowthPercent: 14.2,
      currentRatio: 2.4,
    },
    plannedExpenses: {
      totalBillion: 2.8,
      approvedPercent: 71,
      items: [
        {
          id: "pe-1",
          key: "payroll",
          amountBillion: 1.4,
          dueDate: "15/12",
          status: "approved",
        },
        {
          id: "pe-2",
          key: "cloudLicense",
          amountBillion: 0.8,
          dueDate: "20/12",
          status: "pending",
        },
        {
          id: "pe-3",
          key: "equipmentVendor",
          amountBillion: 0.6,
          dueDate: "28/12",
          status: "approved",
        },
      ],
    },
    funds: {
      totalBillion: 8.5,
      growthPercent: 11.4,
      bankBillion: 7.9,
      bankPercent: 93,
      cashBillion: 0.6,
      cashPercent: 7,
      runwayMonths: 3.2,
    },
  },
  yearlyTrend: {
    labels: ["2024", "2025", "2026"],
    revenueBillion: [7.52, 9.86, 12.68],
    costBillion: [4.6, 7.8, 10.02],
    profitBillion: [1.0, 1.3, 2.66],
  },
  growth: { costPercent: 24.1, marginPoints: 3.0 },
} satisfies ExecutiveExtraData;
