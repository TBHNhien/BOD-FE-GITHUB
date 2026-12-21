"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { MessagesSquare } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { handleApiResponse } from "@/shared/api/handle-api";
import {
  AppButton,
  DetailSheet,
  EmptyState,
  InputField,
  LoadMoreButton,
  RowActionsMenu,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { aiChatKeys, aiChatQueries } from "../queries/ai-chat.queries";
import { deleteAiChatConversation, renameAiChatConversation } from "../services/ai-chat.service";
import type { AiChatConversation } from "../types/ai-chat.type";

/** Khớp `AiChatConversation.MaxTitleLength` trên BE. */
const TITLE_MAX_LENGTH = 120;

interface AiConversationSheetProps {
  userId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeId: string;
  /** Trợ lý đang trả lời: đổi hoặc xoá cuộc trò chuyện lúc này sẽ mất lượt đang chạy. */
  busy: boolean;
  onSelect: (id: string) => void;
  onDeleted: (id: string) => void;
}

/** Danh sách cuộc trò chuyện AI của tài khoản: mở lại, đổi tên, xoá. */
export const AiConversationSheet = ({
  userId,
  open,
  onOpenChange,
  activeId,
  busy,
  onSelect,
  onDeleted,
}: AiConversationSheetProps) => {
  const t = useTranslations("documents.ai.conversations");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const [renamingId, setRenamingId] = useState<string | null>(null);

  const list = useInfiniteQuery(aiChatQueries.conversations(userId));
  // Danh sách dịch chuyển khi có tin mới, nên trang sau có thể lặp lại dòng của trang trước.
  const items = [
    ...new Map(
      (list.data?.pages ?? []).flatMap((page) => page.items).map((c) => [c.id, c]),
    ).values(),
  ];
  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: aiChatKeys.conversations(userId) });
  const nameOf = (conversation: AiChatConversation) => conversation.title || t("untitled");

  const remove = (conversation: AiChatConversation) =>
    confirmDestructive({
      title: t("deleteTitle", { title: nameOf(conversation) }),
      description: t("deleteDescription"),
      // Nút mặc định ghi "Xoá vĩnh viễn", trong khi BE chỉ ẩn cuộc trò chuyện.
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const res = await deleteAiChatConversation(conversation.id);
        if (handleApiResponse(res, { successMessage: t("deleted") })) {
          onDeleted(conversation.id);
          await refresh();
        }
      },
    });

  return (
    <DetailSheet
      open={open}
      onOpenChange={(next) => {
        if (!next) setRenamingId(null);
        onOpenChange(next);
      }}
      title={t("title")}
    >
      {busy && (
        <p role="status" className="text-muted-foreground text-sm">
          {t("busyHint")}
        </p>
      )}
      {items.length === 0 ? (
        <EmptyState icon={MessagesSquare} title={t("empty")} description={t("emptyDescription")} />
      ) : (
        <ul className="space-y-2">
          {items.map((conversation) => {
            const isActive = conversation.id === activeId;
            return (
              <li
                key={conversation.id}
                className={cn(
                  "bg-card flex items-center gap-2 rounded-2xl border px-4 py-3",
                  isActive ? "border-primary" : "border-border",
                )}
              >
                {renamingId === conversation.id ? (
                  <RenameForm
                    conversation={conversation}
                    onDone={() => {
                      setRenamingId(null);
                      void refresh();
                    }}
                    onCancel={() => setRenamingId(null)}
                  />
                ) : (
                  <>
                    <button
                      type="button"
                      disabled={busy && !isActive}
                      aria-current={isActive || undefined}
                      onClick={() => onSelect(conversation.id)}
                      className="focus-visible:ring-ring min-w-0 flex-1 cursor-pointer rounded-lg text-left outline-none focus-visible:ring-2 disabled:cursor-default disabled:opacity-60"
                    >
                      <span className="text-foreground block text-sm font-semibold wrap-anywhere">
                        {nameOf(conversation)}
                      </span>
                      <span className="text-muted-foreground mt-0.5 block text-xs tabular-nums">
                        {formatDisplayDateTime(conversation.lastMessageAt)}
                      </span>
                    </button>
                    <RowActionsMenu
                      editLabel={t("rename")}
                      onEdit={() => setRenamingId(conversation.id)}
                      onDelete={busy && isActive ? undefined : () => remove(conversation)}
                    />
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
      <LoadMoreButton
        hasMore={Boolean(list.hasNextPage)}
        isLoading={list.isFetchingNextPage}
        isError={list.isFetchNextPageError}
        onLoadMore={() => void list.fetchNextPage()}
      />
    </DetailSheet>
  );
};

const RenameForm = ({
  conversation,
  onDone,
  onCancel,
}: {
  conversation: AiChatConversation;
  onDone: () => void;
  onCancel: () => void;
}) => {
  const t = useTranslations("documents.ai.conversations");
  const tCommon = useTranslations("common");
  const schema = z.object({
    title: z.string().trim().min(1, t("nameRequired")).max(TITLE_MAX_LENGTH),
  });
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { title: conversation.title },
  });
  const { submitForm, isPending } = useFormAction({
    form,
    action: ({ title }) => renameAiChatConversation(conversation.id, title),
    successMessage: t("renamed"),
    onSuccess: onDone,
  });

  return (
    <FormProvider {...form}>
      <form
        noValidate
        className="min-w-0 flex-1 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          submitForm();
        }}
      >
        <InputField<z.infer<typeof schema>>
          name="title"
          label={t("nameLabel")}
          maxLength={TITLE_MAX_LENGTH}
        />
        <div className="flex justify-end gap-2">
          <AppButton type="button" variant="outline" size="sm" onClick={onCancel}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" size="sm" loading={isPending}>
            {tCommon("save")}
          </AppButton>
        </div>
      </form>
    </FormProvider>
  );
};
