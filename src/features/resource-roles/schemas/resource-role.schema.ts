import type { Path } from "react-hook-form";
import { z } from "zod";
import type { ResourceRole, ResourceRoleUpsertPayload } from "../types/resource-role.type";

/** `numeric(19,2)` của BE. */
const MAX_UNIT_COST = 99_999_999_999_999_999;
const DEFAULT_CURRENCY = "VND";

export const resourceRoleSchema = z.object({
  code: z.string().trim().max(50, "Mã vai trò tối đa 50 ký tự."),
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên vai trò.")
    .max(200, "Tên vai trò tối đa 200 ký tự."),
  /** Chuỗi số tiền gốc của `MoneyField` (`"200000000"`). */
  defaultUnitCost: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập chi phí mặc định.")
    .refine((value) => Number(value) >= 0, "Chi phí không được âm.")
    .refine((value) => Number(value) <= MAX_UNIT_COST, "Chi phí vượt giới hạn cho phép."),
  currency: z.string(),
  description: z.string().trim().max(500, "Mô tả tối đa 500 ký tự."),
  sortOrder: z
    .number({ error: "Thứ tự phải là số nguyên." })
    .int("Thứ tự phải là số nguyên.")
    .min(0, "Thứ tự không được âm."),
  isActive: z.boolean(),
});

export type ResourceRoleFormValues = z.infer<typeof resourceRoleSchema>;

export const RESOURCE_ROLE_FORM_DEFAULTS: ResourceRoleFormValues = {
  code: "",
  name: "",
  defaultUnitCost: "",
  currency: DEFAULT_CURRENCY,
  description: "",
  sortOrder: 0,
  isActive: true,
};

export const RESOURCE_ROLE_FORM_FIELD_MAP: Record<string, Path<ResourceRoleFormValues>> = {
  Code: "code",
  Name: "name",
  DefaultUnitCost: "defaultUnitCost",
  Currency: "currency",
  Description: "description",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toResourceRoleFormValues = (record: ResourceRole): ResourceRoleFormValues => ({
  code: record.code,
  name: record.name,
  defaultUnitCost: String(record.defaultUnitCost ?? ""),
  currency: record.currency || DEFAULT_CURRENCY,
  description: record.description ?? "",
  sortOrder: record.sortOrder,
  isActive: record.isActive,
});

export const toResourceRoleUpsert = (
  values: ResourceRoleFormValues,
): ResourceRoleUpsertPayload => ({
  code: values.code.trim() || null,
  name: values.name.trim(),
  defaultUnitCost: Number(values.defaultUnitCost),
  currency: values.currency || DEFAULT_CURRENCY,
  description: values.description.trim() || null,
  sortOrder: values.sortOrder,
  isActive: values.isActive,
});
