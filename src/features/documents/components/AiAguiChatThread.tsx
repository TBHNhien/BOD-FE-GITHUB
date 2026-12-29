"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent } from "react";
import {
  CopilotChatConfigurationProvider,
  CopilotKitProvider,
  UseAgentUpdate,
  useAgent,
  useAgentContext,
  useCopilotKit,
  useRenderToolCall,
  type InputContent,
  type Message,
  type ToolMessage,
} from "@copilotkit/react-core/v2";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Copy, Mic, MicOff, Paperclip, SendHorizontal, Sparkles, Square } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { AppButton, ErrorState, LoadMoreButton, toast } from "@/shared/components";
import {
  AI_ATTACHMENT_ID_IN_TEXT_RE,
  BOD_AI_AGENT_ID,
  withoutFileMarkers,
} from "@/shared/config/ai-agent";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { useKeepBottomOnResize } from "../hooks/use-keep-bottom-on-resize";
import { useSpeechDictation } from "../hooks/use-speech-dictation";
import { aiChatQueries, toThread } from "../queries/ai-chat.queries";
import { useAiChatRunStore } from "../stores/useAiChatRunStore";
import type { AiChatThreadProps } from "../types/ai-chat.type";
import { collectAiDocuments } from "../utils/ai-document-rows.utils";
import { toSavedReplyMessages } from "../utils/ai-saved-reply.utils";
import {
  AI_CHAT_FILE_ACCEPT,
  AI_CHAT_FILE_MAX_COUNT,
  AI_CHAT_FILE_MAX_MB,
  isAiChatImageFile,
  pickAcceptedFiles,
  pickPastedFiles,
  resolveAiChatFileMime,
  type AiChatFileRejection,
} from "../utils/ai-chat-images.utils";
import { withoutOpenUiBlocks } from "../utils/openui-blocks.utils";
import { normalizeSoftBreaks } from "../utils/soft-breaks.utils";
import {
  AiChatImageStrip,
  AiChatLocalFile,
  AiChatLocalImage,
  AiChatStoredImage,
} from "./AiChatImages";
import { AiActivityText } from "./AiActivityText";
import { AiReplyText, AiSavedReply, AiUserBubble } from "./AiChatPrimitives";
import { AiWorkLine, type AiWorkLineStep } from "./AiWorkLine";
import { AiChatSendContext } from "./ai-tools/ai-chat-send";
import { AiFrontendToolsRegistrar } from "./ai-tools/AiFrontendToolsRegistrar";
import { AiThreadDocumentsContext } from "./ai-tools/ai-thread-documents";
import { AI_BACKEND_TOOL_NAMES, AI_FRONTEND_TOOL_NAMES } from "./ai-tools/ai-tools.schema";
import { isInvalidGenUiCall } from "./genui/useGenUiTools";
import { AiChatThreadSkeleton } from "./skeletons/AiChatSkeleton";

const BACKEND_STATUS_TOOL_SET = new Set<string>(Object.values(AI_BACKEND_TOOL_NAMES));

const MESSAGE_MAX_LENGTH = 8000;
const ASK_PARAM = "ask";
const LOAD_OLDER_THRESHOLD_PX = 80;

/** `previewUrl` chỉ có với ảnh; tài liệu hiện dạng thẻ tên file. */
interface LocalAttachment {
  id: number;
  file: File;
  previewUrl: string | null;
}

/** Mã `RUN_ERROR.code` của BE → câu báo lỗi; mã lạ rơi về `errors.failed`. */
const RUN_ERROR_MESSAGE_KEYS = {
  RATE_LIMITED: "errors.rateLimited",
  GATEWAY_TIMEOUT: "errors.timeout",
  SERVICE_UNAVAILABLE: "errors.unavailable",
  CONVERSATION_NOT_FOUND: "errors.conversationNotFound",
} as const;

const runErrorMessageKey = (code: string | undefined) =>
  RUN_ERROR_MESSAGE_KEYS[code as keyof typeof RUN_ERROR_MESSAGE_KEYS] ?? "errors.failed";

