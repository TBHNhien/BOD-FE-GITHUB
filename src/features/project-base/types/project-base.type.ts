export type PbStatus = "inProgress" | "completed" | "delayed";
export type PbHealth = "onTrack" | "atRisk";
export type PbSector = "digital" | "aiot" | "infra" | "agri" | "other";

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
