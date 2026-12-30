import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

interface AiChatRunState {
  /** The conversation the AI is answering in this tab. Kept when the user leaves the page or reloads it. */
  running: { userId: string; conversationId: string; /** Epoch ms. */ seenAt: number } | null;
  markRunning: (userId: string, conversationId: string) => void;
  markDone: (conversationId: string) => void;
}

export const useAiChatRunStore = create<AiChatRunState>()(
  persist(
    (set) => ({
      running: null,
      markRunning: (userId, conversationId) =>
        set({ running: { userId, conversationId, seenAt: Date.now() } }),
      markDone: (conversationId) =>
        set((state) =>
          state.running?.conversationId === conversationId ? { running: null } : state,
        ),
    }),
    { name: "bod-ai-chat-run", storage: createJSONStorage(() => sessionStorage) },
  ),
);