const fileToBase64 = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("Failed to read file."));
        return;
      }
      const commaIndex = reader.result.indexOf(",");
      resolve(commaIndex >= 0 ? reader.result.slice(commaIndex + 1) : reader.result);
    };
    reader.onerror = () => reject(new Error("Failed to read file."));
    reader.readAsDataURL(file);
  });

const toContentPart = async (file: File): Promise<InputContent> => {
  const mimeType = resolveAiChatFileMime(file) ?? "application/octet-stream";
  const value = await fileToBase64(file);
  return isAiChatImageFile(file)
    ? { type: "image", source: { type: "data", value, mimeType } }
    : {
        type: "document",
        source: { type: "data", value, mimeType },
        metadata: { filename: file.name },
      };
};

const extractUserMessageParts = (
  message: Extract<Message, { role: "user" }>,
): { text: string; imageDataUrls: string[]; documentNames: string[] } => {
  if (typeof message.content === "string") {
    return { text: message.content, imageDataUrls: [], documentNames: [] };
  }
  const texts: string[] = [];
  const imageDataUrls: string[] = [];
  const documentNames: string[] = [];
  for (const part of message.content) {
    if (part.type === "document") {
      const meta: unknown = part.metadata;
      const name =
        typeof meta === "object" && meta !== null && "filename" in meta ? meta.filename : null;
      documentNames.push(typeof name === "string" ? name : "file");
    } else if (part.type === "text") {
      texts.push(part.text);
    } else if (part.type === "image") {
      if (part.source.type === "data") {
        const src = part.source.value.startsWith("data:")
          ? part.source.value
          : `data:${part.source.mimeType};base64,${part.source.value}`;
        imageDataUrls.push(src);
      } else if (part.source.type === "url") {
        imageDataUrls.push(part.source.value);
      }
    }
  }
  return { text: texts.join("\n"), imageDataUrls, documentNames };
};

const textContentsOf = (toolMessages: ReadonlyMap<string, ToolMessage> | undefined): string[] =>
  [...(toolMessages?.values() ?? [])].flatMap(({ content }) =>
    typeof content === "string" ? [content] : [],
  );

/** Tên trợ lý và nút sao chép: một dòng cho mỗi câu trả lời. */
const AiReplyHeader = ({ copyText, savedAt }: { copyText: string; savedAt?: string }) => {
  const tAi = useTranslations("documents.ai");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyText);
      toast.success(tAi("copiedAnswer"));
    } catch {
      toast.error(tAi("copyFailed"));
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="flex items-center gap-2">
        <Sparkles className="text-primary size-4" aria-hidden />
        <span className="text-foreground text-sm font-bold">{tAi("assistantName")}</span>
        {savedAt && (
          <span className="text-muted-foreground text-xs tabular-nums">
            {formatDisplayDateTime(savedAt)}
          </span>
        )}
      </div>
      {copyText && (
        <AppButton
          type="button"
          variant="outline"
          size="sm"
          leftIcon={<Copy className="size-3.5" />}
          onClick={() => void handleCopy()}
        >
          {tAi("copy")}
        </AppButton>
      )}
    </div>
  );
};

