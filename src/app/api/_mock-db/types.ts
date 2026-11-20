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
  primaryModel: string;
  monthlyAiCost: number;
}
