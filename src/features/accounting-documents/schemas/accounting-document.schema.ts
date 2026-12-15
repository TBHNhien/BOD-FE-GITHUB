import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  AccountingDocument,
  AccountingDocumentCategory,
  AccountingDocumentCategoryWrite,
  AccountingDocumentStatus,
} from "../types/accounting-document.type";

export const ACCOUNTING_DOCUMENT_STATUSES = [
  "RECONCILING",
  "CLOSED",
] as const satisfies readonly AccountingDocumentStatus[];

/** BE chặn > 20 MB (`20 * 1024 * 1024`); FE chặn trước để khỏi tải lên rồi mới báo lỗi. */
export const MAX_FILE_BYTES = 20 * 1024 * 1024;

/** Đuôi file BE cho phép (khớp `AccountingDocumentFileValidation`). */
export const ACCOUNTING_FILE_EXTENSIONS = [
  ".pdf",
  ".doc",
  ".docx",
  ".xls",
  ".xlsx",
  ".png",
  ".jpg",
  ".jpeg",
] as const;

/** Giá trị cho `<input type="file" accept>`. */
export const ACCOUNTING_FILE_ACCEPT = ACCOUNTING_FILE_EXTENSIONS.join(",");

const isAllowedFileName = (name: string) => {
  const lower = name.toLowerCase();
  return ACCOUNTING_FILE_EXTENSIONS.some((ext) => lower.endsWith(ext));
};

/** `requireFile` = tạo mới (bắt buộc chọn file); sửa thì chỉ gửi khi chọn file thay thế. */
export const accountingDocumentSchema = (requireFile: boolean) =>
  z
    .object({
      categoryId: z.string().min(1, "Vui lòng chọn danh mục."),
      year: z
        .string()
        .trim()
        .refine((v) => /^\d{4}$/.test(v) && Number(v) >= 2000 && Number(v) <= 2100, {
          message: "Năm phải từ 2000 đến 2100.",
        }),
      title: z
        .string()
        .trim()
        .min(1, "Vui lòng nhập tên hồ sơ.")
        .max(250, "Tên hồ sơ tối đa 250 ký tự."),
      periodLabel: z.string().trim().max(100, "Nhãn kỳ tối đa 100 ký tự."),
      documentDate: z.string(),
      status: z.enum(ACCOUNTING_DOCUMENT_STATUSES),
      file: z.custom<File | null>((v) => v === null || v instanceof File),
    })
    .superRefine((v, ctx) => {
      if (!v.file) {
        if (requireFile)
          ctx.addIssue({ code: "custom", path: ["file"], message: "Vui lòng chọn file hồ sơ." });
        return;
      }
      if (!isAllowedFileName(v.file.name)) {
        ctx.addIssue({
          code: "custom",
          path: ["file"],
          message: "Chỉ nhận file .pdf, .doc, .docx, .xls, .xlsx, .png, .jpg, .jpeg.",
        });
      } else if (v.file.size <= 0 || v.file.size > MAX_FILE_BYTES) {
        ctx.addIssue({
          code: "custom",
          path: ["file"],
          message: "Dung lượng file phải lớn hơn 0 và không vượt quá 20 MB.",
        });
      }
    });

export type AccountingDocumentFormValues = z.infer<ReturnType<typeof accountingDocumentSchema>>;

export const ACCOUNTING_DOCUMENT_FIELD_MAP: Record<string, Path<AccountingDocumentFormValues>> = {
  CategoryId: "categoryId",
  Year: "year",
  Title: "title",
  PeriodLabel: "periodLabel",
  DocumentDate: "documentDate",
  Status: "status",
  File: "file",
};

export const toAccountingDocumentFormValues = (
  record: AccountingDocument | null,
  defaultYear: number,
): AccountingDocumentFormValues =>
  record
    ? {
        categoryId: String(record.categoryId),
        year: String(record.year),
        title: record.title,
        periodLabel: record.periodLabel ?? "",
        documentDate: record.documentDate,
        status: record.status,
        file: null,
      }
    : {
        categoryId: "",
        year: String(defaultYear),
        title: "",
        periodLabel: "",
        documentDate: "",
        status: "RECONCILING",
        file: null,
      };

/** `periodLabel` luôn gửi (rỗng = xoá nhãn khi sửa); `documentDate` bỏ trống thì BE lấy hôm nay / giữ ngày cũ. */
export const toAccountingDocumentFormData = (
  values: AccountingDocumentFormValues,
  /** Chỉ khi tạo tài liệu con; PUT không nhận `parentDocumentId`. */
  parentDocumentId?: number,
): FormData => {
  const data = new FormData();
  if (parentDocumentId !== undefined) data.append("parentDocumentId", String(parentDocumentId));
  data.append("categoryId", values.categoryId);
  data.append("year", values.year.trim());
  data.append("title", values.title.trim());
  data.append("periodLabel", values.periodLabel.trim());
  if (values.documentDate) data.append("documentDate", values.documentDate);
  data.append("status", values.status);
  if (values.file) data.append("file", values.file, values.file.name);
  return data;
};

/* ── Danh mục ── */

export const accountingCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên danh mục.")
    .max(200, "Tên danh mục tối đa 200 ký tự."),
  sortOrder: z
    .string()
    .trim()
    .refine((v) => /^\d{1,6}$/.test(v), "Thứ tự phải là số nguyên từ 0."),
  isActive: z.boolean(),
});

export type AccountingCategoryFormValues = z.infer<typeof accountingCategorySchema>;

export const ACCOUNTING_CATEGORY_FIELD_MAP: Record<string, Path<AccountingCategoryFormValues>> = {
  Name: "name",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toAccountingCategoryFormValues = (
  record: AccountingDocumentCategory | null,
  nextSortOrder: number,
): AccountingCategoryFormValues => ({
  name: record?.name ?? "",
  sortOrder: String(record?.sortOrder ?? nextSortOrder),
  isActive: record?.isActive ?? true,
});

export const toAccountingCategoryWrite = (
  values: AccountingCategoryFormValues,
): AccountingDocumentCategoryWrite => ({
  name: values.name.trim(),
  sortOrder: Number(values.sortOrder),
  isActive: values.isActive,
});
