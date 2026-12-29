import type { Path } from "react-hook-form";
import { z } from "zod";
import type { ResourceRole, ResourceRoleUpsertPayload } from "../types/resource-role.type";

/** `numeric(19,2)` của BE. */
const MAX_UNIT_COST = 99_999_999_999_999_999;
const DEFAULT_CURRENCY = "VND";

export const resourceRoleSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.resourceRoles.enterTheRoleName")
    .max(200, "validation.resourceRoles.roleNameMustBeAtMost200"),
  /** Chuỗi số tiền gốc của `MoneyField` (`"200000000"`). */
  defaultUnitCost: z
    .string()
    .trim()
    .min(1, "validation.resourceRoles.enterTheDefaultCost")
    .refine((value) => Number(value) >= 0, "validation.resourceRoles.costCannotBeNegative")
    .refine(
      (value) => Number(value) <= MAX_UNIT_COST,
      "validation.resourceRoles.theCostExceedsTheAllowedLimit",
    ),
  currency: z.string(),
  description: z
    .string()
    .trim()
    .max(500, "validation.resourceRoles.descriptionMustBeAtMost500Characters"),
  sortOrder: z
    .number({ error: "validation.resourceRoles.orderMustBeAWholeNumber" })
    .int("validation.resourceRoles.orderMustBeAWholeNumber")
    .min(0, "validation.resourceRoles.orderCannotBeNegative"),
  isActive: z.boolean(),
});

export type ResourceRoleFormValues = z.infer<typeof resourceRoleSchema>;

export const RESOURCE_ROLE_FORM_DEFAULTS: ResourceRoleFormValues = {
  name: "",
  defaultUnitCost: "",
  currency: DEFAULT_CURRENCY,
  description: "",
  sortOrder: 0,
  isActive: true,
};

export const RESOURCE_ROLE_FORM_FIELD_MAP: Record<string, Path<ResourceRoleFormValues>> = {
  Name: "name",
  DefaultUnitCost: "defaultUnitCost",
  Currency: "currency",
  Description: "description",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toResourceRoleFormValues = (record: ResourceRole): ResourceRoleFormValues => ({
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
  name: values.name.trim(),
  defaultUnitCost: Number(values.defaultUnitCost),
  currency: values.currency || DEFAULT_CURRENCY,
  description: values.description.trim() || null,
  sortOrder: values.sortOrder,
  isActive: values.isActive,
});
