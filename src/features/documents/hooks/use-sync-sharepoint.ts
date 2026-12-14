"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { toast } from "@/shared/components";
import { documentLibraryKeys } from "../queries/document-library.queries";
import { syncSharePointDocuments } from "../services/document-library.service";

/** Nút "Đồng bộ SharePoint" (quyền `Document.Sync`): báo thống kê rồi tải lại cây, danh sách, lịch sử. */
export const useSyncSharePoint = () => {
  const t = useTranslations("documents.library");
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: syncSharePointDocuments,
    onSuccess: async (res) => {
      if (handleApiResponse(res, { showSuccess: false })) {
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
