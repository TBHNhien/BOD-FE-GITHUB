import { z } from "zod";
import { ApiRouters } from "@/shared/api/api-routes";
import type { AiDocumentRef } from "../../utils/ai-document-rows.utils";
import { isOfficeFileType } from "../../utils/document-library.utils";

/**
 * Frontend tool riêng của BOD, không thuộc bộ GenUI của Diwus trong `../genui`. Tên phải trùng với `bod-api`;
 * tiền tố `ui_` cho `bod-api` biết thẻ chỉ để hiển thị, nên AI viết tiếp ngay.
 * CopilotKit tự gửi kèm schema trong `RunAgentInput.tools[]`.
 */
export const AI_FRONTEND_TOOL_NAMES = {
  FILE_CARD: "ui_file_card",
} as const;

/**
 * Backend tools do `bod-api` thực thi & phát `TOOL_CALL_RESULT` (FE chỉ render trạng thái read-only).
 * `send_email` / `send_emails` không có ở đây: BE thay chúng bằng thẻ duyệt `ui_confirm` (HITL).
 */
export const AI_BACKEND_TOOL_NAMES = {
  GET_CURRENT_USER: "get_current_user",
  LIST_DOCUMENTS: "list_documents",
  GET_DOCUMENT_FILE: "get_document_file",
  LIST_TEMPLATES: "list_templates",
  GET_TEMPLATE: "get_template",
  LIST_IMAGES: "list_images",
  GET_IMAGE: "get_image",
  CREATE_COVER: "create_cover",
  GET_REVENUE: "get_revenue",
  SEARCH_USERS: "search_users",
  SEARCH_CUSTOMERS: "search_customers",
  GET_CUSTOMER_PROFILE: "get_customer_profile",
  GET_SOLUTION_CATALOG: "get_solution_catalog",
  SEARCH_KNOWLEDGE: "search_knowledge",
} as const;

export const AI_DOCUMENT_SOURCES = ["company", "accounting", "project", "product"] as const;
export type AiDocumentSource = (typeof AI_DOCUMENT_SOURCES)[number];

/** File route of a document the backend tools return as `{ source, documentId }` (project and product files have none). */
export const resolveBackendDocUrl = (
  source: string | undefined,
  documentId: number | undefined,
) => {
  if (!documentId || documentId <= 0) return undefined;
  if (source === "company") return ApiRouters.DOCUMENTS.FILE(documentId);
  if (source === "accounting") return ApiRouters.ACCOUNTING_DOCUMENTS.FILE(documentId);
  return undefined;
};

/** Tài liệu sản phẩm: `bod-api` trả sẵn route tải file trong `webUrl`, vì route đó cần cả id sản phẩm. */
const productFileUrl = ({ source, webUrl }: AiDocumentRef) =>
  source === "product" && webUrl?.startsWith("/api/products/") ? webUrl : undefined;

/** Như trang thư viện: file Office mở trên SharePoint, file khác mở ngay trong trình duyệt. */
export const documentOpenUrl = (document: AiDocumentRef) => {
  const { source, documentId, fileType, webUrl } = document;
  return webUrl?.startsWith("https://") && isOfficeFileType(fileType)
    ? webUrl
    : (productFileUrl(document) ?? resolveBackendDocUrl(source, documentId));
};

export const documentDownloadUrl = (document: AiDocumentRef) => {
  const url = resolveBackendDocUrl(document.source, document.documentId);
  return productFileUrl(document) ?? (url && `${url}?download=true`);
};

export const listDocumentsArgsSchema = z.object({
  source: z.string().optional(),
  search: z.string().optional(),
  folder: z.string().optional(),
  fileType: z.string().optional(),
  year: z.number().optional(),
  projectId: z.number().optional(),
  limit: z.number().optional(),
});

export type ListDocumentsArgs = z.infer<typeof listDocumentsArgsSchema>;

export const getDocumentFileArgsSchema = z.object({
  source: z.string().optional(),
  documentId: z.number().optional(),
});

export type GetDocumentFileArgs = z.infer<typeof getDocumentFileArgsSchema>;

export const AI_FILE_TYPES = ["pdf", "docx", "xlsx", "pptx", "image", "other"] as const;
export type AiFileType = (typeof AI_FILE_TYPES)[number];

export const renderFileCardSchema = z.object({
  fileName: z
    .string()
    .min(1)
    .describe("Display file name including extension, e.g. Bao-cao-Q4-2026.xlsx"),
  downloadUrl: z
    .string()
    .optional()
    .describe(
      "Optional safe HTTPS URL or relative BFF path (/api/...). Omit when using source + documentId from list_documents, except for source product: pass its webUrl.",
    ),
  attachmentId: z
    .string()
    .optional()
    .describe(
      "Attachment id (att_<uuid>) of a file you generated; the UI downloads it via BOD API",
    ),
  source: z
    .enum(AI_DOCUMENT_SOURCES)
    .optional()
    .describe("BOD document source from list_documents: company, accounting, project, or product"),
  documentId: z
    .number()
    .int()
    .positive()
    .optional()
    .describe("BOD documentId returned by list_documents / get_document_file"),
  projectId: z
    .number()
    .int()
    .positive()
    .optional()
    .describe("Project ID from metadata.projectId when source is project"),
  fileType: z
    .enum(AI_FILE_TYPES)
    .optional()
    .describe("Document type: pdf, docx, xlsx, pptx, image, or other"),
  fileSizeBytes: z.number().nonnegative().optional().describe("File size in bytes when known"),
  summary: z
    .string()
    .optional()
    .describe("Short one-sentence description of what the file contains"),
});

export type RenderFileCardArgs = z.infer<typeof renderFileCardSchema>;

/**
 * Chỉ chấp nhận đường dẫn tương đối an toàn (`/api/...`) hoặc HTTPS (và localhost khi dev),
 * chặn hoàn toàn `javascript:`, `data:`, `//evil.com`.
 */
export const isSafeToolUrl = (rawUrl: string | undefined): boolean => {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") return true;
    if (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
};

/** Suy đoán loại file từ phần mở rộng khi agent không truyền `fileType`. */
export const inferAiFileType = (
  fileType: AiFileType | undefined,
  fileName: string | undefined,
): AiFileType => {
  if (fileType) return fileType;
  const ext = fileName?.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (ext === "doc" || ext === "docx") return "docx";
  if (ext === "xls" || ext === "xlsx" || ext === "csv") return "xlsx";
  if (ext === "ppt" || ext === "pptx") return "pptx";
  if (["png", "jpg", "jpeg", "webp", "gif", "svg"].includes(ext)) return "image";
  return "other";
};
