"use client";

import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Calculator,
  CheckCircle2,
  Copy,
  FileText,
  FolderKanban,
  Info,
  Mail,
  MessageSquare,
  Plus,
  SendHorizontal,
  Sparkles,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, AppTooltip, Page, StatusBadge, toast } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { SourceDocumentCard } from "../components/SourceDocumentCard";
import { SourceDocumentSheet } from "../components/SourceDocumentSheet";
import {
  generateMockBodSalesReply,
  INITIAL_CONVERSATIONS,
  STARTER_PROMPTS,
} from "../data/bod-sales-ai.mock";
import type {
  BodSalesAiScope,
  BodSalesChatMessage,
  BodSalesConversation,
  BodSalesQuickStat,
  BodSalesSourceDoc,
} from "../types/bod-sales-ai.type";

const SCOPES: readonly BodSalesAiScope[] = ["ALL", "PROJECT", "SAAS", "QUOTATION", "CASE_STUDY"];

const STAT_TONE: Record<NonNullable<BodSalesQuickStat["tone"]>, string> = {
  primary: "border-primary/20 bg-brand-soft/50 text-primary",
  info: "border-chart-4/25 bg-chart-4/10 text-chart-4",
  warning: "border-warning/30 bg-warning-soft/50 text-warning",
};

const STARTER_ACCENT = {
  emerald: { bg: "bg-primary/10 text-primary", icon: FolderKanban },
  blue: { bg: "bg-chart-4/12 text-chart-4", icon: Calculator },
  coral: { bg: "bg-brand/12 text-brand", icon: Building2 },
  amber: { bg: "bg-warning/15 text-warning", icon: Mail },
} as const;

const InlineBold = ({ text }: { text: string }) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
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
};

/**
 * 5.2 Tương Tác AI — BOD Sales (Mock nghiệp vụ trực quan):
 * - Thiết kế thoáng 2 vùng: thanh lịch sử gọn bên trái + không gian trò chuyện rộng ở giữa
 * - Câu trả lời AI ưu tiên trực quan: dải số liệu nhanh + lưới thẻ tệp đính kèm có icon màu + 2–3 ý chốt ngắn.
 */
