"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ClipboardEvent } from "react";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Copy,
  History,
  MessageSquarePlus,
  Paperclip,
  SendHorizontal,
  Sparkles,
} from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { AppButton, ErrorState, LoadMoreButton, Page, toast } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { formatDisplayDateTime, parseApiTimestamp } from "@/shared/utils/date.utils";
import { useKeepBottomOnResize } from "../hooks/use-keep-bottom-on-resize";
import {
  aiChatKeys,
  aiChatQueries,
  prependSentExchange,
  toThread,
} from "../queries/ai-chat.queries";
import { useAiChatRunStore } from "../stores/useAiChatRunStore";
import { sendAiChat } from "../services/ai-chat.service";
import type { AiChatConversation, AiChatExchange, AiChatThreadProps } from "../types/ai-chat.type";
import {
  AI_CHAT_IMAGE_ACCEPT,
  AI_CHAT_IMAGE_MAX_COUNT,
  AI_CHAT_IMAGE_MAX_MB,
  pickAcceptedImages,
  pickPastedFiles,
} from "../utils/ai-chat-images.utils";
import { pickRecentConversationId } from "../utils/ai-chat-resume.utils";
import { withoutOpenUiBlocks } from "../utils/openui-blocks.utils";
import { AiAguiChatThread } from "../components/AiAguiChatThread";
import { AiChatImageStrip, AiChatLocalImage, AiChatStoredImage } from "../components/AiChatImages";
import { AiSavedReply, AiUserBubble } from "../components/AiChatPrimitives";
import { AiConversationSheet } from "../components/AiConversationSheet";
import { AiChatPageSkeleton, AiChatThreadSkeleton } from "../components/skeletons/AiChatSkeleton";

const MESSAGE_MAX_LENGTH = 8000;
/** Query param mang câu hỏi điền sẵn vào ô nhập (xem `buildAskAiHref`). */
const ASK_PARAM = "ask";
/** Load older exchanges once the user scrolls this close to the top of the thread. */
const LOAD_OLDER_THRESHOLD_PX = 80;

/** Statuses the BE returns when the AI service or an image fails; 400/401/403 are handled separately. */
const SEND_ERROR_KEY: Partial<
  Record<
    number,
    `errors.${"rateLimited" | "failed" | "unavailable" | "timeout" | "imageTooLarge" | "imageUnsupported" | "conversationNotFound"}`
  >
> = {
  404: "errors.conversationNotFound",
  413: "errors.imageTooLarge",
  415: "errors.imageUnsupported",
  429: "errors.rateLimited",
  502: "errors.failed",
  503: "errors.unavailable",
  504: "errors.timeout",
};

/** An image picked in the composer; `previewUrl` is a blob URL that must be revoked when dropped. */
interface Attachment {
  id: number;
  file: File;
  previewUrl: string;
}

/**
 * 5.2 Tương Tác AI — BOD Sales: the account's own conversations (`Ai.Chat`). Opens the one used last,
 * or the greeting screen when that one has been quiet for more than 30 minutes.
 * - Khi `NEXT_PUBLIC_AI_AGUI_ENABLED=true`: dùng CopilotKit (AG-UI + SSE + GenUI Frontend Tools).
 * - Mặc định (`false`): giữ luồng REST `/api/ai/chat` hoạt động ổn định trong lúc BE triển khai endpoint AG-UI.
 */
export const BodSalesAiView = () => {
  const userId = useAuthStore((s) => s.user?.id);
  if (!userId) {
    return <AiChatPageSkeleton />;
  }
  // Remount per account so the open conversation and its draft never leak across logins.
  return <AiConversationLoader key={userId} userId={userId} />;
};

const AiConversationLoader = ({ userId }: { userId: string }) => {
  const t = useTranslations("documents");
  const conversations = useInfiniteQuery(aiChatQueries.conversations(userId));

  if (conversations.data) {
    return (
      <AiConversationWorkspace userId={userId} latest={conversations.data.pages[0]?.items[0]} />
    );
  }
  if (conversations.isError) {
    return (
      <Page title={t("aiTitle")} titleIcon={Sparkles}>
        <ErrorState error={conversations.error} onRetry={() => void conversations.refetch()} />
      </Page>
    );
  }
  return <AiChatPageSkeleton />;
};

