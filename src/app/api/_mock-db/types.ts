export type {
  NotificationCategory,
  NotificationItem as MockNotification,
} from "@/shared/types/notification.type";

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
