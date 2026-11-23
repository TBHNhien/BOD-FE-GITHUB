import type { Path } from "react-hook-form";
import { z } from "zod";
import type { RoleCreatePayload, RoleDetail, RoleUpdatePayload } from "../types/role.type";

const NULL_CHAR = /\0/;

export const roleSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập mã vai trò.")
    .max(20, "Mã vai trò tối đa 20 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Mã chứa ký tự không hợp lệ."),
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên tiếng Việt.")
    .max(64, "Tên tiếng Việt tối đa 64 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  nameEn: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên tiếng Anh.")
    .max(64, "Tên tiếng Anh tối đa 64 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  description: z
    .string()
    .trim()
    .max(255, "Mô tả tối đa 255 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Mô tả chứa ký tự không hợp lệ."),
  isActive: z.boolean(),
  selectedPolicyIds: z.array(z.number().int().positive()),
});

export type RoleFormValues = z.infer<typeof roleSchema>;

export const ROLE_FORM_DEFAULTS: RoleFormValues = {
  code: "",
  name: "",
  nameEn: "",
  description: "",
  isActive: true,
  selectedPolicyIds: [],
};

export const ROLE_FORM_FIELD_MAP: Record<string, Path<RoleFormValues>> = {
  Code: "code",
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
  code: record.code,
  name: record.name,
  nameEn: record.nameEn,
  description: record.description ?? "",
  isActive: record.isActive,
  selectedPolicyIds,
});

export const toRoleCreatePayload = (values: RoleFormValues): RoleCreatePayload => ({
  code: values.code.trim(),
  name: values.name.trim(),
  nameEn: values.nameEn.trim(),
  description: values.description.trim() || null,
  selectedPolicyIds: [...new Set(values.selectedPolicyIds)],
});

export const toRoleUpdatePayload = (
  values: RoleFormValues,
  options: { includePolicies: boolean },
): RoleUpdatePayload => {
  const payload: RoleUpdatePayload = {
    name: values.name.trim(),
    nameEn: values.nameEn.trim(),
    description: values.description.trim() || null,
    isActive: values.isActive,
  };
  if (options.includePolicies) {
    payload.selectedPolicyIds = [...new Set(values.selectedPolicyIds)];
  }
  return payload;
};
