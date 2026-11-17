export type {
  NotificationCategory,
  NotificationItem as MockNotification,
} from "@/shared/types/notification.type";

export type ProjectStatus = "on_track" | "watching" | "almost_done" | "completed";

export type ProjectArchitecture =
  | "modular_monolith"
  | "microservices"
  | "multi_tenant_saas"
  | "event_driven"
  | "data_platform"
  | "ai_agent_platform";

export interface MockProjectRecord {
  id: string;
  code: string;
  name: string;
  businessUnit: string;
  domain: string;
  pmName: string;
  architecture: ProjectArchitecture;
  techStack: string;
  objective: string;
  usage: string;
  headcount: number;
  manMonths: number;
  contractValue: number;
  costBudget: number;
  actualCost: number;
  progress: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  reusableAssets: string[];
  lessonsLearned: string;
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
