import type { Path } from "react-hook-form";
import { z } from "zod";
import type { IndustryRecord, IndustryUpsertPayload } from "../types/industry.type";

const NULL_CHAR = /\0/;

export const industrySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.industries.enterTheIndustryName")
    .max(200, "validation.industries.industryNameMustBeAtMost200")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.companyExpenses.theNameContainsInvalidCharacters",
    ),
  description: z
    .string()
    .trim()
    .max(2000, "validation.industries.descriptionMustBeAtMost2000")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.industries.theDescriptionContainsInvalidCharacters",
    ),
  isActive: z.boolean(),
});

export type IndustryFormValues = z.infer<typeof industrySchema>;

export const INDUSTRY_FORM_DEFAULTS: IndustryFormValues = {
  name: "",
  description: "",
  isActive: true,
};

export const INDUSTRY_FORM_FIELD_MAP: Record<string, Path<IndustryFormValues>> = {
  Name: "name",
  Description: "description",
  IsActive: "isActive",
};

export const toIndustryFormValues = (record: IndustryRecord): IndustryFormValues => ({
  name: record.name,
  description: record.description ?? "",
  isActive: record.isActive,
});

/** `code` do BE sinh / bất biến — không có trên form, không gửi lên. */
export const toIndustryUpsert = (values: IndustryFormValues): IndustryUpsertPayload => ({
  name: values.name.trim(),
  description: values.description.trim() || null,
  isActive: values.isActive,
});
