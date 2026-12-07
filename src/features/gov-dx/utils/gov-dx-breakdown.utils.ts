import type { DxProjectItem, DxProvinceSummary } from "@/features/digital-transform-revenue";

const COMPLETED = "ACCEPTED";
const IN_PROGRESS = "IN_PROGRESS";
const DELAYED = "DELAYED";

export const collectDxProjects = (
  provinces: readonly DxProvinceSummary[],
): readonly DxProjectItem[] => provinces.flatMap((province) => province.projects);

export interface DxStatusBreakdown {
  total: number;
  completed: number;
  inProgress: number;
  delayed: number;
  other: number;
}

/** Cùng quy ước CEO portfolio: Hoàn thành · Đang triển khai · Chậm · Khác. */
export const buildDxStatusBreakdown = (projects: readonly DxProjectItem[]): DxStatusBreakdown => {
  let completed = 0;
  let delayed = 0;
  let inProgressRaw = 0;
  for (const project of projects) {
    const status = project.status.trim().toUpperCase();
    const schedule = project.scheduleStatus.trim().toUpperCase();
    if (status === COMPLETED) {
      completed += 1;
      continue;
    }
    if (schedule === DELAYED) {
      delayed += 1;
      continue;
    }
    if (status === IN_PROGRESS) {
      inProgressRaw += 1;
      continue;
    }
  }
  const total = projects.length;
  const inProgress = inProgressRaw;
  const other = Math.max(0, total - completed - inProgress - delayed);
  return { total, completed, inProgress, delayed, other };
};

export interface DxCustomerBreakdownItem {
  partnerId: number | null;
  name: string;
  projectCount: number;
  percentage: number;
}

const CUSTOMER_TOP = 4;

/** Top khách theo số dự án; phần còn lại gộp othersCount. */
export const buildDxCustomerBreakdown = (
  projects: readonly DxProjectItem[],
): {
  top: DxCustomerBreakdownItem[];
  othersCount: number;
  othersProjectCount: number;
  noneCount: number;
  total: number;
} => {
  const total = projects.length;
  const byPartner = new Map<number, { name: string; count: number }>();
  let noneCount = 0;
  for (const project of projects) {
    if (!project.partnerId) {
      noneCount += 1;
      continue;
    }
    const current = byPartner.get(project.partnerId);
    if (current) {
      current.count += 1;
    } else {
      byPartner.set(project.partnerId, {
        name: project.partnerName || project.partnerCode || String(project.partnerId),
        count: 1,
      });
    }
  }
  const ranked = [...byPartner.entries()]
    .map(([partnerId, item]) => ({
      partnerId,
      name: item.name,
      projectCount: item.count,
      percentage: total > 0 ? (item.count / total) * 100 : 0,
    }))
    .sort((a, b) => b.projectCount - a.projectCount);
  const top = ranked.slice(0, CUSTOMER_TOP);
  const rest = ranked.slice(CUSTOMER_TOP);
  return {
    top,
    othersCount: rest.length,
    othersProjectCount: rest.reduce((sum, item) => sum + item.projectCount, 0),
    noneCount,
    total,
  };
};
