import type { Path } from "react-hook-form";
import { z } from "zod";
import type { IndustryRecord, IndustryUpsertPayload } from "../types/industry.type";

const NULL_CHAR = /\0/;

export const industrySchema = z.object({
  code: z
    .string()
    .trim()
    .max(100, "Mã lĩnh vực tối đa 100 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Mã chứa ký tự không hợp lệ."),
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên lĩnh vực.")
    .max(200, "Tên lĩnh vực tối đa 200 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  description: z
    .string()
    .trim()
    .max(2000, "Mô tả tối đa 2.000 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Mô tả chứa ký tự không hợp lệ."),
  isActive: z.boolean(),
});

export type IndustryFormValues = z.infer<typeof industrySchema>;

export const INDUSTRY_FORM_DEFAULTS: IndustryFormValues = {
  code: "",
  name: "",
  description: "",
  isActive: true,
};

export const INDUSTRY_FORM_FIELD_MAP: Record<string, Path<IndustryFormValues>> = {
  Code: "code",
  Name: "name",
  Description: "description",
  IsActive: "isActive",
};

export const toIndustryFormValues = (record: IndustryRecord): IndustryFormValues => ({
  code: record.code,
  name: record.name,
  description: record.description ?? "",
  isActive: record.isActive,
});

/** `code` do BE sinh / bất biến — không gửi trên create hay update. */
export const toIndustryUpsert = (values: IndustryFormValues): IndustryUpsertPayload => ({
  name: values.name.trim(),
  description: values.description.trim() || null,
  isActive: values.isActive,
});
