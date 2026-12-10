import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { AiChatExchange, AiChatHistory, AiChatHistoryParams } from "../types/ai-chat.type";

/** Above the BFF's 75s upstream timeout, so the BFF always answers first (with the BE's 504 if any). */
const SEND_TIMEOUT_MS = 90_000;

export const getAiChatHistory = (params: AiChatHistoryParams, options?: RequestOptions) =>
  callApi<AiChatHistory>(ApiRouters.AI_CHAT.HISTORY, params, "get", options);

export const sendAiChat = (message: string) =>
  callApi<AiChatExchange>(ApiRouters.AI_CHAT.ROOT, { message }, "post", {
    timeout: SEND_TIMEOUT_MS,
  });
