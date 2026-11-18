"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Bell,
  BrainCircuit,
  CheckCheck,
  FolderKanban,
  Handshake,
  Package,
  TrendingUp,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import { TruncatedText } from "@/shared/components/data-display/TruncatedText";
import { NotificationListSkeleton } from "@/shared/components/feedback/Skeletons";
import type {
  NotificationCategory,
  NotificationListPayload,
} from "@/shared/types/notification.type";
import { cn } from "@/shared/utils/cn";

const NOTIFICATION_QUERY_KEY = ["shared", "notifications"] as const;

const notificationQueryOptions = () =>
  queryOptions({
    queryKey: NOTIFICATION_QUERY_KEY,
    queryFn: async ({ signal }): Promise<NotificationListPayload> => {
      const res = await callApi<NotificationListPayload>(
        ApiRouters.NOTIFICATIONS.ROOT,
        undefined,
        "get",
        { signal },
      );
      return res.data ?? { items: [], unreadCount: 0 };
    },
  });

const CATEGORY_ICON: Record<NotificationCategory, typeof TrendingUp> = {
  finance: TrendingUp,
  project: FolderKanban,
  agent: BrainCircuit,
  product: Package,
  partner: Handshake,
};

export const NotificationBell = ({ className }: { className?: string }) => {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("notifications");
  const queryClient = useQueryClient();

  const [open, setOpen] = useState(false);
  const [filterTab, setFilterTab] = useState<"all" | "unread">("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const query = useQuery(notificationQueryOptions());
  const items = query.data?.items ?? [];
  const unreadCount = query.data?.unreadCount ?? 0;

  const markReadMutation = useMutation({
    mutationFn: async (payload: { id?: string; all?: boolean }) => {
      const res = await callApi<NotificationListPayload>(
        ApiRouters.NOTIFICATIONS.MARK_READ,
        payload,
        "post",
      );
      return res.data;
    },
    onSuccess: (nextData) => {
      if (nextData) {
        queryClient.setQueryData(NOTIFICATION_QUERY_KEY, nextData);
      } else {
        void queryClient.invalidateQueries({ queryKey: NOTIFICATION_QUERY_KEY });
      }
    },
  });

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const visibleItems = filterTab === "unread" ? items.filter((item) => !item.isRead) : items;
  const isEn = locale === "en";

  const handleItemClick = (id: string, isRead: boolean, targetHref: string) => {
    if (!isRead) {
      markReadMutation.mutate({ id });
    }
    setOpen(false);
    router.push(targetHref);
  };

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        title={unreadCount > 0 ? t("titleWithUnread", { count: unreadCount }) : t("title")}
        aria-label={unreadCount > 0 ? t("titleWithUnread", { count: unreadCount }) : t("title")}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          "border-border focus-visible:ring-ring/50 group relative inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-all duration-150 outline-none focus-visible:ring-2 active:scale-95",
          open
            ? "bg-muted text-foreground shadow-inner"
            : "bg-card text-foreground hover:border-primary/35 hover:text-primary shadow-2xs",
        )}
      >
        <Bell
          className={cn(
            "size-4 transition-transform duration-200 group-hover:rotate-6",
            unreadCount > 0 && "text-foreground",
          )}
        />
        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="ring-card absolute -top-1.5 -right-1.5 flex min-h-5 min-w-5 items-center justify-center rounded-full bg-[#f26a3d] px-1 text-xs leading-none font-bold text-white tabular-nums ring-2"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <section
          role="dialog"
          aria-label={t("title")}
          className="border-border bg-card fixed inset-x-3 top-16 z-50 flex max-h-[min(32rem,calc(100dvh-5rem))] flex-col overflow-hidden rounded-2xl border shadow-xl sm:inset-x-auto sm:right-4 lg:absolute lg:top-[calc(100%+0.5rem)] lg:right-0 lg:w-96"
        >
          <div className="border-border flex items-center justify-between gap-3 border-b px-4 py-3">
            <h2 className="text-foreground text-sm font-bold">{t("title")}</h2>
            <button
              type="button"
              onClick={() => markReadMutation.mutate({ all: true })}
              disabled={unreadCount === 0 || markReadMutation.isPending}
              className="text-primary hover:text-primary/80 inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold transition-colors disabled:cursor-default disabled:opacity-40"
            >
              <CheckCheck className="size-3.5" />
              <span>{t("markAllRead")}</span>
            </button>
          </div>

          <div className="border-border flex items-center gap-1.5 border-b px-4 py-2">
            <button
              type="button"
              onClick={() => setFilterTab("all")}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                filterTab === "all"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {t("tabAll", { count: items.length })}
            </button>
            <button
              type="button"
              onClick={() => setFilterTab("unread")}
              className={cn(
                "cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                filterTab === "unread"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {t("tabUnread", { count: unreadCount })}
            </button>
          </div>

          <div className="divide-border/70 min-h-0 flex-1 divide-y overflow-y-auto overscroll-contain">
            {query.isLoading && <NotificationListSkeleton rows={4} />}
            {!query.isLoading && visibleItems.length === 0 && (
              <p className="text-muted-foreground px-4 py-10 text-center text-xs">
                {t("emptyUnread")}
              </p>
            )}
            {!query.isLoading &&
              visibleItems.length > 0 &&
              visibleItems.map((ntf) => {
                const CategoryIcon = CATEGORY_ICON[ntf.category];
                const title = isEn ? ntf.titleEn : ntf.titleVi;
                const message = isEn ? ntf.messageEn : ntf.messageVi;
                const unit = isEn ? ntf.unitEn : ntf.unitVi;
                const timeAgo = isEn ? ntf.timeAgoEn : ntf.timeAgoVi;

                return (
                  <button
                    key={ntf.id}
                    type="button"
                    onClick={() => handleItemClick(ntf.id, ntf.isRead, ntf.targetHref)}
                    className={cn(
                      "hover:bg-muted/55 flex w-full cursor-pointer items-start gap-3 px-4 py-3 text-left transition-colors",
                      !ntf.isRead && "bg-brand-soft/45",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                        ntf.isRead
                          ? "bg-muted text-muted-foreground"
                          : "bg-brand-soft text-primary",
                      )}
                    >
                      <CategoryIcon className="size-4" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-start justify-between gap-2">
                        <span
                          className={cn(
                            "text-xs leading-snug",
                            ntf.isRead
                              ? "text-foreground/85 font-medium"
                              : "text-foreground font-bold",
                          )}
                        >
                          {title}
                        </span>
                        {!ntf.isRead && (
                          <span
                            aria-hidden="true"
                            className="bg-primary mt-1 size-2 shrink-0 rounded-full"
                          />
                        )}
                      </span>
                      <TruncatedText
                        as="span"
                        lines={2}
                        text={message}
                        className="text-muted-foreground mt-1 block text-xs leading-relaxed"
                      />
                      <span className="text-muted-foreground mt-1.5 block text-xs">
                        {timeAgo} • {unit}
                      </span>
                    </span>
                  </button>
                );
              })}
          </div>
        </section>
      )}
    </div>
  );
};
