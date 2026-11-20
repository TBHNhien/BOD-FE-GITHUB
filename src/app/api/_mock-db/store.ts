import { INITIAL_AI_AGENTS, INITIAL_NOTIFICATIONS } from "./seeds";
import type { MockAiAgent, MockNotification } from "./types";

/** Dữ liệu mock cho các module BE chưa có API (AI Agent, Thông báo). */
interface MockDbShape {
  aiAgents: MockAiAgent[];
  notifications: MockNotification[];
}

const globalForMockDb = globalThis as unknown as {
  __mebiMockDb?: MockDbShape;
};

export const getMockDb = (): MockDbShape => {
  if (!globalForMockDb.__mebiMockDb) {
    globalForMockDb.__mebiMockDb = {
      aiAgents: structuredClone(INITIAL_AI_AGENTS),
      notifications: structuredClone(INITIAL_NOTIFICATIONS),
    };
  }
  return globalForMockDb.__mebiMockDb;
};
