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

/** One chat of the signed-in user. `AiChatConversationResponse` on the BE. */
export interface AiChatConversation {
  /** UUID made by the client when the chat starts; also the AG-UI `threadId`. */
  id: string;
  /** From the first question until renamed; empty when that question had no text. */
  title: string;
  createdAt: string;
  lastMessageAt: string;
}

/** `GET /api/ai/chat/conversations`: most recent first. */
export interface AiChatConversationPage {
  items: AiChatConversation[];
  hasNext: boolean;
}

/** Props shared by the AG-UI and the REST thread. */
export interface AiChatThreadProps {
  userId: string;
  /** Not saved yet when the user just started a new chat. */
  conversationId: string;
  /** `true` while a question is being answered; leaving the thread then would lose the reply. */
  onBusyChange: (busy: boolean) => void;
}

/** One piece of a saved reply, in the order it was shown: a text or a tool call — `AiChatStep` on the BE. */
export interface AiChatStep {
  text?: string | null;
  toolCallId?: string | null;
  toolName?: string | null;
  /** JSON text. */
  arguments?: string | null;
  /** JSON text; empty when the user never answered the card. */
  result?: string | null;
}

/** One saved question/answer pair — `AiChatExchangeResponse` on the BE. */
export interface AiChatExchange {
  id: number;
  message: string;
  /** Empty when the assistant answered with a card or form only. */
  reply: string;
  /** UTC ISO timestamp. */
  createdAt: string;
  /** Empty for text-only exchanges; may be absent on a BE older than the image guide V2. */
  images?: AiChatImage[];
  conversationId: string;
  /** Texts and cards of the reply; absent on exchanges saved before the BE kept them. */
  steps?: AiChatStep[] | null;
}

/** `GET /api/ai/chat/history` — `items` newest first; pass `nextBeforeId` as `beforeId` for older ones. */
export interface AiChatHistory {
  items: AiChatExchange[];
  hasNext: boolean;
  nextBeforeId: number | null;
}

export interface AiChatHistoryParams {
  conversationId: string;
  beforeId?: number;
  pageSize: number;
}

export interface SendAiChatInput {
  conversationId: string;
  message: string;
  /** 1–5 files go to `/with-image`; none uses the plain text endpoint. */
  images?: readonly File[];
}
