import {
  INITIAL_AI_AGENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PARTNERS,
  INITIAL_PRODUCTS,
  INITIAL_PROJECTS,
} from "./seeds";
import type {
  MockAiAgent,
  MockNotification,
  MockPartner,
  MockProjectRecord,
  MockSaasProduct,
} from "./types";

interface MockDbShape {
  projects: MockProjectRecord[];
  products: MockSaasProduct[];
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
      projects: structuredClone(INITIAL_PROJECTS),
      products: structuredClone(INITIAL_PRODUCTS),
      aiAgents: structuredClone(INITIAL_AI_AGENTS),
      partners: structuredClone(INITIAL_PARTNERS),
      notifications: structuredClone(INITIAL_NOTIFICATIONS),
    };
  } else if (!globalForMockDb.__mebiMockDb.notifications) {
    globalForMockDb.__mebiMockDb.notifications = structuredClone(INITIAL_NOTIFICATIONS);
  }
  return globalForMockDb.__mebiMockDb;
};
