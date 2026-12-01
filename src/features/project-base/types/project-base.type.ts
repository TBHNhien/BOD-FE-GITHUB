export type PbStatus = "inProgress" | "completed" | "delayed";
export type PbHealth = "onTrack" | "atRisk";
export type PbSector = "digital" | "aiot" | "infra" | "agri" | "other";
export type PbProjectType = "deployCustom" | "platform" | "rollout";
export type PbWorkstream = "crm" | "callcenter" | "cdp" | "integration" | "deploy" | "handover";
export type PbTeamRole = "dev" | "ba" | "qa" | "impl" | "ops" | "pmo";
export type PbCostGroup = "staff" | "infra" | "device" | "outsource" | "operation" | "other";
export type PbDocType = "contract" | "appendix" | "voucher" | "other";
export type PbMilestoneState = "accepted" | "inProgress" | "pending";
export type PbCashState = "received" | "upcoming" | "remaining";

/** Số tiền ở màn 2.1 tính theo tỷ đồng. */
export interface PbPortfolioProject {
  id: string;
  code: string;
  name: string;
  client: string;
  sector: PbSector;
  start: string;
  end: string;
  status: PbStatus;
  health: PbHealth;
  progress: number;
  contractValue: number;
  revenue: number;
  cost: number;
  profit: number;
}

export interface PbPortfolioData {
  kpis: {
    total: number;
    inProgress: number;
    completed: number;
    delayed: number;
    avgMargin: number;
  };
  sectors: { code: PbSector; count: number }[];
  progress: {
    labels: string[];
    plan: number[];
    actual: number[];
    avgActual: number;
    avgPlan: number;
  };
  finance: {
    contractValue: number;
    revenue: number;
    cost: number;
    grossProfit: number;
    margin: number;
  };
  monthly: { labels: string[]; revenue: number[]; cost: number[]; profit: number[] };
  statusMix: { code: "onTrack" | "atRisk" | "delayed"; count: number }[];
  projects: PbPortfolioProject[];
}

/** Số tiền ở màn 2.2 tính theo đồng. */
export interface PbProjectDetail {
  id: string;
  code: string;
  name: string;
  goal: string;
  client: string;
  type: PbProjectType;
  pm: string;
  start: string;
  end: string;
  days: number;
  status: PbStatus;
  progress: number;
  contractValue: number;
  customer: {
    short: string;
    segment: string;
    scale: string;
    address: string;
    representative: string;
    phone: string;
    email: string;
    strategic: boolean;
    projectCount: number;
    totalValue: number;
    recognizedRevenue: number;
    receivable: number;
    projects: { name: string; value: number }[];
  };
  team: { code: PbTeamRole; count: number }[];
  workstreams: { code: PbWorkstream; scope: string }[];
  pnl: {
    revenue: number;
    cost: number;
    grossProfit: number;
    margin: number;
    labels: string[];
    revenueSeries: number[];
    costSeries: number[];
    profitSeries: number[];
  };
  costs: { code: PbCostGroup; amount: number }[];
  milestones: {
    code: string;
    title: string;
    amount: number;
    percent: number;
    date: string;
    state: PbMilestoneState;
  }[];
  cashflow: {
    items: { code: PbCashState; amount: number; percent: number }[];
    timeline: { label: string; amount: number; state: PbCashState }[];
  };
  documents: { code: PbDocType; count: number }[];
  /** Danh sách dự án để chuyển nhanh ở ô chọn dự án. */
  siblings: { id: string; name: string }[];
}
