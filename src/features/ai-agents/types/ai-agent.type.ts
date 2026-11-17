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
}

export interface AiAgentFilterParams {
  q?: string;
  protocol?: string;
}
