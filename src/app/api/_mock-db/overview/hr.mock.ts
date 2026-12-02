import type { HrDashboardData } from "@/features/dashboard";

/** Dữ liệu mẫu màn 1.4 (BE chưa có module nhân sự). Tổng 90 người khớp mọi biểu đồ. */
export const HR_MOCK = {
  kpis: [
    { key: "headcount", value: 90, delta: 12.5, deltaUnit: "percent" },
    { key: "hires", value: 14, delta: 27.3, deltaUnit: "percent" },
    { key: "leavers", value: 6, delta: -14.3, deltaUnit: "percent" },
    { key: "attritionRate", value: 6.7, delta: -2.1, deltaUnit: "points" },
    { key: "coreStaff", value: 68.9, delta: 0, deltaUnit: "none" },
    { key: "productivity", value: 140_900_000, delta: 14.3, deltaUnit: "percent" },
  ],
  hiresLeavers: {
    hiresPrevious: 11,
    hiresCurrent: 14,
    hiresDeltaPercent: 27.3,
    leaversPrevious: 7,
    leaversCurrent: 6,
    leaversDeltaPercent: -14.3,
  },
  highlights: {
    hiresActual: 14,
    hiresPlan: 18,
    trainingHours: 420,
    trainingDeltaPercent: 35.5,
    mandatoryTrainingPercent: 96,
    enps: 72,
    enpsDeltaPoints: 6,
  },
  departments: [
    { code: "KD", headcount: 12, delta: 2 },
    { code: "SP", headcount: 13, delta: 1 },
    { code: "CN", headcount: 32, delta: 2 },
    { code: "TK", headcount: 16, delta: 0 },
    { code: "VH", headcount: 14, delta: 0 },
    { code: "TC", headcount: 3, delta: 0 },
  ],
  monthly: [
    { label: "T1", headcount: 78, hires: 3, leavers: 1, attritionPercent: 1.3 },
    { label: "T2", headcount: 80, hires: 3, leavers: 1, attritionPercent: 1.3 },
    { label: "T3", headcount: 82, hires: 4, leavers: 2, attritionPercent: 2.4 },
    { label: "T4", headcount: 83, hires: 2, leavers: 1, attritionPercent: 1.2 },
    { label: "T5", headcount: 84, hires: 3, leavers: 2, attritionPercent: 2.4 },
    { label: "T6", headcount: 85, hires: 2, leavers: 1, attritionPercent: 1.2 },
    { label: "T7", headcount: 86, hires: 3, leavers: 2, attritionPercent: 2.3 },
    { label: "T8", headcount: 87, hires: 3, leavers: 2, attritionPercent: 2.3 },
    { label: "T9", headcount: 87, hires: 2, leavers: 2, attritionPercent: 2.3 },
    { label: "T10", headcount: 88, hires: 3, leavers: 2, attritionPercent: 2.3 },
    { label: "T11", headcount: 90, hires: 4, leavers: 2, attritionPercent: 2.2 },
    { label: "T12", headcount: 90, hires: 2, leavers: 3, attritionPercent: 3.3 },
  ],
  tenures: [
    { code: "over2", headcount: 62 },
    { code: "from1to2", headcount: 18 },
    { code: "under1", headcount: 10 },
  ],
  costBreakdown: [
    { key: "salary", percent: 68 },
    { key: "bonus", percent: 17 },
    { key: "benefits", percent: 12 },
    { key: "trainingRecruit", percent: 3 },
  ],
} satisfies HrDashboardData;
