"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { toast } from "@/shared/components";
import type { ApiResponse } from "@/shared/types/api.type";
import { documentLibraryKeys, documentLibraryQueries } from "../queries/document-library.queries";
import {
  cancelSharePointSync,
  syncSharePointDocuments,
} from "../services/document-library.service";

const CANCEL_SYNC_KEY = ["document-library", "cancel-sync"] as const;
/** Tắt SharePoint cũng hủy phiên đang chạy nên nằm dưới khóa hủy đồng bộ. */
export const TOGGLE_SHAREPOINT_KEY = [...CANCEL_SYNC_KEY, "toggle"] as const;

/** Công tắc SharePoint đang bật không; `undefined` khi chưa biết. Chỉ hỏi BE khi có quyền `Document.Sync`. */
export const useSharePointEnabled = (canSync: boolean): boolean | undefined => {
  const { data, isPending } = useQuery({
    ...documentLibraryQueries.sharePointConfig(),
    enabled: canSync,
  });
  return isPending ? undefined : data?.userEnabled !== false;
};

/** Nút "Đồng bộ SharePoint" (quyền `Document.Sync`): báo thống kê rồi tải lại cây, danh sách, lịch sử. */
export const useSyncSharePoint = () => {
  const t = useTranslations("documents.library");
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: syncSharePointDocuments,
    onMutate: () => ({ startedAt: Date.now() }),
    onSuccess: async (res, _variables, { startedAt }) => {
      // Bị hủy giữa chừng thì BE trả 502 cho lệnh này; người bấm Hủy đã có thông báo riêng.
      const cancel = queryClient.getMutationCache().find<ApiResponse<unknown>>({
        mutationKey: CANCEL_SYNC_KEY,
        exact: false,
        predicate: ({ state }) => state.submittedAt >= startedAt && state.status !== "error",
      });
      const wasCancelled = Boolean(cancel) && cancel?.state.data?.result !== false;
      if (handleApiResponse(res, { showSuccess: false, showError: !wasCancelled })) {
        const stats = res.data;
        if (stats.status === "FAILED") {
          toast.error(stats.errorMessage || t("syncFailed"));
        } else {
          toast.success(
            t("synced"),
            t("syncedDetail", {
              folders: stats.foldersCreated + stats.foldersUpdated,
              created: stats.documentsCreated,
              updated: stats.documentsUpdated,
              deleted: stats.documentsDeleted,
            }),
          );
        }
      }
      // Lỗi cũng tải lại: BE vẫn ghi một dòng lịch sử đồng bộ.
      await queryClient.invalidateQueries({ queryKey: documentLibraryKeys.all });
    },
    onError: () => toast.error(t("syncFailed")),
  });
};

/** Nút "Hủy đồng bộ" (quyền `Document.Sync`). 404 = phiên vừa tự kết thúc: báo theo BE và cũng tải lại lịch sử. */
export const useCancelSharePointSync = () => {
  const t = useTranslations("documents.library");
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: CANCEL_SYNC_KEY,
    mutationFn: cancelSharePointSync,
    onSuccess: async (res) => {
      handleApiResponse(res, { successMessage: t("syncCancelled") });
      await queryClient.invalidateQueries({ queryKey: documentLibraryKeys.allSyncLogs() });
    },
    onError: () => toast.error(t("cancelSyncFailed")),
  });
};
