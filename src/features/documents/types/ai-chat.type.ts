/** One image attached to an exchange — `AiChatImageResponse` on the BE. */
export interface AiChatImage {
  id: number;
  fileName: string;
  contentType: string;
  size: number;
  /** Order the images were sent to the AI. */
  sortOrder: number;
  /** Private download path (`/api/ai/chat/{exchangeId}/images/{imageId}`), needs the session cookie. */
  url: string;
}

/** One saved question/answer pair — `AiChatExchangeResponse` on the BE. */
export interface AiChatExchange {
  id: number;
  message: string;
  reply: string;
  /** UTC ISO timestamp. */
  createdAt: string;
  /** Empty for text-only exchanges; may be absent on a BE older than the image guide V2. */
  images?: AiChatImage[];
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

export interface SendAiChatInput {
  message: string;
  /** 1–5 files go to `/with-image`; none uses the plain text endpoint. */
  images?: readonly File[];
}