const AiConversationWorkspace = ({
  userId,
  latest,
}: {
  userId: string;
  latest?: AiChatConversation;
}) => {
  const t = useTranslations("documents");
  const tAi = useTranslations("documents.ai");
  const queryClient = useQueryClient();
  // Chỉ chọn cuộc lúc mở trang; danh sách tải lại sau đó không được tự đổi cuộc đang mở.
  // Rời trang khi AI đang trả lời thì mở lại đúng cuộc đó: BE chỉ đưa vào danh sách khi trả lời xong.
  // Không còn cuộc nào đủ mới thì vào cuộc mới với màn chào; cuộc cũ vẫn mở lại được từ danh sách.
  const [conversationId, setConversationId] = useState(() => {
    const { running } = useAiChatRunStore.getState();
    const recentId = pickRecentConversationId(
      [
        running?.userId === userId
          ? { id: running.conversationId, activeAt: running.seenAt }
          : undefined,
        latest && {
          id: latest.id,
          activeAt: parseApiTimestamp(latest.lastMessageAt).getTime(),
        },
      ],
      Date.now(),
    );
    return recentId ?? crypto.randomUUID();
  });
  const [busy, setBusy] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const Thread = ENV.AI_AGUI_ENABLED ? AiAguiChatThread : AiChatThread;

  // BE lưu cuộc trò chuyện khi có câu trả lời đầu tiên, nên cuộc mới chưa gửi gì không để lại dòng trống nào.
  const startNew = () => setConversationId(crypto.randomUUID());

  const openList = () => {
    void queryClient.invalidateQueries({ queryKey: aiChatKeys.conversations(userId) });
    setListOpen(true);
  };

  return (
    <Page
      title={t("aiTitle")}
      titleIcon={Sparkles}
      actions={
        <div data-actions-row className="flex gap-2">
          <AppButton
            type="button"
            variant="outline"
            className="max-sm:flex-1"
            leftIcon={<History className="size-4" />}
            onClick={openList}
          >
            {tAi("conversations.open")}
          </AppButton>
          <AppButton
            type="button"
            className="max-sm:flex-1"
            leftIcon={<MessageSquarePlus className="size-4" />}
            disabled={busy}
            title={busy ? tAi("conversations.busyHint") : undefined}
            onClick={startNew}
          >
            {tAi("conversations.new")}
          </AppButton>
        </div>
      }
    >
      <Thread
        key={conversationId}
        userId={userId}
        conversationId={conversationId}
        onBusyChange={setBusy}
      />
      <AiConversationSheet
        userId={userId}
        open={listOpen}
        onOpenChange={setListOpen}
        activeId={conversationId}
        busy={busy}
        onSelect={(id) => {
          setConversationId(id);
          setListOpen(false);
        }}
        onDeleted={(id) => {
          if (id === conversationId) startNew();
        }}
      />
    </Page>
  );
};