/** Một câu trả lời gồm nhiều bước. Tin đang chạy và tin đã lưu dùng chung, nên tải lại trang vẫn thấy như cũ. */
const AiReply = ({
  messages,
  toolMessages,
  cardFileIds,
  unansweredCardIds,
  savedAt,
  isRunning = false,
  isLatest = false,
}: {
  messages: readonly Message[];
  toolMessages: ReadonlyMap<string, ToolMessage>;
  cardFileIds: ReadonlySet<string>;
  /** Chỉ có với tin đã lưu. */
  unansweredCardIds?: ReadonlySet<string>;
  savedAt?: string;
  isRunning?: boolean;
  /** Câu trả lời cuối cùng: chỉ thẻ ở đây còn nhận lựa chọn của người dùng. */
  isLatest?: boolean;
}) => {
  const tAi = useTranslations("documents.ai");
  const renderToolCall = useRenderToolCall();

  const workSteps: AiWorkLineStep[] = [];
  const steps = messages.flatMap((step) => {
    if (step.role !== "assistant") return [];
    const content = withoutFileMarkers(step.content ?? "", cardFileIds);
    const cards: AiWorkLineStep[] = [];
    for (const toolCall of step.toolCalls ?? []) {
      const { id } = toolCall;
      const { name, arguments: args } = toolCall.function;
      const toolMessage = toolMessages.get(id);
      const isBackendStatus = BACKEND_STATUS_TOOL_SET.has(name);
      // Người dùng bấm Dừng: bước chưa có kết quả bị bỏ, không để quay mãi.
      if (isBackendStatus && !toolMessage && !isRunning) continue;
      const node = renderToolCall({ toolCall, toolMessage });
      if (node === null) continue;
      // Thẻ hỏng mà AI còn chờ trả lời thì vẫn để ngoài, nếu không người dùng không biết vì sao câu trả lời dừng.
      const isAnswered = Boolean(toolMessage) && !unansweredCardIds?.has(id);
      const isWorkStep = isBackendStatus || (isAnswered && isInvalidGenUiCall(name, args));
      (isWorkStep ? workSteps : cards).push({ id, node });
    }
    if (!content && cards.length === 0) return [];
    return [{ id: step.id, content, cards }];
  });
  if (steps.length === 0 && workSteps.length === 0 && !isRunning) return null;

  const replyText = steps
    .map((step) => withoutOpenUiBlocks(step.content))
    .filter(Boolean)
    .join("\n\n");

  return (
    <div className="space-y-3">
      <AiReplyHeader copyText={replyText} savedAt={savedAt} />
      <AiWorkLine
        isRunning={isRunning}
        activity={<AiActivityText messages={messages} toolMessages={toolMessages} />}
        steps={workSteps}
      />

      {steps.map((step) => (
        <div key={step.id} className="space-y-3">
          {step.content && (
            <div className="text-foreground text-sm leading-relaxed wrap-break-word whitespace-pre-wrap">
              <AiReplyText text={step.content} isRunning={isRunning} canAnswer={isLatest} />
            </div>
          )}

          {step.cards.length > 0 && (
            <div className="space-y-2">
              {step.cards.map((item) => (
                <div key={item.id}>
                  {item.node}
                  {unansweredCardIds?.has(item.id) && (
                    <p className="text-muted-foreground mt-1.5 text-xs">{tAi("unansweredCard")}</p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

/**
 * Phiên chat AG-UI + SSE + GenUI (CopilotKit v2) cho màn 5.2 Tương Tác AI.
 * Kết nối qua BFF `/api/ai/copilotkit` → BE `POST /api/ai/chat/stream`.
 * Được kích hoạt khi `NEXT_PUBLIC_AI_AGUI_ENABLED=true`. `threadId` là id cuộc trò chuyện: BE dùng nó để chọn đúng
 * luồng bên Diwus. Gắn `key` theo cuộc trò chuyện để không giữ lại tin nhắn của cuộc trước.
 */
export const AiAguiChatThread = (props: AiChatThreadProps) => {
  const threadId = props.conversationId;
  const localAgentId = `bod-sales-thread-${threadId}`;

  return (
    <CopilotKitProvider
      runtimeUrl={ApiRouters.AI_CHAT.COPILOTKIT}
      agentId={BOD_AI_AGENT_ID}
      credentials="include"
      enableInspector={false}
    >
      <CopilotChatConfigurationProvider agentId={localAgentId} threadId={threadId}>
        <AiFrontendToolsRegistrar />
        <AiAguiChatSurface {...props} localAgentId={localAgentId} />
      </CopilotChatConfigurationProvider>
    </CopilotKitProvider>
  );
};

const AiAguiChatSurface = ({
  userId,
  conversationId,
  onBusyChange,
  localAgentId,
}: AiChatThreadProps & { localAgentId: string }) => {
  const tAi = useTranslations("documents.ai");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const userRole = useAuthStore((s) => s.user?.roleName);

  // Rời trang khi AI đang trả lời: lượt đó vẫn chạy ở BFF, mở lại thì nối vào. Lịch sử chỉ tải sau khi biết lượt đó còn
  // chạy (chưa có trong lịch sử) hay đã xong (đã có), để không sót mà cũng không hiện hai lần.
  const [resuming, setResuming] = useState(
    () => useAiChatRunStore.getState().running?.conversationId === conversationId,
  );
  const history = useInfiniteQuery({
    ...aiChatQueries.history(userId, conversationId),
    enabled: !resuming,
  });
  const persistedThread = useMemo(() => toThread(history.data), [history.data]);
  const savedThread = useMemo(
    () =>
      persistedThread.map((exchange) => ({ exchange, savedReply: toSavedReplyMessages(exchange) })),
    [persistedThread],
  );
  const historyPageCount = history.data?.pages.length ?? 0;

  const { copilotkit } = useCopilotKit();
  const { agent, isReady } = useAgent({
    agentId: localAgentId,
    runtimeAgentId: BOD_AI_AGENT_ID,
    threadId: conversationId,
    updates: [UseAgentUpdate.OnMessagesChanged, UseAgentUpdate.OnRunStatusChanged],
  });

  // pnpm tách 2 bản peer `@ag-ui/client@1.0.5` theo zod@3 (@copilotkit/core) và zod@4 (@copilotkit/react-core).
  // Hai bản cùng runtime class nhưng TS phân biệt nominal private `_threadId`.
  type CoreRunAgent = Parameters<typeof copilotkit.runAgent>[0]["agent"];
  const coreAgent = agent as unknown as CoreRunAgent;

  // Cung cấp ngữ cảnh trang hiện tại cho BE (`input.Context` → chèn vào system prompt).
  useAgentContext({
    description: "Current BOD Dashboard route and signed-in user role",
    value: {
      route: pathname,
      role: userRole ?? "BOD User",
    },
  });

  const [input, setInput] = useState(() =>
    (searchParams.get(ASK_PARAM) ?? "").slice(0, MESSAGE_MAX_LENGTH),
  );
  const [attachments, setAttachments] = useState<LocalAttachment[]>([]);
  const [encodingImages, setEncodingImages] = useState(false);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  useKeepBottomOnResize(scrollRef);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nextAttachmentId = useRef(0);
  const prependAnchorRef = useRef<number | null>(null);
  const attachmentsRef = useRef<LocalAttachment[]>([]);

  useEffect(() => {
    attachmentsRef.current = attachments;
  }, [attachments]);

  useEffect(
    () => () => {
      for (const item of attachmentsRef.current) {
        if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
      }
    },
    [],
  );

  // BE phát RUN_ERROR kèm `code` (RATE_LIMITED, GATEWAY_TIMEOUT…) → báo đúng lỗi và trả lại câu hỏi vào ô nhập.
  // Lỗi mạng / HTTP trước khi stream bắt đầu chỉ tới `onRunFailed`: `copilotkit.runAgent` không ném ra ngoài.
  useEffect(() => {
    let errorShown = false;
    const returnQuestion = (
      messageKey: ReturnType<typeof runErrorMessageKey>,
      runMessages: readonly Message[],
    ) => {
      const question = runMessages.findLast((msg) => msg.role === "user");
      if (!question) return;
      // `id`: rời trang rồi quay lại thì cả lần mở trước cũng nhận lỗi này.
      toast.error(tAi(messageKey), undefined, `ai-run-error-${conversationId}`);
      setInput((current) => current || extractUserMessageParts(question).text);
    };
    const subscription = agent.subscribe({
      onRunInitialized: () => {
        errorShown = false;
      },
      onRunErrorEvent: ({ event, messages: runMessages }) => {
        errorShown = true;
        returnQuestion(runErrorMessageKey(event.code), runMessages);
      },
      onRunFailed: ({ messages: runMessages }) => {
        if (!errorShown) returnQuestion("errors.unavailable", runMessages);
      },
    });
    return () => subscription.unsubscribe();
  }, [agent, conversationId, tAi]);

  useEffect(() => {
    if (!resuming || !isReady) return;
    let active = true;
    const stopWaiting = () => {
      if (active) setResuming(false);
    };
    const subscription = agent.subscribe({ onRunStartedEvent: stopWaiting });
    void copilotkit.connectAgent({ agent: coreAgent }).finally(stopWaiting);
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [agent, copilotkit, coreAgent, isReady, resuming]);

  useEffect(() => {
    if (!searchParams.has(ASK_PARAM)) return;
    inputRef.current?.focus();
    router.replace(pathname, { scroll: false });
  }, [pathname, router, searchParams]);

  const messages = agent.messages;
  const isRunning = agent.isRunning;
  const isBusy = isRunning || encodingImages || resuming;

  useEffect(() => {
    const { markRunning, markDone } = useAiChatRunStore.getState();
    if (isRunning) markRunning(userId, conversationId);
    else if (!resuming) markDone(conversationId);
  }, [conversationId, isRunning, resuming, userId]);

  useEffect(() => {
    onBusyChange(isBusy);
    return () => onBusyChange(false);
  }, [isBusy, onBusyChange]);

  const locale = useLocale();
  const dictation = useSpeechDictation({
    lang: { vi: "vi-VN", en: "en-US", "zh-CN": "zh-CN" }[locale] ?? "vi-VN",
    onText: (text) =>
      setInput((current) => {
        const separator = current && !/\s$/.test(current) ? " " : "";
        return `${current}${separator}${text}`.slice(0, MESSAGE_MAX_LENGTH);
      }),
    onError: (error) => toast.error(tAi(`voiceErrors.${error}`)),
  });

  const toolMessagesByCallId = useMemo(() => {
    const map = new Map<string, ToolMessage>();
    for (const msg of messages) {
      if (msg.role === "tool") {
        map.set(msg.toolCallId, msg);
      }
    }
    return map;
  }, [messages]);

  const savedDocuments = useMemo(
    () =>
      collectAiDocuments(
        savedThread.flatMap(({ savedReply }) => textContentsOf(savedReply?.toolMessages)),
      ),
    [savedThread],
  );
  const threadDocuments = useMemo(
    () => collectAiDocuments(textContentsOf(toolMessagesByCallId), savedDocuments),
    [savedDocuments, toolMessagesByCallId],
  );

  const visibleMessages = useMemo(
    () => messages.filter((msg) => msg.role === "user" || msg.role === "assistant"),
    [messages],
  );

  // Mỗi bước (gọi công cụ, vẽ thẻ, viết chữ) là một tin nhắn riêng: gom lại để một câu trả lời chỉ có một tên trợ lý.
  const messageGroups = useMemo(() => {
    const groups: Message[][] = [];
    for (const msg of visibleMessages) {
      const current = groups.at(-1);
      if (msg.role === "assistant" && current?.[0].role === "assistant") current.push(msg);
      else groups.push([msg]);
    }
    return groups;
  }, [visibleMessages]);

  const cardFileIds = useMemo(
    () =>
      new Set(
        [...savedThread.flatMap(({ savedReply }) => savedReply?.messages ?? []), ...visibleMessages]
          .flatMap((msg) => (msg.role === "assistant" ? (msg.toolCalls ?? []) : []))
          .filter((call) => call.function.name === AI_FRONTEND_TOOL_NAMES.FILE_CARD)
          .flatMap((call) => call.function.arguments.match(AI_ATTACHMENT_ID_IN_TEXT_RE) ?? []),
      ),
    [savedThread, visibleMessages],
  );

  // Giữ vị trí đọc khi nạp thêm trang lịch sử cũ ở phía trên.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    const previousHeight = prependAnchorRef.current;
    if (!el || previousHeight === null) return;
    el.scrollTop += el.scrollHeight - previousHeight;
    prependAnchorRef.current = null;
  }, [historyPageCount]);

  const lastLiveMessage = visibleMessages.at(-1);
  const lastPersistedId = persistedThread.at(-1)?.id ?? 0;
  const scrollSignal = `${lastPersistedId}:${visibleMessages.length}:${lastLiveMessage?.id ?? ""}:${
    lastLiveMessage && "content" in lastLiveMessage && typeof lastLiveMessage.content === "string"
      ? lastLiveMessage.content.length
      : 0
  }:${isRunning}`;

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && prependAnchorRef.current === null) el.scrollTop = el.scrollHeight;
  }, [scrollSignal]);

  const loadOlder = () => {
    if (!history.hasNextPage || history.isFetchingNextPage) return;
    prependAnchorRef.current = scrollRef.current?.scrollHeight ?? null;
    void history.fetchNextPage();
  };

  const addFiles = (files: File[]) => {
    const { accepted, rejected } = pickAcceptedFiles(
      attachments.map((item) => item.file),
      files,
    );
    if (accepted.length > 0) {
      setAttachments((current) => [
        ...current,
        ...accepted.map((file) => ({
          id: nextAttachmentId.current++,
          file,
          previewUrl: isAiChatImageFile(file) ? URL.createObjectURL(file) : null,
        })),
      ]);
    }
    const namesOf = (reason: AiChatFileRejection) =>
      rejected
        .filter((item) => item.reason === reason)
        .map((item) => item.name)
        .join(", ");
    const limits = { max: AI_CHAT_FILE_MAX_COUNT, mb: AI_CHAT_FILE_MAX_MB };
    for (const reason of ["type", "empty", "size", "count", "total"] as const) {
      if (rejected.some((item) => item.reason === reason)) {
        toast.error(tAi(`fileErrors.${reason}`, { names: namesOf(reason), ...limits }));
      }
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLFormElement>) => {
    const files = pickPastedFiles(event.clipboardData);
    if (files.length === 0) return;
    event.preventDefault();
    addFiles(files);
  };

  const removeAttachment = (id: number) => {
    const target = attachments.find((item) => item.id === id);
    if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
    setAttachments((current) => current.filter((item) => item.id !== id));
  };

  const sendMessage = async (content: string | InputContent[]) => {
    agent.addMessage({ id: crypto.randomUUID(), role: "user", content });
    await copilotkit.runAgent({ agent: coreAgent });
  };

  const handleSend = async () => {
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    dictation.cancel();

    const sentAttachments = attachments;
    let content: string | InputContent[] = trimmed;

    if (sentAttachments.length > 0) {
      setEncodingImages(true);
      try {
        const parts = await Promise.all(sentAttachments.map((item) => toContentPart(item.file)));
        content = [{ type: "text", text: trimmed }, ...parts];
      } catch {
        toast.error(tAi("errors.fileUnreadable"));
        return;
      } finally {
        setEncodingImages(false);
      }
    }

    setInput("");
    for (const item of sentAttachments) {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    }
    // Ảnh dán trong lúc đang mã hoá thuộc câu hỏi sau.
    setAttachments((current) => current.filter((item) => !sentAttachments.includes(item)));

    await sendMessage(content);
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const sendFromCard = (text: string) => {
    const trimmed = text.trim().slice(0, MESSAGE_MAX_LENGTH);
    if (trimmed && !isBusy) void sendMessage(trimmed);
  };

  const handleStop = () => {
    if (!isRunning) return;
    copilotkit.stopAgent({ agent: coreAgent });
  };

  const renderBody = () => {
    if ((resuming || history.isLoading) && visibleMessages.length === 0) {
      return <AiChatThreadSkeleton />;
    }
    if (history.isError && persistedThread.length === 0 && visibleMessages.length === 0) {
      return <ErrorState error={history.error} onRetry={() => void history.refetch()} />;
    }
    if (persistedThread.length === 0 && visibleMessages.length === 0 && !isRunning) {
      return (
        <div className="mx-auto flex h-full max-w-md flex-col items-center justify-center gap-3 py-6 text-center">
          <Sparkles className="text-primary size-8" aria-hidden />
          <h2 className="text-foreground text-2xl font-bold tracking-tight">
            {tAi("welcomeTitle")}
          </h2>
          <p className="text-muted-foreground text-sm">{tAi("welcomeShort")}</p>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        <LoadMoreButton
          hasMore={Boolean(history.hasNextPage)}
          isLoading={history.isFetchingNextPage}
          isError={history.isFetchNextPageError}
          onLoadMore={loadOlder}
        />

        {savedThread.map(({ exchange, savedReply }, index) => (
          <div key={`history-${exchange.id}`} className="space-y-4">
            <AiUserBubble text={exchange.message}>
              {exchange.images && exchange.images.length > 0 && (
                <AiChatImageStrip>
                  {[...exchange.images]
                    .sort((a, b) => a.sortOrder - b.sortOrder)
                    .map((image, index) => (
                      <AiChatStoredImage key={image.id} image={image} index={index} />
                    ))}
                </AiChatImageStrip>
              )}
            </AiUserBubble>
            {savedReply ? (
              <AiReply
                {...savedReply}
                cardFileIds={cardFileIds}
                savedAt={exchange.createdAt}
                isLatest={messageGroups.length === 0 && index === savedThread.length - 1}
              />
            ) : (
              <div className="space-y-3">
                <AiReplyHeader
                  copyText={withoutOpenUiBlocks(exchange.reply)}
                  savedAt={exchange.createdAt}
                />
                <AiSavedReply text={exchange.reply} />
              </div>
            )}
          </div>
        ))}

        {messageGroups.map((group, index) => {
          const [msg] = group;
          if (msg.role === "user") {
            const { text, imageDataUrls, documentNames } = extractUserMessageParts(msg);
            if (!text && imageDataUrls.length === 0 && documentNames.length === 0) return null;
            return (
              <AiUserBubble key={msg.id} text={text}>
                {documentNames.length > 0 && (
                  <AiChatImageStrip>
                    {documentNames.map((name, index) => (
                      <AiChatLocalFile key={`${msg.id}-doc-${index}`} name={name} />
                    ))}
                  </AiChatImageStrip>
                )}
                {imageDataUrls.length > 0 && (
                  <AiChatImageStrip>
                    {imageDataUrls.map((src, index) => (
                      <AiChatLocalImage
                        key={`${msg.id}-img-${index}`}
                        src={src}
                        name={tAi("imageAlt", { index: index + 1 })}
                      />
                    ))}
                  </AiChatImageStrip>
                )}
              </AiUserBubble>
            );
          }

          return (
            <AiReply
              key={msg.id}
              messages={group}
              toolMessages={toolMessagesByCallId}
              cardFileIds={cardFileIds}
              isRunning={isRunning && index === messageGroups.length - 1}
              isLatest={index === messageGroups.length - 1}
            />
          );
        })}

        {isRunning && messageGroups.at(-1)?.[0].role !== "assistant" && (
          <AiReply
            messages={[]}
            toolMessages={toolMessagesByCallId}
            cardFileIds={cardFileIds}
            isRunning
          />
        )}
      </div>
    );
  };

  return (
    <>
      <div className="border-border bg-card flex h-[calc(100dvh-12.25rem)] min-h-[28rem] flex-col overflow-hidden rounded-3xl border shadow-xs sm:h-[calc(100dvh-13.25rem)] lg:h-[calc(100dvh-10.75rem)]">
        <div
          ref={scrollRef}
          onScroll={(event) => {
            if (event.currentTarget.scrollTop < LOAD_OLDER_THRESHOLD_PX) loadOlder();
          }}
          data-diagram-bounds
          // `relative`: ô ẩn của Select/Switch trong thẻ form là `absolute`; thiếu nó thì chúng thoát khung cuộn, kéo dài cả trang.
          className="relative flex-1 overflow-y-auto px-4 py-6 sm:px-8"
        >
          <AiThreadDocumentsContext.Provider value={threadDocuments}>
            <AiChatSendContext.Provider value={{ send: sendFromCard, disabled: isBusy }}>
              {renderBody()}
            </AiChatSendContext.Provider>
          </AiThreadDocumentsContext.Provider>
        </div>

        <div className="border-border bg-card/90 border-t px-4 py-3.5 sm:px-8">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleSend();
            }}
            onPaste={handlePaste}
            className="border-border bg-background focus-within:border-primary focus-within:ring-primary/15 rounded-2xl border px-3 py-2 shadow-2xs transition-all focus-within:ring-2"
          >
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1 pb-2.5">
                {attachments.map((item) =>
                  item.previewUrl ? (
                    <AiChatLocalImage
                      key={item.id}
                      compact
                      src={item.previewUrl}
                      name={item.file.name}
                      onRemove={() => removeAttachment(item.id)}
                    />
                  ) : (
                    <AiChatLocalFile
                      key={item.id}
                      name={item.file.name}
                      onRemove={() => removeAttachment(item.id)}
                    />
                  ),
                )}
              </div>
            )}
            <div className="flex items-end gap-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                hidden
                accept={AI_CHAT_FILE_ACCEPT}
                onChange={(event) => {
                  addFiles(Array.from(event.target.files ?? []));
                  event.target.value = "";
                }}
              />
              <AppButton
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={tAi("attachFile")}
                title={tAi("attachFile")}
                disabled={isBusy || attachments.length >= AI_CHAT_FILE_MAX_COUNT}
                onClick={() => fileInputRef.current?.click()}
                leftIcon={<Paperclip className="size-4" />}
              />
              {dictation.supported && (
                <AppButton
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  aria-label={dictation.listening ? tAi("voiceStop") : tAi("voiceStart")}
                  aria-pressed={dictation.listening}
                  title={dictation.listening ? tAi("voiceStop") : tAi("voiceStart")}
                  onClick={dictation.toggle}
                  leftIcon={
                    dictation.listening ? (
                      <MicOff className="text-destructive size-4" />
                    ) : (
                      <Mic className="size-4" />
                    )
                  }
                />
              )}
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MESSAGE_MAX_LENGTH}
                aria-label={tAi("inputPlaceholder")}
                onChange={(e) => setInput(normalizeSoftBreaks(e.target.value))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder={tAi("inputPlaceholder")}
                // Cao theo nội dung tới 4 dòng (`max-h-23` = 4 × 20px + `py-1.5`), dài hơn thì cuộn trong ô.
                className="text-foreground placeholder:text-muted-foreground max-h-23 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none not-placeholder-shown:field-sizing-content placeholder-shown:truncate"
              />
              {isRunning ? (
                <AppButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleStop}
                  leftIcon={<Square className="size-3.5 fill-current" />}
                >
                  {tAi("stop")}
                </AppButton>
              ) : (
                <AppButton
                  type="submit"
                  size="sm"
                  disabled={!input.trim() || isBusy}
                  loading={encodingImages}
                  leftIcon={<SendHorizontal className="size-4" />}
                >
                  {tAi("send")}
                </AppButton>
              )}
            </div>
          </form>
          <p className="text-muted-foreground mt-1.5 flex justify-between gap-3 text-xs">
            <span aria-live="polite">
              {dictation.listening && tAi("voiceListening")}
              {!dictation.listening &&
                (attachments.length > 0
                  ? tAi("fileHint", { max: AI_CHAT_FILE_MAX_COUNT, mb: AI_CHAT_FILE_MAX_MB })
                  : tAi("composerHint"))}
            </span>
            <span className="tabular-nums">
              {input.length}/{MESSAGE_MAX_LENGTH}
            </span>
          </p>
        </div>
      </div>
    </>
  );
};
