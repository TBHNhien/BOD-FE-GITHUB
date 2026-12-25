import type { HrDashboardData } from "@/features/dashboard";

type HrKpi = HrDashboardData["kpis"][number];
type HrDepartment = HrDashboardData["departments"][number];
type HrShare<T extends string> = { code: T; headcount: number };
type HrTenureCode = HrDashboardData["tenures"][number]["code"];

/** Phản hồi của BE `GET /api/v1/dashboard/executive/hr-overview` (chỉ các trường dùng cho màn 1.2). */
export interface BackendHrOverview {
  departments: {
    code: string;
    name: string;
    employeeCount: number;
    newHiresInPeriod: number;
    resignationsInPeriod: number;
  }[];
  /** Số đã tính sẵn ở BE: kỳ có Nhập số liệu thì lấy số nhập, chưa nhập thì lấy HRM. */
  workforce: {
    isEntered: boolean;
    headcount: number | null;
    existingHeadcount: number | null;
    employeeCount: number | null;
    nonEmployeeCount: number | null;
    unclassifiedCount: number | null;
    newHires: number | null;
    resignations: number | null;
    attritionPercent: number | null;
    previousNewHires: number | null;
    previousResignations: number | null;
    headcountDeltaPercent: number | null;
    newHiresDeltaPercent: number | null;
    resignationsDeltaPercent: number | null;
    attritionDeltaPoints: number | null;
    monthly: {
      month: string;
      headcount: number;
      newHires: number;
      resignations: number;
      attritionPercent: number;
    }[];
  };
  tenures: { code: string; employeeCount: number }[];
}

const TENURE_CODES: Record<string, HrTenureCode> = {
  Under3Months: "under3m",
  From3To6Months: "from3to6m",
  From6To12Months: "from6to12m",
  Over1Year: "over1y",
};

/**
 * Dựng dữ liệu màn 1.2 từ số liệu nhân sự thật của BE. `personnelCost` do phần Nhập số liệu
 * bổ sung ở bước sau.
 */
export const buildHrFromBackend = (
  be: BackendHrOverview,
): Omit<HrDashboardData, "personnelCost" | "departmentHeadcounts"> => {
  const { workforce } = be;
  const headcount = workforce.headcount ?? 0;
  const hires = workforce.newHires ?? 0;
  const leavers = workforce.resignations ?? 0;

  const kpis: HrKpi[] = [
    {
      key: "headcount",
      value: headcount,
      delta: workforce.headcountDeltaPercent,
      deltaUnit: "percent",
    },
    { key: "hires", value: hires, delta: workforce.newHiresDeltaPercent, deltaUnit: "percent" },
    {
      key: "leavers",
      value: leavers,
      delta: workforce.resignationsDeltaPercent,
      deltaUnit: "percent",
    },
    {
      key: "attritionRate",
      value: workforce.attritionPercent ?? 0,
      delta: workforce.attritionDeltaPoints,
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

  const tenures: HrShare<HrTenureCode>[] = be.tenures.flatMap((t) =>
    TENURE_CODES[t.code] ? [{ code: TENURE_CODES[t.code], headcount: t.employeeCount }] : [],
  );

  return {
    hasData: workforce.isEntered || headcount > 0 || hires > 0 || leavers > 0,
    existingHeadcount: workforce.existingHeadcount ?? 0,
    employeeCount: workforce.employeeCount ?? 0,
    nonEmployeeCount: workforce.nonEmployeeCount ?? 0,
    unclassifiedCount: workforce.unclassifiedCount ?? 0,
    kpis,
    hiresLeavers: {
      hiresPrevious: workforce.previousNewHires ?? 0,
      hiresCurrent: hires,
      hiresDeltaPercent: workforce.newHiresDeltaPercent,
      leaversPrevious: workforce.previousResignations ?? 0,
      leaversCurrent: leavers,
      leaversDeltaPercent: workforce.resignationsDeltaPercent,
    },
    departments,
    monthly: workforce.monthly.map((m) => ({
      label: `T${Number(m.month.slice(5, 7))}`,
      headcount: m.headcount,
      hires: m.newHires,
      leavers: m.resignations,
      attritionPercent: m.attritionPercent,
    })),
    // Kỳ có nhập tay thì không trộn thâm niên của HRM; buildHrFromEntry điền số nhập.
    tenures: workforce.isEntered ? [] : tenures,
    costBreakdown: [],
  };
};