export const BodSalesAiView = () => {
  const t = useTranslations("documents");
  const tAi = useTranslations("documents.ai");

  const [conversations, setConversations] = useState<BodSalesConversation[]>(() =>
    INITIAL_CONVERSATIONS.map((c) => ({ ...c, messages: [...c.messages] })),
  );
  const [activeId, setActiveId] = useState<string>(INITIAL_CONVERSATIONS[0].id);
  const [scope, setScope] = useState<BodSalesAiScope>("ALL");
  const [input, setInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const [previewDoc, setPreviewDoc] = useState<BodSalesSourceDoc | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const idSeqRef = useRef(1);

  const activeConv = conversations.find((c) => c.id === activeId) ?? conversations[0];

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const scrollToBottom = () => {
    requestAnimationFrame(() => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    });
  };

  const handleCreateNewThread = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsThinking(false);
    idSeqRef.current += 1;
    const id = `conv-new-${idSeqRef.current}`;
    const newThread: BodSalesConversation = {
      id,
      title: tAi("newThreadTitle"),
      tag: tAi("newThreadTag"),
      updatedLabel: tAi("justNow"),
      scope: "ALL",
      messages: [],
    };
    setConversations((prev) => [newThread, ...prev]);
    setActiveId(id);
    setScope("ALL");
    setInput("");
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const handleSend = (overridePrompt?: string, overrideScope?: BodSalesAiScope) => {
    const text = (overridePrompt ?? input).trim();
    if (!text || isThinking || !activeConv) return;

    const targetScope = overrideScope ?? scope;
    const now = new Date();
    const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    idSeqRef.current += 1;
    const userMsg: BodSalesChatMessage = {
      id: `msg-user-${idSeqRef.current}`,
      role: "user",
      createdAt: time,
      content: text,
      scopeUsed: targetScope,
    };

    const targetConvId = activeConv.id;
    const isFirstMessage = activeConv.messages.length === 0;
    const shortenedTitle = text.length > 42 ? `${text.slice(0, 42).trim()}…` : text;

    setConversations((prev) =>
      prev.map((conv) =>
        conv.id === targetConvId
          ? {
              ...conv,
              title: isFirstMessage ? shortenedTitle : conv.title,
              tag: isFirstMessage ? tAi(`scopes.${targetScope}`) : conv.tag,
              updatedLabel: tAi("justNow"),
              scope: targetScope,
              messages: [...conv.messages, userMsg],
            }
          : conv,
      ),
    );
    setInput("");
    setScope(targetScope);
    setIsThinking(true);
    scrollToBottom();

    idSeqRef.current += 1;
    const replyId = `msg-ai-${idSeqRef.current}`;
    timerRef.current = setTimeout(() => {
      const reply = generateMockBodSalesReply(text, targetScope, replyId);
      setConversations((prev) =>
        prev.map((conv) =>
          conv.id === targetConvId
            ? { ...conv, updatedLabel: tAi("justNow"), messages: [...conv.messages, reply] }
            : conv,
        ),
      );
      setIsThinking(false);
      scrollToBottom();
    }, 650);
  };

  const handleCopyMessage = async (msg: BodSalesChatMessage) => {
    const lines = [
      msg.content.replaceAll("**", ""),
      ...(msg.quickStats ?? []).map((s) => `${s.label}: ${s.value}`),
      ...(msg.keyPoints ?? []).map((k) => `- ${k.replaceAll("**", "")}`),
    ];
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      toast.success(tAi("copiedAnswer"));
    } catch {
      toast.error(tAi("copyFailed"));
    }
  };

  const handleAskAboutDoc = (doc: BodSalesSourceDoc) => {
    setInput(tAi("askAboutTemplate", { title: doc.title, code: doc.code }));
    requestAnimationFrame(() => inputRef.current?.focus());
  };

  const isBlankChat = !activeConv || activeConv.messages.length === 0;

  return (
    <Page
      title={t("aiTitle")}
      subtitle={t("aiSubtitle")}
      titleIcon={Sparkles}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge tone="warning" dot>
            {tAi("mockBadge")}
          </StatusBadge>
          <AppButton
            type="button"
            leftIcon={<Plus className="size-4" />}
            onClick={handleCreateNewThread}
          >
            {tAi("newChat")}
          </AppButton>
        </div>
      }
    >
      {/* Chuyển nhanh hội thoại trên mobile / tablet */}
      <div className="mb-3 flex items-center gap-2 overflow-x-auto pb-1 lg:hidden">
        {conversations.map((conv) => {
          const isCurrent = conv.id === activeConv?.id;
          return (
            <button
              key={conv.id}
              type="button"
              onClick={() => {
                setActiveId(conv.id);
                setScope(conv.scope);
              }}
              className={cn(
                "shrink-0 cursor-pointer rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                isCurrent
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:bg-muted/60",
              )}
            >
              {conv.title}
            </button>
          );
        })}
      </div>

      <div
        data-mock
        className="border-border bg-card grid min-h-[calc(100dvh-14.5rem)] grid-cols-1 overflow-hidden rounded-3xl border shadow-xs lg:grid-cols-[15.5rem_minmax(0,1fr)]"
      >
        {/* Thanh lịch sử gọn bên trái */}
        <aside className="border-border bg-muted/20 hidden flex-col border-r p-3 lg:flex">
          <p className="text-muted-foreground mb-2.5 px-2.5 text-xs font-semibold">
            {tAi("historyTitle")}
          </p>
          <ul className="space-y-1">
            {conversations.map((conv) => {
              const isCurrent = conv.id === activeConv?.id;
              return (
                <li key={conv.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveId(conv.id);
                      setScope(conv.scope);
                    }}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors",
                      isCurrent
                        ? "bg-card text-foreground ring-border shadow-2xs ring-1"
                        : "text-muted-foreground hover:bg-card/60 hover:text-foreground",
                    )}
                  >
                    <MessageSquare
                      className={cn(
                        "mt-0.5 size-4 shrink-0",
                        isCurrent ? "text-primary" : "text-muted-foreground/60",
                      )}
                      aria-hidden
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold">{conv.title}</p>
                      <p className="text-muted-foreground mt-0.5 text-[11px]">
                        {conv.tag} · {conv.updatedLabel}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Không gian tương tác chính rộng rãi */}
        <section className="flex min-h-[34rem] flex-col">
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
            {isBlankChat ? (
              <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center gap-7 py-6 text-center">
                <div className="flex flex-col items-center gap-3">
                  <span className="bg-brand-soft text-primary flex size-14 items-center justify-center rounded-2xl shadow-2xs">
                    <Sparkles className="size-7" aria-hidden />
                  </span>
                  <h2 className="text-foreground text-2xl font-bold tracking-tight">
                    {tAi("welcomeTitle")}
                  </h2>
                  <p className="text-muted-foreground max-w-md text-sm">{tAi("welcomeShort")}</p>
                </div>

                <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
                  {STARTER_PROMPTS.map((starter) => {
                    const accent = STARTER_ACCENT[starter.accent];
                    const Icon = accent.icon;
                    return (
                      <button
                        key={starter.id}
                        type="button"
                        onClick={() => handleSend(starter.prompt, starter.scope)}
                        className="group border-border bg-background/60 hover:border-primary/45 hover:bg-card flex cursor-pointer items-center gap-3.5 rounded-2xl border p-4 text-left transition-all hover:shadow-xs"
                      >
                        <span
                          className={cn(
                            "flex size-10 shrink-0 items-center justify-center rounded-xl",
                            accent.bg,
                          )}
                        >
                          <Icon className="size-5" aria-hidden />
                        </span>
                        <div className="min-w-0">
                          <p className="text-foreground group-hover:text-primary text-sm font-semibold transition-colors">
                            {starter.title}
                          </p>
                          <p className="text-muted-foreground mt-0.5 truncate text-xs">
                            {starter.subtitle}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="mx-auto max-w-3xl space-y-7">
                {activeConv.messages.map((msg) =>
                  msg.role === "user" ? (
                    <div key={msg.id} className="flex justify-end">
                      <div className="bg-primary text-primary-foreground max-w-[80%] rounded-2xl rounded-br-sm px-4 py-2.5 text-sm leading-relaxed shadow-2xs">
                        {msg.content}
                      </div>
                    </div>
                  ) : (
                    <div key={msg.id} className="space-y-4">
                      {/* Dòng tiêu đề AI ngắn gọn */}
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="bg-brand-soft text-primary flex size-7 items-center justify-center rounded-xl">
                            <Sparkles className="size-4" aria-hidden />
                          </span>
                          <span className="text-foreground text-sm font-bold">
                            {tAi("assistantName")}
                          </span>
                          <span className="text-muted-foreground text-xs tabular-nums">
                            {msg.createdAt}
                          </span>
                          {msg.scopeUsed && msg.scopeUsed !== "ALL" && (
                            <span className="bg-muted text-muted-foreground rounded-full px-2 py-0.5 text-[11px] font-medium">
                              {tAi(`scopes.${msg.scopeUsed}`)}
                            </span>
                          )}
                        </div>
                        <AppButton
                          type="button"
                          variant="ghost"
                          size="sm"
                          leftIcon={<Copy className="size-3.5" />}
                          onClick={() => void handleCopyMessage(msg)}
                        >
                          {tAi("copy")}
                        </AppButton>
                      </div>

                      {/* 1. Câu tóm tắt ngắn */}
                      <p className="text-foreground text-sm leading-relaxed">
                        <InlineBold text={msg.content} />
                      </p>

                      {/* 2. Dải chỉ số nhanh (lướt 1 giây nắm ngay giá / quy mô / thời gian) */}
                      {Boolean(msg.quickStats?.length) && (
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                          {msg.quickStats!.map((stat) => (
                            <div
                              key={stat.label}
                              className={cn(
                                "rounded-2xl border px-3.5 py-2.5",
                                STAT_TONE[stat.tone ?? "primary"],
                              )}
                            >
                              <p className="text-muted-foreground text-[11px] font-medium">
                                {stat.label}
                              </p>
                              <p className="mt-0.5 text-sm font-bold tabular-nums">{stat.value}</p>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* 3. Lưới thẻ tài liệu trực quan ngay trong câu trả lời */}
                      {Boolean(msg.sources?.length) && (
                        <div className="space-y-2">
                          <p className="text-muted-foreground inline-flex items-center gap-1.5 text-xs font-semibold">
                            <FileText className="text-primary size-3.5" aria-hidden />
                            {tAi("sourcesTitle")} ({msg.sources!.length})
                          </p>
                          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                            {msg.sources!.map((doc) => (
                              <SourceDocumentCard
                                key={doc.id}
                                doc={doc}
                                onPreview={(item) => setPreviewDoc(item)}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 4. Gạch đầu dòng chốt ý ngắn gọn */}
                      {Boolean(msg.keyPoints?.length) && (
                        <ul className="bg-muted/30 space-y-2 rounded-2xl px-4 py-3">
                          {msg.keyPoints!.map((point) => (
                            <li
                              key={point}
                              className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed"
                            >
                              <CheckCircle2
                                className="text-primary mt-0.5 size-4 shrink-0"
                                aria-hidden
                              />
                              <span>
                                <InlineBold text={point} />
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* 5. Gợi ý hỏi tiếp */}
                      {Boolean(msg.followUps?.length) && (
                        <div className="flex flex-wrap gap-2 pt-1">
                          {msg.followUps!.map((suggestion) => (
                            <button
                              key={suggestion}
                              type="button"
                              disabled={isThinking}
                              onClick={() => handleSend(suggestion)}
                              className="border-border bg-background text-foreground hover:border-primary/50 hover:bg-brand-soft/40 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors disabled:opacity-50"
                            >
                              {suggestion}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ),
                )}

                {isThinking && (
                  <div className="flex items-center gap-2.5 py-2 text-xs">
                    <span className="bg-primary size-2 animate-pulse rounded-full" />
                    <span className="text-muted-foreground">{tAi("thinking")}</span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Khung nhập câu hỏi gọn gàng */}
          <div className="border-border bg-card/90 border-t px-4 py-3.5 sm:px-8">
            <div className="mx-auto max-w-3xl space-y-2">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
                {SCOPES.map((item) => {
                  const active = scope === item;
                  return (
                    <AppTooltip key={item} content={tAi(`scopeTooltips.${item}`)} side="top">
                      <button
                        type="button"
                        onClick={() => setScope(item)}
                        className={cn(
                          "shrink-0 cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors",
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted/60 text-muted-foreground hover:text-foreground",
                        )}
                      >
                        {tAi(`scopes.${item}`)}
                      </button>
                    </AppTooltip>
                  );
                })}
                <AppTooltip content={tAi("scopeBarTooltip")} side="top" align="end">
                  <button
                    type="button"
                    aria-label={tAi("scopeLabel")}
                    className="text-muted-foreground hover:bg-muted/60 hover:text-foreground inline-flex size-6 shrink-0 cursor-help items-center justify-center rounded-full transition-colors"
                  >
                    <Info className="size-3.5" aria-hidden />
                  </button>
                </AppTooltip>
              </div>

              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  handleSend();
                }}
                className="border-border bg-background focus-within:border-primary focus-within:ring-primary/15 flex items-center gap-2 rounded-2xl border px-3 py-2 shadow-2xs transition-all focus-within:ring-2"
              >
                <textarea
                  ref={inputRef}
                  rows={1}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={tAi(`scopePlaceholders.${scope}`)}
                  className="text-foreground placeholder:text-muted-foreground max-h-32 min-h-9 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none"
                />
                <AppButton
                  type="submit"
                  size="sm"
                  disabled={!input.trim() || isThinking}
                  leftIcon={<SendHorizontal className="size-4" />}
                >
                  {tAi("send")}
                </AppButton>
              </form>
            </div>
          </div>
        </section>
      </div>

      <SourceDocumentSheet
        doc={previewDoc}
        onClose={() => setPreviewDoc(null)}
        onAskAbout={handleAskAboutDoc}
      />
    </Page>
  );
};
