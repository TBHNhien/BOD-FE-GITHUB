import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  getDocumentFolderTree,
  getDocuments,
  getDocumentSyncLogs,
  getSharePointConfig,
} from "../services/document-library.service";
import type { DocumentListParams } from "../types/document-library.type";

/** Còn phiên đồng bộ đang chạy thì tự hỏi lại BE để trạng thái không đứng yên. */
const RUNNING_SYNC_POLL_MS = 5_000;

export const documentLibraryKeys = {
  all: ["document-library"] as const,
  tree: (isActive?: boolean) => [...documentLibraryKeys.all, "tree", isActive ?? "all"] as const,
  list: (params: DocumentListParams) => [...documentLibraryKeys.all, "list", params] as const,
  allSyncLogs: () => [...documentLibraryKeys.all, "sync-logs"] as const,
  syncLogs: (page: number, pageSize: number) =>
    [...documentLibraryKeys.allSyncLogs(), page, pageSize] as const,
  sharePointConfig: () => [...documentLibraryKeys.all, "sharepoint-config"] as const,
};

export const documentLibraryQueries = {
  /** `isActive = true` cho màn xem; bỏ trống cho màn quản trị (thấy cả thư mục đã tắt). */
  tree: (isActive?: boolean) =>
    queryOptions({
      queryKey: documentLibraryKeys.tree(isActive),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getDocumentFolderTree({ isActive }, { signal })),
    }),
  list: (params: DocumentListParams) =>
    queryOptions({
      queryKey: documentLibraryKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getDocuments(params, { signal })),
      placeholderData: keepPreviousData,
    }),
  sharePointConfig: () =>
    queryOptions({
      queryKey: documentLibraryKeys.sharePointConfig(),
      queryFn: async ({ signal }) => unwrapApiResult(await getSharePointConfig({ signal })),
    }),
  syncLogs: (page: number, pageSize: number) =>
    queryOptions({
      queryKey: documentLibraryKeys.syncLogs(page, pageSize),
      queryFn: async ({ signal }) =>
        unwrapApiResult(await getDocumentSyncLogs({ page, pageSize }, { signal })),
      placeholderData: keepPreviousData,
      refetchInterval: (query) =>
        query.state.data?.items.some((log) => log.status === "RUNNING")
          ? RUNNING_SYNC_POLL_MS
          : false,
    }),
};
