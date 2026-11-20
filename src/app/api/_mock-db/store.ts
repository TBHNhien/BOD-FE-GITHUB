import { INITIAL_AI_AGENTS, INITIAL_NOTIFICATIONS, INITIAL_PARTNERS } from "./seeds";
import type { MockAiAgent, MockNotification, MockPartner } from "./types";

/** Dữ liệu mock cho các module BE chưa có API (AI Agent, Thông báo) hoặc FE chưa nối (Đối tác). */
interface MockDbShape {
  aiAgents: MockAiAgent[];
  partners: MockPartner[];
  notifications: MockNotification[];
}

const globalForMockDb = globalThis as unknown as {
  __mebiMockDb?: MockDbShape;
};

export const getMockDb = (): MockDbShape => {
  if (!globalForMockDb.__mebiMockDb) {
    globalForMockDb.__mebiMockDb = {
      aiAgents: structuredClone(INITIAL_AI_AGENTS),
      partners: structuredClone(INITIAL_PARTNERS),
      notifications: structuredClone(INITIAL_NOTIFICATIONS),
    };
  }
  return globalForMockDb.__mebiMockDb;
};