const AiChatThread = ({ userId, conversationId, onBusyChange }: AiChatThreadProps) => {
  const tAi = useTranslations("documents.ai");
  const queryClient = useQueryClient();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // `?ask=` điền sẵn câu hỏi từ thẻ tài liệu; chỉ điền vào ô nhập, người dùng tự bấm Gửi.
  const [input, setInput] = useState(() =>
    (searchParams.get(ASK_PARAM) ?? "").slice(0, MESSAGE_MAX_LENGTH),
  );
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  /** Images of the exchange being sent — kept apart so the bubble survives a failed send. */
  const [pendingAttachments, setPendingAttachments] = useState<Attachment[]>([]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  useKeepBottomOnResize(scrollRef);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  // Đã nhận câu hỏi thì bỏ `?ask=` khỏi URL để tải lại trang không điền lại câu cũ.
  useEffect(() => {
    if (!searchParams.has(ASK_PARAM)) return;
    inputRef.current?.focus();
    router.replace(pathname, { scroll: false });
  }, [pathname, router, searchParams]);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const nextAttachmentId = useRef(0);
  const attachmentsRef = useRef<Attachment[]>([]);
  useEffect(() => {
    attachmentsRef.current = attachments;
  }, [attachments]);
  // Leaving the page drops the draft images, so release their blob URLs.
  useEffect(
    () => () => {
      for (const item of attachmentsRef.current) URL.revokeObjectURL(item.previewUrl);
    },
    [],
  );
  /** Scroll height before an older page is prepended, to keep the reader on the same message. */
  const prependAnchorRef = useRef<number | null>(null);

  const historyQuery = aiChatQueries.history(userId, conversationId);
  const history = useInfiniteQuery(historyQuery);
  const thread = useMemo(() => toThread(history.data), [history.data]);
  const lastId = thread.at(-1)?.id;
  const pageCount = history.data?.pages.length ?? 0;

  const send = useMutation({ mutationFn: sendAiChat });

  useEffect(() => {
    onBusyChange(send.isPending);
    return () => onBusyChange(false);
  }, [send.isPending, onBusyChange]);

  // Older page prepended → keep the same message under the reader's eyes.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    const previousHeight = prependAnchorRef.current;
    if (!el || previousHeight === null) return;
    el.scrollTop += el.scrollHeight - previousHeight;
    prependAnchorRef.current = null;
  }, [pageCount]);

  // First load, a new exchange or the pending bubble → follow the bottom of the thread.
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && prependAnchorRef.current === null) el.scrollTop = el.scrollHeight;
  }, [lastId, pendingMessage]);

  const loadOlder = () => {
    if (!history.hasNextPage || history.isFetchingNextPage) return;
    prependAnchorRef.current = scrollRef.current?.scrollHeight ?? null;
    void history.fetchNextPage();
  };

  const addImages = (files: File[]) => {
    const { accepted, rejected } = pickAcceptedImages(attachments.length, files);
    if (accepted.length > 0) {
      setAttachments((current) => [
        ...current,
        ...accepted.map((file) => ({
          id: nextAttachmentId.current++,
          file,
          previewUrl: URL.createObjectURL(file),
        })),
      ]);
    }
    const namesOf = (reason: "type" | "empty" | "size") =>
      rejected
        .filter((item) => item.reason === reason)
        .map((item) => item.name)
        .join(", ");
    if (rejected.some((item) => item.reason === "type")) {
      toast.error(tAi("imageErrors.badType", { names: namesOf("type") }));
    }
    if (rejected.some((item) => item.reason === "empty")) {
      toast.error(tAi("imageErrors.empty", { names: namesOf("empty") }));
    }
    if (rejected.some((item) => item.reason === "size")) {
      toast.error(
        tAi("imageErrors.tooLarge", { names: namesOf("size"), max: AI_CHAT_IMAGE_MAX_MB }),
      );
    }
    if (rejected.some((item) => item.reason === "count")) {
      toast.error(tAi("imageErrors.tooMany", { max: AI_CHAT_IMAGE_MAX_COUNT }));
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLFormElement>) => {
    const files = pickPastedFiles(event.clipboardData);
    if (files.length === 0) return;
    event.preventDefault();
    addImages(files);
  };

  const removeImage = (id: number) => {
    const target = attachments.find((item) => item.id === id);
    if (target) URL.revokeObjectURL(target.previewUrl);
    setAttachments((current) => current.filter((item) => item.id !== id));
  };

  const handleSend = async () => {
    const message = input.trim();
    if (!message || send.isPending) return;

    const sentAttachments = attachments;
    setPendingMessage(message);
    setPendingAttachments(sentAttachments);
    setInput("");
    try {
      const res = await send.mutateAsync({
        conversationId,
        message,
        images: sentAttachments.map((item) => item.file),
      });
      if (res.result) {
        queryClient.setQueryData(historyQuery.queryKey, (old) =>
          prependSentExchange(old, res.data),
        );
        // History not loaded yet (error state): refetch instead of faking a first page.
        if (!history.data) void history.refetch();
        for (const item of sentAttachments) URL.revokeObjectURL(item.previewUrl);
        // An image pasted while this one was being sent belongs to the next question.
        setAttachments((current) => current.filter((item) => !sentAttachments.includes(item)));
        return;
      }
      // Keep the text so the user can resend themselves — an automatic retry could call the AI twice.
      setInput((current) => current || message);
      const errorKey = SEND_ERROR_KEY[res.statusCode];
      if (errorKey) toast.error(tAi(errorKey));
      // 401 goes through the session-expiry flow and 403 is already toasted by callApi.
      else if (res.statusCode !== 401 && res.statusCode !== 403)
        handleApiResponse(res, { showSuccess: false });
    } catch {
      setInput((current) => current || message);
      toast.error(tAi("errors.timeout"));
    } finally {
      setPendingMessage(null);
      setPendingAttachments([]);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const handleCopy = async (exchange: AiChatExchange) => {
    try {
      await navigator.clipboard.writeText(withoutOpenUiBlocks(exchange.reply));
      toast.success(tAi("copiedAnswer"));
    } catch {
      toast.error(tAi("copyFailed"));
    }
  };

  const renderThread = () => {
    if (history.isLoading) return <AiChatThreadSkeleton />;
    if (history.isError && thread.length === 0 && pendingMessage === null) {
      return <ErrorState error={history.error} onRetry={() => void history.refetch()} />;
    }
    if (thread.length === 0 && pendingMessage === null) {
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
      <div className="space-y-7">
        <LoadMoreButton
          hasMore={Boolean(history.hasNextPage)}
          isLoading={history.isFetchingNextPage}
          isError={history.isFetchNextPageError}
          onLoadMore={loadOlder}
        />

        {thread.map((exchange) => (
          <div key={exchange.id} className="space-y-4">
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
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-primary size-4" aria-hidden />
                  <span className="text-foreground text-sm font-bold">{tAi("assistantName")}</span>
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {formatDisplayDateTime(exchange.createdAt)}
                  </span>
                </div>
                {exchange.reply && (
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    leftIcon={<Copy className="size-3.5" />}
                    onClick={() => void handleCopy(exchange)}
                  >
                    {tAi("copy")}
                  </AppButton>
                )}
              </div>
              <AiSavedReply text={exchange.reply} />
            </div>
          </div>
        ))}

        {pendingMessage !== null && (
          <div className="space-y-4">
            <AiUserBubble text={pendingMessage}>
              {pendingAttachments.length > 0 && (
                <AiChatImageStrip>
                  {pendingAttachments.map((item) => (
                    <AiChatLocalImage key={item.id} src={item.previewUrl} name={item.file.name} />
                  ))}
                </AiChatImageStrip>
              )}
            </AiUserBubble>
            <div className="flex items-center gap-2.5 py-2 text-xs" role="status">
              <span className="bg-primary size-2 animate-pulse rounded-full" />
              <span className="text-muted-foreground">{tAi("thinking")}</span>
            </div>
          </div>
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
          {renderThread()}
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
                {attachments.map((item) => (
                  <AiChatLocalImage
                    key={item.id}
                    compact
                    src={item.previewUrl}
                    name={item.file.name}
                    onRemove={() => removeImage(item.id)}
                  />
                ))}
              </div>
            )}
            <div className="flex items-end gap-2">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                hidden
                accept={AI_CHAT_IMAGE_ACCEPT}
                onChange={(event) => {
                  addImages(Array.from(event.target.files ?? []));
                  // Same file picked twice in a row must still fire `change`.
                  event.target.value = "";
                }}
              />
              <AppButton
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={tAi("attachImage")}
                title={tAi("attachImage")}
                disabled={send.isPending || attachments.length >= AI_CHAT_IMAGE_MAX_COUNT}
                onClick={() => fileInputRef.current?.click()}
                leftIcon={<Paperclip className="size-4" />}
              />
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                maxLength={MESSAGE_MAX_LENGTH}
                aria-label={tAi("inputPlaceholder")}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    void handleSend();
                  }
                }}
                placeholder={tAi("inputPlaceholder")}
                // Grows with its text up to 4 lines (`max-h-23` = 4 × 20px + `py-1.5`), then scrolls inside.
                className="text-foreground placeholder:text-muted-foreground max-h-23 min-h-9 min-w-0 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none not-placeholder-shown:field-sizing-content placeholder-shown:truncate"
              />
              <AppButton
                type="submit"
                size="sm"
                disabled={!input.trim() || send.isPending}
                loading={send.isPending}
                leftIcon={<SendHorizontal className="size-4" />}
              >
                {tAi("send")}
              </AppButton>
            </div>
          </form>
          <p className="text-muted-foreground mt-1.5 flex justify-between gap-3 text-xs">
            <span>
              {attachments.length > 0
                ? tAi("imageHint", { max: AI_CHAT_IMAGE_MAX_COUNT, mb: AI_CHAT_IMAGE_MAX_MB })
                : tAi("composerHint")}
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
