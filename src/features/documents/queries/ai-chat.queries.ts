import { infiniteQueryOptions, queryOptions, type InfiniteData } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getAiChatConversations,
  getAiChatHistory,
  getAiChatImage,
} from "../services/ai-chat.service";
import type { AiChatConversationPage, AiChatExchange, AiChatHistory } from "../types/ai-chat.type";

const HISTORY_PAGE_SIZE = 20;
const CONVERSATION_PAGE_SIZE = 20;

export const aiChatKeys = {
  all: ["ai-chat"] as const,
  // Keyed by user: history is per account, so another login never sees this cache.
  history: (userId: string, conversationId: string) =>
    [...aiChatKeys.all, "history", userId, conversationId] as const,
  conversations: (userId: string) => [...aiChatKeys.all, "conversations", userId] as const,
  image: (url: string) => [...aiChatKeys.all, "image", url] as const,
};

export const aiChatQueries = {
  // A saved image never changes, and the url is unique per exchange, so it is cached for the session.
  image: (url: string) =>
    queryOptions({
      queryKey: aiChatKeys.image(url),
      queryFn: ({ signal }) => getAiChatImage(url, { signal }),
      staleTime: Infinity,
    }),
  // Not kept after leaving the page: the next visit needs the current last conversation to decide what to open.
  conversations: (userId: string) =>
    infiniteQueryOptions({
      queryKey: aiChatKeys.conversations(userId),
      initialPageParam: 1,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getAiChatConversations(
            { page: pageParam, pageSize: CONVERSATION_PAGE_SIZE },
            { signal },
          ),
        ),
      getNextPageParam: (last: AiChatConversationPage, _pages, lastPage) =>
        last.hasNext ? lastPage + 1 : undefined,
      gcTime: 0,
    }),
  // Loaded once per opened conversation and never refetched under it: turns sent since then are already on screen,
  // so a refetch would show them twice. Reopening the conversation loads it again.
  history: (userId: string, conversationId: string) =>
    infiniteQueryOptions({
      queryKey: aiChatKeys.history(userId, conversationId),
      initialPageParam: undefined as number | undefined,
      queryFn: async ({ pageParam, signal }) =>
        unwrapApiResult(
          await getAiChatHistory(
            { conversationId, beforeId: pageParam, pageSize: HISTORY_PAGE_SIZE },
            { signal },
          ),
        ),
      getNextPageParam: (last: AiChatHistory) =>
        last.hasNext && last.nextBeforeId !== null ? last.nextBeforeId : undefined,
      staleTime: Infinity,
      gcTime: 0,
    }),
};

/**
 * Puts a just-sent exchange at the head of the newest page. The page cursors stay untouched, so
 * "load older" still continues from where the history left off.
 */
export const prependSentExchange = <TPageParam>(
  data: InfiniteData<AiChatHistory, TPageParam> | undefined,
  exchange: AiChatExchange,
): InfiniteData<AiChatHistory, TPageParam> | undefined => {
  if (!data || data.pages.length === 0) return data;
  const [newest, ...older] = data.pages;
  return { ...data, pages: [{ ...newest, items: [exchange, ...newest.items] }, ...older] };
};

/** All loaded pages as one thread: oldest first, each id once (a refetch may repeat a sent one). */
export const toThread = (data: InfiniteData<AiChatHistory> | undefined): AiChatExchange[] => {
  const byId = new Map<number, AiChatExchange>();
  for (const page of data?.pages ?? []) {
    for (const item of page.items) byId.set(item.id, item);
  }
  return [...byId.values()].sort((a, b) => a.id - b.id);
};
