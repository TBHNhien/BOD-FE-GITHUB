"use client";

import { useQuery } from "@tanstack/react-query";
import { CircleStop } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, useConfirm } from "@/shared/components";
import { useCancelSharePointSync } from "../hooks/use-sync-sharepoint";
import { documentLibraryQueries } from "../queries/document-library.queries";

interface CancelSharePointSyncButtonProps {
  /** Lệnh đồng bộ do chính màn này gọi còn đang chờ BE trả lời. */
  syncing: boolean;
  size?: "sm";
}

/** Chỉ hiện khi có phiên đồng bộ đang chạy, kể cả phiên do lịch tự động, Webhook hay người khác mở. */
export const CancelSharePointSyncButton = ({ syncing, size }: CancelSharePointSyncButtonProps) => {
  const t = useTranslations("documents.library");
  const { confirmDestructive } = useConfirm();
  const cancelMutation = useCancelSharePointSync();
  // BE chỉ cho một phiên chạy cùng lúc nên dòng mới nhất là đủ để biết.
  const { data } = useQuery(documentLibraryQueries.syncLogs(1, 1));

  if (!syncing && data?.items[0]?.status !== "RUNNING") return null;

  return (
    <AppButton
      variant="outline"
      size={size}
      loading={cancelMutation.isPending}
      leftIcon={<CircleStop className="text-destructive size-4" />}
      onClick={() =>
        confirmDestructive({
          title: t("cancelSyncTitle"),
          description: t("cancelSyncDescription"),
          confirmText: t("cancelSync"),
          cancelText: t("keepSyncing"),
          onConfirm: async () => {
            await cancelMutation.mutateAsync();
          },
        })
      }
    >
      {t("cancelSync")}
    </AppButton>
  );
};
