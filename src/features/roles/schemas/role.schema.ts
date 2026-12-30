import { roleScopedPermissions } from "@/shared/config/user-ai-permissions";
import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  RoleCreatePayload,
  RoleDetail,
  RoleUpdatePayload,
  RolePolicyCatalogItem,
} from "../types/role.type";

const NULL_CHAR = /\0/;

export const roleSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.roles.enterTheVietnameseName")
    .max(64, "validation.roles.vietnameseNameMustBeAtMost64")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.companyExpenses.theNameContainsInvalidCharacters",
    ),
  nameEn: z
    .string()
    .trim()
    .min(1, "validation.roles.enterTheEnglishName")
    .max(64, "validation.roles.englishNameMustBeAtMost64")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.companyExpenses.theNameContainsInvalidCharacters",
    ),
  description: z
    .string()
    .trim()
    .max(255, "validation.roles.descriptionMustBeAtMost255Characters")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.industries.theDescriptionContainsInvalidCharacters",
    ),
  isActive: z.boolean(),
  selectedPolicyIds: z.array(z.number().int().positive()),
});

export type RoleFormValues = z.infer<typeof roleSchema>;

export const ROLE_FORM_DEFAULTS: RoleFormValues = {
  name: "",
  nameEn: "",
  description: "",
  isActive: true,
  selectedPolicyIds: [],
};

export const ROLE_FORM_FIELD_MAP: Record<string, Path<RoleFormValues>> = {
  Name: "name",
  NameEn: "nameEn",
  Description: "description",
  IsActive: "isActive",
  SelectedPolicyIds: "selectedPolicyIds",
};

export const toRoleFormValues = (
  record: RoleDetail,
  selectedPolicyIds: number[],
): RoleFormValues => ({
  name: record.name,
  nameEn: record.nameEn,
  description: record.description ?? "",
  isActive: record.isActive,
  selectedPolicyIds,
});

const selectedRoleIds = (ids: number[], catalog: RolePolicyCatalogItem[]) => {
  const allowed = new Set(roleScopedPermissions(catalog).map((item) => item.id));
  return [...new Set(ids)].filter((id) => allowed.has(id));
};

export const toRoleCreatePayload = (
  values: RoleFormValues,
  catalog: RolePolicyCatalogItem[],
): RoleCreatePayload => ({
  name: values.name.trim(),
  nameEn: values.nameEn.trim(),
  description: values.description.trim() || null,
  selectedPolicyIds: selectedRoleIds(values.selectedPolicyIds, catalog),
});

export const toRoleUpdatePayload = (
  values: RoleFormValues,
  options: { includePolicies: boolean; catalog: RolePolicyCatalogItem[] },
): RoleUpdatePayload => {
  const payload: RoleUpdatePayload = {
    name: values.name.trim(),
    nameEn: values.nameEn.trim(),
    description: values.description.trim() || null,
    isActive: values.isActive,
  };
  if (options.includePolicies) {
    payload.selectedPolicyIds = selectedRoleIds(values.selectedPolicyIds, options.catalog);
  }
  return payload;
};
