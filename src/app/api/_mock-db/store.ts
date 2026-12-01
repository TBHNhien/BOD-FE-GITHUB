import type { AiAlertRule } from "@/features/ai-usage";
import type { BodMember } from "@/features/org-chart";
import {
  INITIAL_AI_ALERT_RULES,
  INITIAL_AI_PRODUCT_USAGE,
  type MockAiProductUsage,
} from "./ai-usage.seeds";
import { INITIAL_BOD_MEMBERS } from "./org-chart.mock";
import { INITIAL_AI_AGENTS, INITIAL_NOTIFICATIONS } from "./seeds";
import type { MockAiAgent, MockNotification } from "./types";

/** Dữ liệu mock cho các module BE chưa có API (AI Agent, Chi phí AI, Thông báo, BOD). */
interface MockDbShape {
  aiAgents: MockAiAgent[];
  aiProductUsage: MockAiProductUsage[];
  aiAlertRules: AiAlertRule[];
  notifications: MockNotification[];
  bodMembers: BodMember[];
}

const globalForMockDb = globalThis as unknown as {
  __mebiMockDb?: MockDbShape;
};

export const getMockDb = (): MockDbShape => {
  const current = globalForMockDb.__mebiMockDb;
  if (!current || !current.aiProductUsage || !current.bodMembers) {
    globalForMockDb.__mebiMockDb = {
      aiAgents: structuredClone(INITIAL_AI_AGENTS),
      aiProductUsage: structuredClone(INITIAL_AI_PRODUCT_USAGE),
      aiAlertRules: structuredClone(INITIAL_AI_ALERT_RULES),
      notifications: structuredClone(INITIAL_NOTIFICATIONS),
      bodMembers: structuredClone(INITIAL_BOD_MEMBERS),
    };
  }
  return globalForMockDb.__mebiMockDb as MockDbShape;
};
