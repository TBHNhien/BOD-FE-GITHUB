"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Copy, SendHorizontal, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import {
  AppButton,
  ErrorState,
  LoadMoreButton,
  Page,
  PageLoading,
  toast,
} from "@/shared/components";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { aiChatQueries, prependSentExchange, toThread } from "../queries/ai-chat.queries";
import { sendAiChat } from "../services/ai-chat.service";
import type { AiChatExchange } from "../types/ai-chat.type";

const MESSAGE_MAX_LENGTH = 8000;
/** Load older exchanges once the user scrolls this close to the top of the thread. */
const LOAD_OLDER_THRESHOLD_PX = 80;

/** Statuses the BE returns when the AI service fails; 400/401/403 are handled separately. */
const SEND_ERROR_KEY: Partial<
  Record<number, `errors.${"rateLimited" | "failed" | "unavailable" | "timeout"}`>
> = {
  429: "errors.rateLimited",
  502: "errors.failed",
  503: "errors.unavailable",
  504: "errors.timeout",
};

/** Renders `**bold**` from the reply; everything else stays plain text (React escapes it). */
const InlineBold = ({ text }: { text: string }) => (
  <>
    {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <strong key={i} className="text-foreground font-semibold">
          {part.slice(2, -2)}
        </strong>
      ) : (
        <span key={i}>{part}</span>
      ),
    )}
  </>
);

/**
 * 5.2 Tương Tác AI — BOD Sales: one chat thread per account (`Ai.Chat`).
 * History loads newest page first and older pages on scroll up; a sent exchange is appended at the bottom.
 */
export const BodSalesAiView = () => {
  const userId = useAuthStore((s) => s.user?.id);
  if (!userId) return <PageLoading variant="cards" withHeader />;
  // Remount per account so the draft, pending message and scroll state never leak across logins.
  return <AiChatThread key={userId} userId={userId} />;
};

const AiChatThread = ({ userId }: { userId: string }) => {
  const t = useTranslations("documents");
  const tAi = useTranslations("documents.ai");
  const queryClient = useQueryClient();

  const [input, setInput] = useState("");
  const [pendingMessage, setPendingMessage] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  /** Scroll height before an older page is prepended, to keep the reader on the same message. */
  const prependAnchorRef = useRef<number | null>(null);

  const historyQuery = aiChatQueries.history(userId);
  const history = useInfiniteQuery(historyQuery);
  const thread = useMemo(() => toThread(history.data), [history.data]);
  const lastId = thread.at(-1)?.id;
  const pageCount = history.data?.pages.length ?? 0;

  const send = useMutation({ mutationFn: sendAiChat });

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

  const handleSend = async () => {
    const message = input.trim();
    if (!message || send.isPending) return;

    setPendingMessage(message);
    setInput("");
    try {
      const res = await send.mutateAsync(message);
      if (res.result) {
        queryClient.setQueryData(historyQuery.queryKey, (old) =>
          prependSentExchange(old, res.data),
        );
        // History not loaded yet (error state): refetch instead of faking a first page.
        if (!history.data) void history.refetch();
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
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  };

  const handleCopy = async (exchange: AiChatExchange) => {
    try {
      await navigator.clipboard.writeText(exchange.reply);
      toast.success(tAi("copiedAnswer"));
    } catch {
      toast.error(tAi("copyFailed"));
    }
  };

  const renderThread = () => {
    if (history.isLoading) return <PageLoading variant="cards" />;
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
      <div className="mx-auto max-w-3xl space-y-7">
        <LoadMoreButton
          hasMore={Boolean(history.hasNextPage)}
          isLoading={history.isFetchingNextPage}
          isError={history.isFetchNextPageError}
          onLoadMore={loadOlder}
        />

        {thread.map((exchange) => (
          <div key={exchange.id} className="space-y-4">
            <UserBubble text={exchange.message} />
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="text-primary size-4" aria-hidden />
                  <span className="text-foreground text-sm font-bold">{tAi("assistantName")}</span>
                  <span className="text-muted-foreground text-xs tabular-nums">
                    {formatDisplayDateTime(exchange.createdAt)}
                  </span>
                </div>
                <AppButton
                  type="button"
                  variant="outline"
                  size="sm"
                  leftIcon={<Copy className="size-3.5" />}
                  onClick={() => void handleCopy(exchange)}
                >
                  {tAi("copy")}
                </AppButton>
              </div>
              <p className="text-foreground text-sm leading-relaxed wrap-break-word whitespace-pre-wrap">
                <InlineBold text={exchange.reply} />
              </p>
            </div>
          </div>
        ))}

        {pendingMessage !== null && (
          <div className="space-y-4">
            <UserBubble text={pendingMessage} />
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
    <Page title={t("aiTitle")} titleIcon={Sparkles}>
      <div className="border-border bg-card flex h-[calc(100dvh-14.5rem)] min-h-[28rem] flex-col overflow-hidden rounded-3xl border shadow-xs">
        <div
          ref={scrollRef}
          onScroll={(event) => {
            if (event.currentTarget.scrollTop < LOAD_OLDER_THRESHOLD_PX) loadOlder();
          }}
          className="flex-1 overflow-y-auto px-4 py-6 sm:px-8"
        >
          {renderThread()}
        </div>

        <div className="border-border bg-card/90 border-t px-4 py-3.5 sm:px-8">
          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleSend();
            }}
            className="border-border bg-background focus-within:border-primary focus-within:ring-primary/15 mx-auto flex max-w-3xl items-end gap-2 rounded-2xl border px-3 py-2 shadow-2xs transition-all focus-within:ring-2"
          >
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
              className="text-foreground placeholder:text-muted-foreground max-h-32 min-h-9 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none"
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
          </form>
          <p className="text-muted-foreground mx-auto mt-1.5 flex max-w-3xl justify-between gap-3 text-xs">
            <span>{tAi("composerHint")}</span>
            <span className="tabular-nums">
              {input.length}/{MESSAGE_MAX_LENGTH}
            </span>
          </p>
        </div>
      </div>
    </Page>
  );
};

const UserBubble = ({ text }: { text: string }) => (
  <div className="flex justify-end">
    <div className="bg-primary text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm leading-relaxed wrap-break-word whitespace-pre-wrap shadow-2xs">
      {text}
    </div>
  </div>
);
