import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { ApiResponse, PaginatedData, RequestOptions } from "@/shared/types/api.type";
import {
  MAX_MULTIPART_FILE_BYTES,
  toDocumentFormData,
  type DocumentFormValues,
} from "../schemas/document-library.schema";
import type {
  CompanyDocument,
  DocumentFolderTreeNode,
  DocumentFolderWrite,
  DocumentLanguage,
  DocumentListParams,
  DocumentSyncLog,
  DocumentSyncResult,
  DocumentUploadTicket,
  SharePointConfigResponse,
  UpdateSharePointConfigRequest,
} from "../types/document-library.type";
import { uploadInBlocks, type FileUploadOptions } from "../utils/block-upload.utils";

const ROUTES = ApiRouters.DOCUMENTS;

/** Above the BFF's upstream timeout (75s sync, 60s upload), so the BFF always answers first. */
const LONG_TIMEOUT_MS = 90_000;

/** Bỏ trống `isActive` = màn quản trị (thấy cả thư mục đã tắt). */
export const getDocumentFolderTree = (
  params: { isActive?: boolean; language?: DocumentLanguage },
  options?: RequestOptions,
) => callApi<DocumentFolderTreeNode[]>(ROUTES.FOLDER_TREE, params, "get", options);

export const createDocumentFolder = (payload: DocumentFolderWrite) =>
  callApi<DocumentFolderTreeNode>(ROUTES.FOLDERS, payload, "post");

export const updateDocumentFolder = (id: number, payload: DocumentFolderWrite) =>
  callApi<DocumentFolderTreeNode>(ROUTES.FOLDER(id), payload, "put");

export const deleteDocumentFolder = (id: number) =>
  callApi<null>(ROUTES.FOLDER(id), undefined, "delete");

export const getDocuments = (params: DocumentListParams, options?: RequestOptions) =>
  callApi<PaginatedData<CompanyDocument>>(ROUTES.ROOT, params, "get", options);

/** File > 20 MB: xin link, trình duyệt gửi thẳng file lên kho lưu trữ theo từng block, rồi báo BE lưu tài liệu. */
const saveLargeDocument = async (
  values: DocumentFormValues,
  file: File,
  id: number | null,
  options?: FileUploadOptions,
): Promise<ApiResponse<CompanyDocument>> => {
  const folderId = Number(values.folderId);
  const { accessLevel } = values;
  const init = await callApi<DocumentUploadTicket>(
    ROUTES.UPLOAD_INIT,
    { folderId, fileName: file.name, fileSize: file.size, accessLevel, documentId: id },
    "post",
  );
  if (!init.result) return { ...init, data: null as unknown as CompanyDocument };

  const status = await uploadInBlocks(init.data.uploadUrl, file, options);
  if (status < 200 || status >= 300) {
    return {
      result: false,
      data: null as unknown as CompanyDocument,
      message: "labels.documents.storageUploadFailed",
      statusCode: status,
    };
  }

  return callApi<CompanyDocument>(
    id === null ? ROUTES.UPLOAD_COMMIT : ROUTES.UPLOAD_COMMIT_REPLACE(id),
    {
      storageKey: init.data.storageKey,
      folderId,
      title: values.title.trim(),
      summary: values.summary.trim(),
      fileName: file.name,
      accessLevel,
      language: values.language,
      allowAiRead: values.allowAiRead,
      sortOrder: Number(values.sortOrder),
      isActive: values.isActive,
    },
    id === null ? "post" : "put",
  );
};

/** Tạo (`id = null`) hoặc sửa tài liệu. `upload` chỉ có tác dụng với file lớn gửi lên kho lưu trữ. */
export const saveDocument = (
  values: DocumentFormValues,
  id: number | null,
  upload?: FileUploadOptions,
): Promise<ApiResponse<CompanyDocument>> => {
  if (values.file && values.file.size > MAX_MULTIPART_FILE_BYTES)
    return saveLargeDocument(values, values.file, id, upload);
  const payload = toDocumentFormData(values);
  const options = { timeout: LONG_TIMEOUT_MS };
  return id === null
    ? callApi<CompanyDocument>(ROUTES.ROOT, payload, "post", options)
    : callApi<CompanyDocument>(ROUTES.DETAIL(id), payload, "put", options);
};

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
