import type { Path } from "react-hook-form";
import { z } from "zod";
import type { SaasCategoryRecord, SaasCategoryWritePayload } from "../types/saas-category.type";

const NULL_CHAR = /\0/;

export const saasCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên danh mục.")
    .max(200, "Tên danh mục tối đa 200 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  description: z
    .string()
    .trim()
    .max(500, "Mô tả tối đa 500 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Mô tả chứa ký tự không hợp lệ."),
  sortOrder: z
    .string()
    .trim()
    .refine((value) => /^\d+$/.test(value), "Thứ tự phải là số nguyên từ 0."),
  isActive: z.boolean(),
});

export type SaasCategoryFormValues = z.infer<typeof saasCategorySchema>;

export const SAAS_CATEGORY_FORM_DEFAULTS: SaasCategoryFormValues = {
  name: "",
  description: "",
  sortOrder: "0",
  isActive: true,
};

export const SAAS_CATEGORY_FORM_FIELD_MAP: Record<string, Path<SaasCategoryFormValues>> = {
  Name: "name",
  Description: "description",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toSaasCategoryFormValues = (record: SaasCategoryRecord): SaasCategoryFormValues => ({
  name: record.name,
  description: record.description ?? "",
  sortOrder: String(record.sortOrder),
  isActive: record.isActive,
});

export const toSaasCategoryWrite = (values: SaasCategoryFormValues): SaasCategoryWritePayload => ({
  name: values.name.trim(),
  description: values.description.trim() || null,
  sortOrder: Number(values.sortOrder),
  isActive: values.isActive,
});
