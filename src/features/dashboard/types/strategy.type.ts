/** Màn 1.2 — Định hướng chiến lược & OKR. BE chưa có API: toàn bộ lấy từ mock `/api/mock/overview/strategy`. */

export type OkrStatus = "onTrack" | "atRisk" | "delayed" | "done";
export type OkrPriority = "high" | "medium" | "low";
export type OkrDepartment = "sales" | "product" | "delivery" | "tech" | "operations" | "other";

export interface StrategyPillar {
  key: string;
  name: string;
  description: string;
  /** 0–100 */
  progress: number;
}

export interface StrategyMapLayer {
  key: string;
  label: string;
  nodes: { key: string; label: string }[];
}

export interface OkrKeyResult {
  code: string;
  title: string;
  ownerName: string;
  priority: OkrPriority;
  progress: number;
  status: OkrStatus;
}

export interface OkrObjective {
  code: string;
  title: string;
  department: OkrDepartment;
  ownerName: string;
  ownerRole: string;
  priority: OkrPriority;
  /** Trung bình progress của các KR. */
  progress: number;
  status: OkrStatus;
  initiativeCodes: string[];
  keyResults: OkrKeyResult[];
}

export interface StrategyInitiative {
  code: string;
  name: string;
  progress: number;
}

export interface ResourceSegment {
  label: string;
  percent: number;
}

export interface StrategyAlert {
  key: string;
  severity: OkrPriority;
  title: string;
  detail: string;
}

export interface StrategyOverviewData {
  vision: string;
  mission: string;
  overallProgress: number;
  pillars: StrategyPillar[];
  strategyMap: StrategyMapLayer[];
  okrCompletion: { achieved: number; inProgress: number; atRisk: number; percent: number };
  quarterly: { labels: string[]; actual: number[]; plan: number[]; yearTarget: number[] };
  objectives: OkrObjective[];
  initiatives: StrategyInitiative[];
  resourceAllocation: { totalBudgetBillion: number; segments: ResourceSegment[] };
  alerts: StrategyAlert[];
}
