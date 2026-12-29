import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { PaginatedData, RequestOptions } from "@/shared/types/api.type";
import type {
  CompanyDocument,
  DocumentFolderTreeNode,
  DocumentFolderWrite,
  DocumentListParams,
  DocumentSyncLog,
  DocumentSyncResult,
  SharePointConfigResponse,
  UpdateSharePointConfigRequest,
} from "../types/document-library.type";

const ROUTES = ApiRouters.DOCUMENTS;

/** Above the BFF's upstream timeout (75s sync, 60s upload), so the BFF always answers first. */
const LONG_TIMEOUT_MS = 90_000;

/** Bỏ trống `isActive` = màn quản trị (thấy cả thư mục đã tắt). */
export const getDocumentFolderTree = (params: { isActive?: boolean }, options?: RequestOptions) =>
  callApi<DocumentFolderTreeNode[]>(ROUTES.FOLDER_TREE, params, "get", options);

export const createDocumentFolder = (payload: DocumentFolderWrite) =>
  callApi<DocumentFolderTreeNode>(ROUTES.FOLDERS, payload, "post");

export const updateDocumentFolder = (id: number, payload: DocumentFolderWrite) =>
  callApi<DocumentFolderTreeNode>(ROUTES.FOLDER(id), payload, "put");

export const deleteDocumentFolder = (id: number) =>
  callApi<null>(ROUTES.FOLDER(id), undefined, "delete");

export const getDocuments = (params: DocumentListParams, options?: RequestOptions) =>
  callApi<PaginatedData<CompanyDocument>>(ROUTES.ROOT, params, "get", options);

/** `multipart/form-data` — field theo §4.2d (`file` bắt buộc khi tạo). */
export const createDocument = (payload: FormData) =>
  callApi<CompanyDocument>(ROUTES.ROOT, payload, "post", { timeout: LONG_TIMEOUT_MS });

export const updateDocument = (id: number, payload: FormData) =>
  callApi<CompanyDocument>(ROUTES.DETAIL(id), payload, "put", { timeout: LONG_TIMEOUT_MS });

export const deleteDocument = (id: number) => callApi<null>(ROUTES.DETAIL(id), undefined, "delete");

export const syncSharePointDocuments = () =>
  callApi<DocumentSyncResult>(ROUTES.SYNC_SHAREPOINT, undefined, "post", {
    timeout: LONG_TIMEOUT_MS,
  });

export const cancelSharePointSync = () =>
  callApi<null>(ROUTES.CANCEL_SYNC_SHAREPOINT, undefined, "post");

export const getSharePointConfig = (options?: RequestOptions) =>
  callApi<SharePointConfigResponse>(ROUTES.SHAREPOINT_CONFIG, undefined, "get", options);

/** PUT kiểm tra kết nối Graph (và đồng bộ ngay nếu bật) nên dùng timeout dài. */
export const updateSharePointConfig = (payload: UpdateSharePointConfigRequest) =>
  callApi<SharePointConfigResponse>(ROUTES.SHAREPOINT_CONFIG, payload, "put", {
    timeout: LONG_TIMEOUT_MS,
  });

export const resetSharePointConfig = () =>
  callApi<SharePointConfigResponse>(ROUTES.SHAREPOINT_CONFIG, undefined, "delete", {
    timeout: LONG_TIMEOUT_MS,
  });

/** Bật thì BE đồng bộ xong mới trả lời nên dùng timeout dài. */
export const toggleSharePoint = (enabled: boolean) =>
  callApi<SharePointConfigResponse>(ROUTES.TOGGLE_SHAREPOINT, { enabled }, "patch", {
    timeout: LONG_TIMEOUT_MS,
  });

export const getDocumentSyncLogs = (
  params: { page: number; pageSize: number },
  options?: RequestOptions,
) => callApi<PaginatedData<DocumentSyncLog>>(ROUTES.SYNC_LOGS, params, "get", options);
