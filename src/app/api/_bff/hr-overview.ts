import type { HrDashboardData } from "@/features/dashboard";

type HrKpi = HrDashboardData["kpis"][number];
type HrDepartment = HrDashboardData["departments"][number];
type HrMonthlyPoint = HrDashboardData["monthly"][number];
type HrShare<T extends string> = { code: T; headcount: number };
type HrTenureCode = HrDashboardData["tenures"][number]["code"];

/** Phản hồi của BE `GET /api/v1/dashboard/executive/hr-overview` (chỉ các trường dùng cho màn 1.2). */
export interface BackendHrOverview {
  summary: { totalEmployees: number; newHiresInPeriod: number; resignationsInPeriod: number };
  departments: {
    code: string;
    name: string;
    employeeCount: number;
    newHiresInPeriod: number;
    resignationsInPeriod: number;
  }[];
  comparison: {
    headcountAtPeriodEnd: number;
    headcountAtComparePeriodEnd: number;
    newHiresInComparePeriod: number;
    resignationsInComparePeriod: number;
  };
  monthly: {
    month: string;
    headcount: number;
    newHires: number;
    resignations: number;
    attritionPercent: number;
  }[];
  tenures: { code: string; employeeCount: number }[];
}

// shortcut: HRM chỉ trả 3 mốc cũ (<1 năm, 1–2 năm, ≥2 năm) không ghép được vào 4 mốc mới — bỏ qua tới khi BE trả mã 4 mốc (tên mã dưới đây là dự kiến).
const TENURE_CODES: Record<string, HrTenureCode> = {
  Under3Months: "under3m",
  From3To6Months: "from3to6m",
  From6To12Months: "from6to12m",
  Over1Year: "over1y",
};

const round1 = (value: number): number => Math.round(value * 10) / 10;

/** Chênh lệch phần trăm so với kỳ trước; kỳ trước bằng 0 thì không có phần trăm. */
const deltaPercent = (current: number, previous: number): number | null =>
  previous > 0 ? round1(((current - previous) / previous) * 100) : null;

/** Tỷ lệ nghỉ việc = số nghỉ / quân số cuối kỳ (%). */
const attrition = (leavers: number, headcount: number): number =>
  headcount > 0 ? round1((leavers / headcount) * 100) : 0;

/**
 * Dựng dữ liệu màn 1.2 từ số liệu nhân sự thật của BE. `highlights` và `personnelCost` do
 * phần Nhập số liệu bổ sung ở bước sau; chi phí nhân sự không có số cố định nên để trống.
 */
export const buildHrFromBackend = (
  be: BackendHrOverview,
): Omit<HrDashboardData, "highlights" | "personnelCost"> => {
  const { comparison, summary } = be;
  const headcount = comparison.headcountAtPeriodEnd;
  const hires = summary.newHiresInPeriod;
  const leavers = summary.resignationsInPeriod;
  const attritionCurrent = attrition(leavers, headcount);
  const attritionPrevious = attrition(
    comparison.resignationsInComparePeriod,
    comparison.headcountAtComparePeriodEnd,
  );

  const kpis: HrKpi[] = [
    {
      key: "headcount",
      value: headcount,
      delta: deltaPercent(headcount, comparison.headcountAtComparePeriodEnd),
      deltaUnit: "percent",
    },
    {
      key: "hires",
      value: hires,
      delta: deltaPercent(hires, comparison.newHiresInComparePeriod),
      deltaUnit: "percent",
    },
    {
      key: "leavers",
      value: leavers,
      delta: deltaPercent(leavers, comparison.resignationsInComparePeriod),
      deltaUnit: "percent",
    },
    {
      key: "attritionRate",
      value: attritionCurrent,
      delta:
        comparison.headcountAtComparePeriodEnd > 0
          ? round1(attritionCurrent - attritionPrevious)
          : null,
      deltaUnit: "points",
    },
  ];

  const departments: HrDepartment[] = be.departments
    .filter((d) => d.employeeCount > 0)
    .map((d) => ({
      code: d.code,
      name: d.name,
      headcount: d.employeeCount,
      delta: d.newHiresInPeriod - d.resignationsInPeriod,
    }));

  const monthly: HrMonthlyPoint[] = be.monthly.map((m) => ({
    label: `T${Number(m.month.slice(5, 7))}`,
    headcount: m.headcount,
    hires: m.newHires,
    leavers: m.resignations,
    attritionPercent: m.attritionPercent,
  }));

  const tenures: HrShare<HrTenureCode>[] = be.tenures.flatMap((t) =>
    TENURE_CODES[t.code] ? [{ code: TENURE_CODES[t.code], headcount: t.employeeCount }] : [],
  );

  return {
    hasData: headcount > 0 || hires > 0 || leavers > 0,
    kpis,
    hiresLeavers: {
      hiresPrevious: comparison.newHiresInComparePeriod,
      hiresCurrent: hires,
      hiresDeltaPercent: deltaPercent(hires, comparison.newHiresInComparePeriod),
      leaversPrevious: comparison.resignationsInComparePeriod,
      leaversCurrent: leavers,
      leaversDeltaPercent: deltaPercent(leavers, comparison.resignationsInComparePeriod),
    },
    departments,
    monthly,
    tenures,
    // BE hr-overview không có cấp bậc; buildHrFromEntry lấy từ Nhập số liệu.
    levels: [],
    costBreakdown: [],
  };
};
