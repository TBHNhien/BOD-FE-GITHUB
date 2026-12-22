import type { AssistantMessage, ToolMessage } from "@copilotkit/react-core/v2";
import type { AiChatExchange } from "../types/ai-chat.type";

const CARD_TOOL_PREFIX = "ui_";

export interface AiSavedReplyMessages {
  messages: AssistantMessage[];
  toolMessages: ReadonlyMap<string, ToolMessage>;
  /** Thẻ người dùng chưa trả lời; mở lại chỉ còn để xem. */
  unansweredCardIds: ReadonlySet<string>;
}

/**
 * Dựng lại câu trả lời đã lưu thành tin nhắn như lúc đang chạy, để vẽ bằng cùng component.
 * `null` với lượt lưu trước khi BE giữ `steps`: chỉ còn phần chữ.
 */
export const toSavedReplyMessages = (exchange: AiChatExchange): AiSavedReplyMessages | null => {
  if (!exchange.steps?.length) return null;

  const messages: AssistantMessage[] = [];
  const toolMessages = new Map<string, ToolMessage>();
  const unansweredCardIds = new Set<string>();
  let hasCard = false;

  const startMessage = () => {
    const message: AssistantMessage = {
      id: `saved-${exchange.id}-${messages.length}`,
      role: "assistant",
      toolCalls: [],
    };
    messages.push(message);
    hasCard = false;
    return message;
  };

  // Trong một tin nhắn: dòng trạng thái, rồi chữ, rồi thẻ. Gặp phần đứng trước thì là tin nhắn mới.
  for (const { text, toolCallId, toolName, arguments: args, result } of exchange.steps) {
    const current = messages.at(-1);
    const openMessage = current && !current.content && !hasCard ? current : null;
    if (text) {
      (openMessage ?? startMessage()).content = text;
      continue;
    }
    if (!toolCallId || !toolName) continue;

    const isCard = toolName.startsWith(CARD_TOOL_PREFIX);
    const message = (isCard ? current : openMessage) ?? startMessage();
    message.toolCalls?.push({
      id: toolCallId,
      type: "function",
      function: { name: toolName, arguments: args ?? "" },
    });
    // Luôn có tin trả lời (kể cả rỗng): thiếu nó CopilotKit coi thẻ là đang chạy.
    toolMessages.set(toolCallId, {
      id: `saved-result-${toolCallId}`,
      role: "tool",
      toolCallId,
      content: result ?? "",
    });
    if (isCard) {
      hasCard = true;
      if (result === null || result === undefined) unansweredCardIds.add(toolCallId);
    }
  }

  return messages.length > 0 ? { messages, toolMessages, unansweredCardIds } : null;
};
