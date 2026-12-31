/** Thư viện tài liệu — DOCUMENT_LIBRARY_FE_GUIDE (14/12/2026). */
export type DocumentAccessLevel = "ALL" | "MANAGER" | "ADMIN" | "SUPER_ADMIN";
/** Cờ ngôn ngữ của thư mục / tài liệu; `NONE` = theo thư mục cha. */
export type DocumentLanguage = "NONE" | "VI" | "EN" | "ZH";
export type DocumentSource = "MANUAL" | "SHAREPOINT";
export type DocumentSyncStatus = "RUNNING" | "SUCCESS" | "FAILED";

export interface DocumentFolderTreeNode {
  id: number;
  parentId: number | null;
  parentName: string | null;
  code: string;
  name: string;
  description: string | null;
  icon: string | null;
  source: DocumentSource;
  accessLevel: DocumentAccessLevel;
  accessLevelLabel: string;
  effectiveAccessLevel: DocumentAccessLevel;
  /** Trống khi BE chưa có cờ ngôn ngữ. */
  language?: DocumentLanguage;
  /** Ngôn ngữ thực tế sau khi theo thư mục cha. */
  effectiveLanguage?: DocumentLanguage;
  externalWebUrl: string | null;
  lastSyncedAt: string | null;
  sortOrder: number;
  isActive: boolean;
  directDocumentCount: number;
  /** Số tài liệu tài khoản hiện tại được thấy trong node + các node con. */
  totalDocumentCount: number;
  createdAt: string | null;
  updatedAt: string | null;
  children: DocumentFolderTreeNode[];
}

export interface CompanyDocument {
  id: number;
  folderId: number;
  folderCode: string;
  folderName: string;
  title: string;
  summary: string | null;
  source: DocumentSource;
  fileAttachmentId: number | null;
  fileName: string;
  /** `PDF`, `PPTX`, `DOCX`, `XLSX`, `PNG`, `MD`... */
  fileType: string;
  contentType: string | null;
  /** Bytes. */
  fileSize: number;
  accessLevel: DocumentAccessLevel;
  accessLevelLabel: string;
  effectiveAccessLevel: DocumentAccessLevel;
  /** Trống khi BE chưa có cờ ngôn ngữ. */
  language?: DocumentLanguage;
  /** Ngôn ngữ thực tế sau khi theo thư mục cha. */
  effectiveLanguage?: DocumentLanguage;
  allowAiRead: boolean;
  externalWebUrl: string | null;
  externalLastModifiedAt: string | null;
  lastSyncedAt: string | null;
  sortOrder: number;
  isActive: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface DocumentListParams {
  folderId?: number;
  includeSubFolders?: boolean;
  q?: string;
  fileType?: string;
  source?: DocumentSource;
  accessLevel?: DocumentAccessLevel;
  /** Lọc theo ngôn ngữ thực tế (`effectiveLanguage`). */
  language?: DocumentLanguage;
  allowAiRead?: boolean;
  isActive?: boolean;
  page: number;
  pageSize: number;
  sortBy?: "updatedAt" | "createdAt" | "title" | "fileType" | "sortOrder";
  sortDir?: "asc" | "desc";
}

/** Body `POST` / `PUT /api/document-folders` (§4.1d–e). */
export interface DocumentFolderWrite {
  parentId: number | null;
  name: string;
  description: string | null;
  icon: string | null;
  accessLevel: DocumentAccessLevel;
  language: DocumentLanguage;
  sortOrder: number;
  isActive: boolean;
}

export interface DocumentSyncLog {
  id: number;
  triggerSource: string;
  triggeredByUserId: number | null;
  status: DocumentSyncStatus;
  foldersCreated: number;
  foldersUpdated: number;
  foldersDeleted: number;
  documentsCreated: number;
  documentsUpdated: number;
  documentsSkipped: number;
  documentsDeleted: number;
  errorMessage: string | null;
  startedAt: string;
  completedAt: string | null;
}

export type SharePointConfigSource = "DATABASE" | "DEFAULT_CONFIG" | "NONE";

/** `GET/PUT/DELETE /api/documents/sharepoint-config` (DASHBO-179). BE không bao giờ trả secrets. */
export interface SharePointConfigResponse {
  /** `serverEnabled && userEnabled`. */
  enabled: boolean;
  /** Máy chủ có bật lịch tự động / Webhook không. */
  serverEnabled: boolean;
  /** Công tắc trong Cấu hình SharePoint, chung cho cả hệ thống. Tắt thì BE ẩn mọi thư mục, tài liệu SharePoint. */
  userEnabled: boolean;
  isConfigured: boolean;
  source: SharePointConfigSource;
  sharePointUrl: string | null;
  siteHostname: string | null;
  sitePath: string | null;
  driveName: string | null;
  rootFolderPath: string | null;
  cronExpression: string;
  timeZoneId: string;
  webhookEnabled: boolean;
  updatedAt: string | null;
  updatedByUserId: number | null;
  syncResult: DocumentSyncResult | null;
  /** Lý do BE không chạy được đồng bộ khi lưu link kèm `syncImmediately`. */
  syncSkippedReason?: string | null;
}

export interface UpdateSharePointConfigRequest {
  sharePointUrl: string;
  validateConnection?: boolean;
  syncImmediately?: boolean;
}

export interface DocumentSyncResult {
  syncLogId: number;
  status: DocumentSyncStatus;
  foldersCreated: number;
  foldersUpdated: number;
  foldersDeleted: number;
  documentsCreated: number;
  documentsUpdated: number;
  documentsSkipped: number;
  documentsDeleted: number;
  errorMessage: string | null;
  startedAt: string;
  completedAt: string | null;
}

/** `POST /api/documents/upload/init`: link ghi có hạn 30 phút tới kho lưu trữ. */
export interface DocumentUploadTicket {
  storageKey: string;
  uploadUrl: string;
}
