export interface AiAgentItem {
  id: string;
  code: string;
  name: string;
  persona: string;
  organizationUnit: string;
  protocol: "Agent-to-Agent" | "Org-to-Org" | "Cloud-IoT";
  status: "running" | "training" | "attention";
  completionRate: number;
  monthlyTasks: number;
  hoursSaved: number;
  skills: string[];
  /** Model AI chính Agent đang dùng (VD: GPT-4o). */
  primaryModel: string;
  /** Chi phí AI tháng hiện tại (USD) — đã tính trong chi phí sản phẩm tương ứng. */
  monthlyAiCost: number;
}

export interface AiAgentFilterParams {
  q?: string;
  protocol?: string;
}
