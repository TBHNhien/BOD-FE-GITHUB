import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getMockDb } from "../../_mock-db/store";

type DashboardPeriod = "month" | "quarter" | "year";

const PERIOD_MULTIPLIER: Record<DashboardPeriod, number> = {
  month: 0.18,
  quarter: 0.52,
  year: 1,
};

const PERIOD_DATE_LABEL: Record<DashboardPeriod, string> = {
  month: "01/06/2026 – 30/06/2026",
  quarter: "01/04/2026 – 30/06/2026",
  year: "01/01/2026 – 30/06/2026",
};

export async function GET(request: NextRequest) {
  const rawPeriod = request.nextUrl.searchParams.get("period");
  const period: DashboardPeriod =
    rawPeriod === "month" || rawPeriod === "quarter" ? rawPeriod : "year";

  const factor = PERIOD_MULTIPLIER[period];
  const scale = (n: number) => Number((n * factor).toFixed(1));
  const db = getMockDb();

  const baseSeries = [
    { label: "T1", revenue: 6.8, cost: 4.5, pnl: 2.3 },
    { label: "T2", revenue: 7.4, cost: 4.8, pnl: 2.6 },
    { label: "T3", revenue: 8.1, cost: 5.2, pnl: 2.9 },
    { label: "T4", revenue: 8.3, cost: 5.4, pnl: 2.9 },
    { label: "T5", revenue: 8.2, cost: 5.2, pnl: 3.0 },
    { label: "T6", revenue: 9.8, cost: 6.1, pnl: 3.7 },
  ];

  const data = {
    period,
    dateRangeLabel: PERIOD_DATE_LABEL[period],
    kpis: {
      activeProjects: {
        value: period === "month" ? 19 : 24,
        badge: "+3 dự án",
        subtext: "18 đúng tiến độ",
      },
      saasProducts: {
        value: 12,
        badge: "+16,2%",
        subtext: "8 sản phẩm có doanh thu",
      },
      activeAgents: {
        value: 36,
        badge: "+24,8%",
        subtext: "124.680 tác vụ / tháng",
      },
      ecosystemPartners: {
        value: 28,
        badge: "+4 đối tác",
        subtext: "6 đối tác mới quý này",
      },
    },
    finance: {
      revenueBillion: scale(48.6),
      revenueGrowth: "+18,4%",
      costBillion: scale(31.2),
      costShare: "64,2%",
      pnlBillion: scale(17.4),
      pnlGrowth: "+24,1%",
      monthlySeries: baseSeries.map((item) => ({
        label: item.label,
        revenue: scale(item.revenue),
        cost: scale(item.cost),
        pnl: scale(item.pnl),
      })),
    },
    margin: {
      netMarginPercent: 35.8,
      annualTargetPercent: 32.0,
      exceededPoints: 3.8,
      grossProfitBillion: scale(25.1),
      operatingCostBillion: scale(7.7),
      netProfitBillion: scale(17.4),
    },
    priorityProjects: {
      totalCount: 24,
      items: db.projects.slice(0, 4).map((p) => ({
        id: p.id,
        name: p.name,
        businessUnit: p.businessUnit,
        valueBillion: p.contractValue,
        progress: p.progress,
        status: p.status,
      })),
      pipelineBillion: 24.3,
      acceptedBillion: 14.8,
      pendingRisks: 2,
    },
    productPerformance: db.products.slice(0, 3).map((prd) => ({
      id: prd.id,
      name: prd.name,
      customers: prd.customers,
      arrBillion: prd.arrBillion,
      growthPercent: prd.growthPercent,
    })),
    agentPerformance: {
      completionRate: 94.2,
      running: 29,
      training: 5,
      needsAttention: 2,
      tasksProcessed: 124680,
      hoursSaved: 2840,
    },
    featuredPartners: {
      totalPartners: 28,
      items: db.partners.slice(0, 3).map((ptn) => ({
        id: ptn.id,
        name: ptn.name,
        shortTag: ptn.shortTag,
        tier: ptn.tier,
        connectedProjects: ptn.connectedProjects,
      })),
      coveredIndustries: 7,
      targetIndustries: 10,
      coveragePercent: 70,
    },
  };

  return NextResponse.json({
    result: true,
    data,
    message: "OK",
    statusCode: 200,
  });
}
