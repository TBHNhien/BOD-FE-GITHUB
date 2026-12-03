import type { AiAlertRule } from "@/features/ai-usage";
import type { WorkflowProcess } from "@/features/approval-workflows";
import type { BodMember } from "@/features/org-chart";
import {
  INITIAL_AI_ALERT_RULES,
  INITIAL_AI_PRODUCT_USAGE,
  type MockAiProductUsage,
} from "./ai-usage.seeds";
import { INITIAL_WORKFLOWS } from "./approval-workflow.mock";
import { INITIAL_DATA_ENTRY_STATE, type DataEntryMockState } from "./data-entry.mock";
import { INITIAL_BOD_MEMBERS } from "./org-chart.mock";
import { INITIAL_AI_AGENTS, INITIAL_NOTIFICATIONS } from "./seeds";
import type { MockAiAgent, MockNotification } from "./types";

/** Dữ liệu mock cho các module BE chưa có API (AI Agent, Chi phí AI, Thông báo, BOD). */
interface MockDbShape {
  seedVersion: number;
  aiAgents: MockAiAgent[];
  aiProductUsage: MockAiProductUsage[];
  aiAlertRules: AiAlertRule[];
  notifications: MockNotification[];
  bodMembers: BodMember[];
  workflows: WorkflowProcess[];
  dataEntry: DataEntryMockState;
}

/** Tăng số này mỗi khi đổi dữ liệu seed (BOD, quy trình, nhập liệu…) để server dev đang chạy tự nạp lại. */
const MOCK_SEED_VERSION = 5;

const globalForMockDb = globalThis as unknown as {
  __mebiMockDb?: MockDbShape;
};

export const getMockDb = (): MockDbShape => {
  const current = globalForMockDb.__mebiMockDb;
  // Dữ liệu cũ còn trong bộ nhớ dev (khác phiên bản seed) thì nạp lại — không cần restart server.
  if (!current || !current.aiProductUsage || current.seedVersion !== MOCK_SEED_VERSION) {
    globalForMockDb.__mebiMockDb = {
      seedVersion: MOCK_SEED_VERSION,
      aiAgents: structuredClone(INITIAL_AI_AGENTS),
      aiProductUsage: structuredClone(INITIAL_AI_PRODUCT_USAGE),
      aiAlertRules: structuredClone(INITIAL_AI_ALERT_RULES),
      notifications: structuredClone(INITIAL_NOTIFICATIONS),
      bodMembers: structuredClone(INITIAL_BOD_MEMBERS),
      workflows: structuredClone(INITIAL_WORKFLOWS),
      dataEntry: structuredClone(INITIAL_DATA_ENTRY_STATE),
    };
  }
  return globalForMockDb.__mebiMockDb as MockDbShape;
};
