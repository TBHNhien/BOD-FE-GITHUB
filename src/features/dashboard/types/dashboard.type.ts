export type DashboardPeriod = "month" | "quarter" | "year";

export interface KpiMetric {
  value: number;
  badge: string;
  subtext: string;
}

export interface MonthlyFinanceItem {
  label: string;
  revenue: number;
  cost: number;
  pnl: number;
}

export interface PriorityProjectSummary {
  id: string;
  name: string;
  businessUnit: string;
  valueBillion: number;
  progress: number;
  status: "on_track" | "watching" | "almost_done" | "completed";
}

export interface ProductPerformanceItem {
  id: string;
  name: string;
  customers: number;
  arrBillion: number;
  growthPercent: number;
}

export interface FeaturedPartnerItem {
  id: string;
  name: string;
  shortTag: string;
  tier: string;
  connectedProjects: number;
}

export interface DashboardOverviewData {
  period: DashboardPeriod;
  dateRangeLabel: string;
  kpis: {
    activeProjects: KpiMetric;
    saasProducts: KpiMetric;
    activeAgents: KpiMetric;
    ecosystemPartners: KpiMetric;
  };
  finance: {
    revenueBillion: number;
    revenueGrowth: string;
    costBillion: number;
    costShare: string;
    pnlBillion: number;
    pnlGrowth: string;
    monthlySeries: MonthlyFinanceItem[];
  };
  margin: {
    netMarginPercent: number;
    annualTargetPercent: number;
    exceededPoints: number;
    grossProfitBillion: number;
    operatingCostBillion: number;
    netProfitBillion: number;
  };
  priorityProjects: {
    totalCount: number;
    items: PriorityProjectSummary[];
    pipelineBillion: number;
    acceptedBillion: number;
    pendingRisks: number;
  };
  productPerformance: ProductPerformanceItem[];
  agentPerformance: {
    completionRate: number;
    running: number;
    training: number;
    needsAttention: number;
    tasksProcessed: number;
    hoursSaved: number;
  };
  featuredPartners: {
    totalPartners: number;
    items: FeaturedPartnerItem[];
    coveredIndustries: number;
    targetIndustries: number;
    coveragePercent: number;
  };
}
