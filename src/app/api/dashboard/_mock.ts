import { getMockDb } from "@/app/api/_mock-db/store";
import type { MockProjectRecord } from "@/app/api/_mock-db/types";
import type {
  ExecutiveOverviewData,
  ExecutivePortfolioData,
  ProjectPortfolioItem,
} from "@/features/dashboard";
import type { ProjectLifecycleStatus, ProjectScheduleStatus } from "@/features/projects";
import { dashboardOk } from "./_http";

const BILLION = 1_000_000_000;
const toVnd = (billion: number): number => Math.round(billion * BILLION);

const lifecycleOf = (status: MockProjectRecord["status"]): ProjectLifecycleStatus => {
  if (status === "completed") return "ACCEPTED";
  if (status === "watching") return "ON_HOLD";
  return "IN_PROGRESS";
};

const scheduleOf = (status: MockProjectRecord["status"]): ProjectScheduleStatus => {
  if (status === "watching") return "AT_RISK";
  if (status === "almost_done") return "DELAYED";
  if (status === "completed") return "ON_TRACK";
  return "ON_TRACK";
};

const periodInfo = () => {
  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86_400_000).toISOString().slice(0, 10);
  const [y, m, d] = today.split("-");
  return {
    periodType: "Day",
    fromDate: today,
    toDate: today,
    compareFromDate: yesterday,
    compareToDate: yesterday,
    displayText: `${d}/${m}/${y}`,
  };
};

export const mockExecutiveOverview = () => {
  const db = getMockDb();
  const projects = db.projects;
  const revenueB = projects.reduce((sum, p) => sum + p.contractValue, 0);
  const costB = projects.reduce((sum, p) => sum + p.actualCost, 0);
  const revenue = toVnd(revenueB);
  const cost = toVnd(costB);
  const pnl = revenue - cost;

  const series = ["T1", "T2", "T3", "T4", "T5", "T6"].map((label, idx) => {
    const factor = 0.12 + idx * 0.03;
    const r = toVnd(revenueB * factor);
    const c = toVnd(costB * factor);
    return { label, revenue: r, cost: c, pnl: r - c };
  });

  const activeCount = projects.filter((p) => lifecycleOf(p.status) === "IN_PROGRESS").length;
  const onScheduleCount = projects.filter((p) => scheduleOf(p.status) === "ON_TRACK").length;
  const revenueGenerating = db.products.filter((p) => p.arrBillion > 0).length;

  const data: ExecutiveOverviewData = {
    periodInfo: periodInfo(),
    financialPerformance: {
      revenue,
      revenueGrowthPercent: 18.4,
      cost,
      costRatioPercent: revenue > 0 ? Math.round((cost / revenue) * 1000) / 10 : 0,
      pnl,
      pnlGrowthPercent: 24.1,
      currency: "VND",
    },
    profitMargin: {
      netMarginPercent: revenue > 0 ? Math.round((pnl / revenue) * 1000) / 10 : 0,
      annualTargetMarginPercent: 32.0,
      exceedTargetPoints: revenue > 0 ? Math.round((pnl / revenue) * 1000) / 10 - 32 : 0,
      grossProfit: pnl,
      operatingCost: 0,
      netProfit: pnl,
      currency: "VND",
    },
    monthlyTrend: series,
    projectsKpi: {
      activeCount,
      onScheduleCount,
      addedComparedToLastPeriod: 3,
    },
    saasProductsKpi: {
      totalCount: db.products.length,
      revenueGeneratingCount: revenueGenerating,
      growthPercent: 16.2,
    },
    partnersKpi: {
      totalCount: db.partners.length,
      newInPeriodCount: 6,
      addedComparedToLastPeriod: 4,
    },
  };

  return dashboardOk(data);
};

export const mockExecutivePortfolio = () => {
  const db = getMockDb();
  const projects = db.projects;

  const items: ProjectPortfolioItem[] = projects.slice(0, 4).map((p, idx) => ({
    id: idx + 1,
    code: p.code,
    name: p.name,
    industryName: p.domain,
    contractRevenue: toVnd(p.contractValue),
    progressPercent: p.progress,
    scheduleStatus: scheduleOf(p.status),
    status: lifecycleOf(p.status),
  }));

  const atRiskCount = projects.filter((p) => scheduleOf(p.status) === "AT_RISK").length;
  const delayedCount = projects.filter((p) => scheduleOf(p.status) === "DELAYED").length;
  const onTrackCount = projects.filter((p) => scheduleOf(p.status) === "ON_TRACK").length;
  const notAssessedCount = projects.filter((p) => scheduleOf(p.status) === "NOT_ASSESSED").length;
  const acceptedRevenue = projects
    .filter((p) => lifecycleOf(p.status) === "ACCEPTED")
    .reduce((sum, p) => sum + toVnd(p.contractValue), 0);

  const covered = 7;
  const total = 10;

  const data: ExecutivePortfolioData = {
    periodInfo: periodInfo(),
    summary: {
      totalPipelineRevenue: projects.reduce((sum, p) => sum + toVnd(p.contractValue), 0),
      acceptedRevenue,
      atRiskCount,
      delayedCount,
      onTrackCount,
      notAssessedCount,
      highRiskCount: atRiskCount + delayedCount,
      totalProjectCount: projects.length,
      currency: "VND",
    },
    projects: items,
    saasProducts: db.products.slice(0, 3).map((prd, idx) => ({
      id: idx + 101,
      code: prd.code,
      name: prd.name,
      arr: toVnd(prd.arrBillion),
      growthPercent: prd.growthPercent,
      customerCount: prd.customers,
    })),
    featuredPartners: db.partners.slice(0, 3).map((ptn, idx) => ({
      id: idx + 201,
      code: ptn.code,
      name: ptn.name,
      partnerType: ptn.tier,
      linkedProjectCount: ptn.connectedProjects,
    })),
    ecosystemCoverage: {
      coveredIndustries: covered,
      totalIndustries: total,
      ratioText: `${covered}/${total}`,
      coveragePercent: Math.round((covered / total) * 1000) / 10,
    },
  };

  return dashboardOk(data);
};
