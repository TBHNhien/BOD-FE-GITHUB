/** Màn 1.6 — Rủi ro & Trung tâm quyết định. BE chưa có API: lấy từ mock `/api/mock/overview/risk`. */

/** Thang 5 mức dùng cho mức độ rủi ro, ảnh hưởng và khả năng xảy ra. */
export type RiskScale = "veryHigh" | "high" | "medium" | "low" | "veryLow";
export type RiskStatus = "processing" | "overdue" | "monitoring" | "resolved";

export interface RiskKpi {
  value: number;
  /** Chênh so với kỳ trước (số tuyệt đối, hoặc điểm % với `onTimeRate`, hoặc % với `newRisks`). */
  delta: number;
}

export interface RiskItem {
  code: string;
  group: string;
  description: string;
  level: RiskScale;
  likelihood: RiskScale;
  /** impact × likelihood (1–25). */
  score: number;
  ownerName: string;
  ownerInitials: string;
  ownerRole: string;
  response: string;
  dueDate: string;
  status: RiskStatus;
}

/** Loại quyết định — chỉ để chọn icon hiển thị. */
export type DecisionKind = "infrastructure" | "hiring" | "scope" | "budget";
/** Loại cảnh báo — chỉ để chọn icon hiển thị. */
export type AlertKind = "project" | "debt" | "release" | "capacity";

export interface PendingDecision {
  id: string;
  kind: DecisionKind;
  title: string;
  detail: string;
  /** Giá trị đề xuất (tỷ VND), null khi không phải quyết định tiền. */
  amountBillion: number | null;
  proposerName: string;
  proposerRole: string;
  dueDate: string;
}

export interface RiskPriorityAlert {
  key: string;
  kind: AlertKind;
  /** 1 = cấp độ cao nhất. */
  tier: 1 | 2;
  title: string;
  detail: string;
}

export interface RiskHistoryEntry {
  date: string;
  text: string;
  actor: string;
  outcome: string;
}

export interface RiskOverviewData {
  kpis: {
    critical: RiskKpi;
    newRisks: RiskKpi;
    overdue: RiskKpi;
    needDecision: RiskKpi;
    onTimeRate: RiskKpi;
  };
  /** matrix[hàng ảnh hưởng 5→1][cột khả năng 1→5]. */
  matrix: number[][];
  totalRisks: number;
  levelCounts: { level: RiskScale; count: number }[];
  groups: { label: string; count: number }[];
  trend: { labels: string[]; newRisks: number[]; resolved: number[]; backlog: number[] };
  register: RiskItem[];
  pendingDecisions: PendingDecision[];
  approvalSla: {
    maxWorkingDays: number;
    inAppraisal: number;
    awaitingBod: number;
    approvedThisQuarter: number;
    onTimeRate: number;
  };
  priorityAlerts: RiskPriorityAlert[];
  history: RiskHistoryEntry[];
}
