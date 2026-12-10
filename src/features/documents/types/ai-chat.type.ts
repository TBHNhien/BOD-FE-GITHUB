/** One saved question/answer pair — `AiChatExchangeResponse` on the BE. */
export interface AiChatExchange {
  id: number;
  message: string;
  reply: string;
  /** UTC ISO timestamp. */
  createdAt: string;
}

/** `GET /api/ai/chat/history` — `items` newest first; pass `nextBeforeId` as `beforeId` for older ones. */
export interface AiChatHistory {
  items: AiChatExchange[];
  hasNext: boolean;
  nextBeforeId: number | null;
}

export interface AiChatHistoryParams {
  beforeId?: number;
  pageSize: number;
}
