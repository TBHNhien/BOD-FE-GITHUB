import { ApiRouters } from "@/shared/api/api-routes";
import { callApi, callBlob } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type {
  AiChatConversationPage,
  AiChatExchange,
  AiChatHistory,
  AiChatHistoryParams,
  SendAiChatInput,
} from "../types/ai-chat.type";

/** Above the BFF's 75s upstream timeout, so the BFF always answers first (with the BE's 504 if any). */
const SEND_TIMEOUT_MS = 90_000;

export const getAiChatHistory = (params: AiChatHistoryParams, options?: RequestOptions) =>
  callApi<AiChatHistory>(ApiRouters.AI_CHAT.HISTORY, params, "get", options);

export const getAiChatConversations = (
  params: { page: number; pageSize: number },
  options?: RequestOptions,
) => callApi<AiChatConversationPage>(ApiRouters.AI_CHAT.CONVERSATIONS, params, "get", options);

export const renameAiChatConversation = (id: string, title: string) =>
  callApi<null>(ApiRouters.AI_CHAT.CONVERSATION(id), { title }, "patch");

export const deleteAiChatConversation = (id: string) =>
  callApi<null>(ApiRouters.AI_CHAT.CONVERSATION(id), undefined, "delete");

export const sendAiChat = ({ conversationId, message, images = [] }: SendAiChatInput) => {
  if (images.length === 0) {
    return callApi<AiChatExchange>(ApiRouters.AI_CHAT.ROOT, { conversationId, message }, "post", {
      timeout: SEND_TIMEOUT_MS,
    });
  }
  const data = new FormData();
  data.append("conversationId", conversationId);
  data.append("message", message);
  for (const image of images) data.append("image", image);
  return callApi<AiChatExchange>(ApiRouters.AI_CHAT.WITH_IMAGE, data, "post", {
    timeout: SEND_TIMEOUT_MS,
  });
};

/** `url` is the path the BE returned on the image (private; BFF attaches the token). */
export const getAiChatImage = (url: string, options?: RequestOptions) => callBlob(url, options);
