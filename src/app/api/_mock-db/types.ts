export type ProjectStatus = "on_track" | "watching" | "almost_done" | "completed";

export interface MockProjectRecord {
  id: string;
  code: string;
  name: string;
  businessUnit: string;
  domain: string;
  pmName: string;
  contractValue: number;
  costBudget: number;
  manMonths: number;
  progress: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  techStack: string;
  description: string;
  updatedAt: string;
}

export interface MockSaasProduct {
  id: string;
  code: string;
  name: string;
  category: string;
  layer: "Common Layer" | "Application Layer";
  stage: "Commercial" | "Trial" | "Demo";
  customers: number;
  arrBillion: number;
  growthPercent: number;
  summary: string;
}

export interface MockAiAgent {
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

export interface MockPartner {
  id: string;
  code: string;
  name: string;
  shortTag: string;
  tier: string;
  industry: string;
  connectedProjects: number;
  mebiOsConnected: boolean;
  contactEmail: string;
}
