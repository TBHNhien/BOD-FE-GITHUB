import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  CreateOrgUnitPayload,
  OrgUnitItem,
  UpdateOrgUnitPayload,
} from "../types/org-chart.type";

const NULL_CHAR = /\0/;
const CODE_HAS_SPACE = /\s/;

export const orgUnitSchema = z.object({
  code: z
    .string()
    .trim()
    .max(50, "Mã đơn vị tối đa 50 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Mã chứa ký tự không hợp lệ.")
    .refine(
      (value) => value === "" || !CODE_HAS_SPACE.test(value),
      "Mã không được chứa khoảng trắng.",
    ),
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên đơn vị.")
    .max(200, "Tên đơn vị tối đa 200 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  nameEn: z
    .string()
    .trim()
    .max(200, "Tên tiếng Anh tối đa 200 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên tiếng Anh chứa ký tự không hợp lệ."),
  parentId: z.string(),
  headcount: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\d+$/.test(value), "Số nhân sự phải là số không âm.")
    .refine((value) => value === "" || Number(value) <= 1_000_000, "Số nhân sự quá lớn."),
  displayOrder: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\d+$/.test(value), "Thứ tự phải là số không âm.")
    .refine((value) => value === "" || Number(value) <= 2_147_483_647, "Thứ tự quá lớn."),
  isActive: z.boolean(),
});

export type OrgUnitFormValues = z.infer<typeof orgUnitSchema>;

export const ORG_UNIT_PARENT_ROOT = "__root__";

export const ORG_UNIT_FORM_DEFAULTS: OrgUnitFormValues = {
  code: "",
  name: "",
  nameEn: "",
  parentId: ORG_UNIT_PARENT_ROOT,
  headcount: "0",
  displayOrder: "0",
  isActive: true,
};

export const ORG_UNIT_FORM_FIELD_MAP: Record<string, Path<OrgUnitFormValues>> = {
  Code: "code",
  Name: "name",
  NameEn: "nameEn",
  ParentId: "parentId",
  Headcount: "headcount",
  DisplayOrder: "displayOrder",
  IsActive: "isActive",
};

export const toOrgUnitFormValues = (record: OrgUnitItem): OrgUnitFormValues => ({
  code: record.code,
  name: record.name,
  nameEn: record.nameEn ?? "",
  parentId: record.parentId === null ? ORG_UNIT_PARENT_ROOT : String(record.parentId),
  headcount: String(record.headcount ?? 0),
  displayOrder: String(record.displayOrder ?? 0),
  isActive: record.isActive,
});

const toParentId = (value: string): number | null =>
  value === "" || value === ORG_UNIT_PARENT_ROOT ? null : Number(value);

export const toCreateOrgUnitPayload = (values: OrgUnitFormValues): CreateOrgUnitPayload => ({
  code: values.code.trim() === "" ? null : values.code.trim().toUpperCase(),
  name: values.name.trim(),
  nameEn: values.nameEn.trim() === "" ? null : values.nameEn.trim(),
  parentId: toParentId(values.parentId),
  headcount: values.headcount === "" ? 0 : Number(values.headcount),
  displayOrder: values.displayOrder === "" ? 0 : Number(values.displayOrder),
  isActive: values.isActive,
});

export const toUpdateOrgUnitPayload = (values: OrgUnitFormValues): UpdateOrgUnitPayload => ({
  name: values.name.trim(),
  nameEn: values.nameEn.trim() === "" ? null : values.nameEn.trim(),
  parentId: toParentId(values.parentId),
  headcount: values.headcount === "" ? 0 : Number(values.headcount),
  displayOrder: values.displayOrder === "" ? 0 : Number(values.displayOrder),
  isActive: values.isActive,
});
