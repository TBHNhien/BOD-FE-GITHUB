import type { Path } from "react-hook-form";
import { z } from "zod";
import { msg } from "@/shared/utils/message.utils";
import type {
  CompanyDocument,
  DocumentFolderTreeNode,
  DocumentFolderWrite,
} from "../types/document-library.type";
import { DOCUMENT_ACCESS_LEVELS, DOCUMENT_LANGUAGES } from "../utils/document-library.utils";

/** BE chặn > 1,5 GB; FE chặn trước để khỏi tải lên rồi mới báo lỗi. */
export const MAX_DOCUMENT_FILE_BYTES = 1536 * 1024 * 1024;

/** Lớn hơn mức này BE không nhận qua API (§4.2d): phải gửi thẳng lên kho lưu trữ. */
export const MAX_MULTIPART_FILE_BYTES = 20 * 1024 * 1024;

export const DOCUMENT_FILE_EXTENSIONS = [
  ".pdf",
  ".pptx",
  ".ppt",
  ".docx",
  ".doc",
  ".xlsx",
  ".xls",
  ".png",
  ".jpg",
  ".jpeg",
  ".webp",
  ".mp4",
  ".txt",
  ".md",
] as const;

/** Giá trị cho `<input type="file" accept>`. */
export const DOCUMENT_FILE_ACCEPT = DOCUMENT_FILE_EXTENSIONS.join(",");

const sortOrderField = z
  .string()
  .trim()
  .refine((v) => /^\d{1,6}$/.test(v), "validation.accountingDocuments.orderMustBeAWholeNumberFrom");

/* ── Tài liệu ── */

/** `requireFile` = upload mới (bắt buộc chọn file); sửa thì chỉ gửi khi chọn file thay thế. */
export const documentSchema = (requireFile: boolean) =>
  z
    .object({
      folderId: z.string().min(1, "validation.documents.selectAFolder"),
      title: z
        .string()
        .trim()
        .min(1, "validation.documents.enterTheDocumentName")
        .max(255, "validation.documents.documentNameMustBeAtMost255"),
      summary: z
        .string()
        .trim()
        .max(2000, "validation.documents.descriptionMustBeAtMost2000Characters"),
      accessLevel: z.enum(DOCUMENT_ACCESS_LEVELS),
      language: z.enum(DOCUMENT_LANGUAGES),
      allowAiRead: z.boolean(),
      sortOrder: sortOrderField,
      isActive: z.boolean(),
      file: z.custom<File | null>((v) => v === null || v instanceof File),
    })
    .superRefine((v, ctx) => {
      if (!v.file) {
        if (requireFile)
          ctx.addIssue({
            code: "custom",
            path: ["file"],
            message: "validation.documents.selectADocumentFile",
          });
        return;
      }
      const lower = v.file.name.toLowerCase();
      if (!DOCUMENT_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext))) {
        ctx.addIssue({
          code: "custom",
          path: ["file"],
          message: msg("validation.documents.fileTypes", {
            types: DOCUMENT_FILE_EXTENSIONS.join(", "),
          }),
        });
      } else if (v.file.size <= 0 || v.file.size > MAX_DOCUMENT_FILE_BYTES) {
        ctx.addIssue({
          code: "custom",
          path: ["file"],
          message: "validation.documents.fileSizeLimit",
        });
      }
    });

export type DocumentFormValues = z.infer<ReturnType<typeof documentSchema>>;

export const DOCUMENT_FIELD_MAP: Record<string, Path<DocumentFormValues>> = {
  FolderId: "folderId",
  Title: "title",
  Summary: "summary",
  AccessLevel: "accessLevel",
  Language: "language",
  AllowAiRead: "allowAiRead",
  SortOrder: "sortOrder",
  IsActive: "isActive",
  File: "file",
};

export const toDocumentFormValues = (record: CompanyDocument | null): DocumentFormValues => ({
  folderId: record ? String(record.folderId) : "",
  title: record?.title ?? "",
  summary: record?.summary ?? "",
  accessLevel: record?.accessLevel ?? "ALL",
  language: record?.language ?? "NONE",
  allowAiRead: record?.allowAiRead ?? true,
  sortOrder: String(record?.sortOrder ?? 0),
  isActive: record?.isActive ?? true,
  file: null,
});

/** `summary` luôn gửi (rỗng = xoá mô tả khi sửa); `file` chỉ gửi khi người dùng chọn. */
export const toDocumentFormData = (values: DocumentFormValues): FormData => {
  const data = new FormData();
  data.append("folderId", values.folderId);
  data.append("title", values.title.trim());
  data.append("summary", values.summary.trim());
  data.append("accessLevel", values.accessLevel);
  data.append("language", values.language);
  data.append("allowAiRead", String(values.allowAiRead));
  data.append("sortOrder", values.sortOrder.trim());
  data.append("isActive", String(values.isActive));
  if (values.file) data.append("file", values.file, values.file.name);
  return data;
};

/* ── Thư mục ── */

/** Giá trị ô chọn cho "không có thư mục cha" / "icon mặc định" (Select không nhận chuỗi rỗng). */
export const NONE_OPTION = "none";

export const documentFolderSchema = z.object({
  parentId: z.string(),
  name: z
    .string()
    .trim()
    .min(1, "validation.documents.enterTheFolderName")
    .max(255, "validation.documents.folderNameMustBeAtMost255"),
  description: z
    .string()
    .trim()
    .max(2000, "validation.documents.descriptionMustBeAtMost2000Characters"),
  icon: z.string(),
  accessLevel: z.enum(DOCUMENT_ACCESS_LEVELS),
  language: z.enum(DOCUMENT_LANGUAGES),
  sortOrder: sortOrderField,
  isActive: z.boolean(),
});

export type DocumentFolderFormValues = z.infer<typeof documentFolderSchema>;

export const DOCUMENT_FOLDER_FIELD_MAP: Record<string, Path<DocumentFolderFormValues>> = {
  ParentId: "parentId",
  Name: "name",
  Description: "description",
  Icon: "icon",
  AccessLevel: "accessLevel",
  Language: "language",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toDocumentFolderFormValues = (
  record: DocumentFolderTreeNode | null,
): DocumentFolderFormValues => ({
  parentId: record?.parentId != null ? String(record.parentId) : NONE_OPTION,
  name: record?.name ?? "",
  description: record?.description ?? "",
  // Giữ nguyên tên icon BE đang lưu (kể cả tên FE chưa vẽ được) để không ghi đè khi sửa.
  icon: record?.icon || NONE_OPTION,
  accessLevel: record?.accessLevel ?? "ALL",
  language: record?.language ?? "NONE",
  sortOrder: String(record?.sortOrder ?? 0),
  isActive: record?.isActive ?? true,
});

export const toDocumentFolderWrite = (values: DocumentFolderFormValues): DocumentFolderWrite => ({
  parentId: values.parentId === NONE_OPTION ? null : Number(values.parentId),
  name: values.name.trim(),
  description: values.description.trim() || null,
  icon: values.icon === NONE_OPTION ? null : values.icon,
  accessLevel: values.accessLevel,
  language: values.language,
  sortOrder: Number(values.sortOrder),
  isActive: values.isActive,
});
