"use client";

import { createContext } from "react";

interface AiChatSend {
  /** Gửi `text` như câu hỏi tiếp theo của người dùng; phần đang gõ dở trong ô nhập giữ nguyên. */
  send: (text: string) => void;
  /** AI đang trả lời: chưa gửi thêm được. */
  disabled: boolean;
}

/** Cho thẻ trong câu trả lời gửi câu hỏi tiếp theo; `null` khi thẻ nằm ngoài khung chat. */
export const AiChatSendContext = createContext<AiChatSend | null>(null);
