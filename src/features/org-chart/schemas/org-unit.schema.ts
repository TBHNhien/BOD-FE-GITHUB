import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  CreateOrgUnitPayload,
  OrgUnitItem,
  UpdateOrgUnitPayload,
} from "../types/org-chart.type";

const NULL_CHAR = /\0/;

export const orgUnitSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "validation.orgChart.enterTheUnitName")
    .max(200, "validation.orgChart.unitNameMustBeAtMost200")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.companyExpenses.theNameContainsInvalidCharacters",
    ),
  nameEn: z
    .string()
    .trim()
    .max(200, "validation.orgChart.englishNameMustBeAtMost200")
    .refine(
      (value) => !NULL_CHAR.test(value),
      "validation.orgChart.theEnglishNameContainsInvalidCharacters",
    ),
  parentId: z.string(),
  displayOrder: z
    .string()
    .trim()
    .refine(
      (value) => value === "" || /^\d+$/.test(value),
      "validation.companyExpenses.orderMustBeANonNegativeNumber",
    )
    .refine(
      (value) => value === "" || Number(value) <= 2_147_483_647,
      "validation.companyExpenses.orderIsTooLarge",
    ),
  isActive: z.boolean(),
});

export type OrgUnitFormValues = z.infer<typeof orgUnitSchema>;

export const ORG_UNIT_PARENT_ROOT = "__root__";

export const ORG_UNIT_FORM_DEFAULTS: OrgUnitFormValues = {
  name: "",
  nameEn: "",
  parentId: ORG_UNIT_PARENT_ROOT,
  displayOrder: "0",
  isActive: true,
};

export const ORG_UNIT_FORM_FIELD_MAP: Record<string, Path<OrgUnitFormValues>> = {
  Name: "name",
  NameEn: "nameEn",
  ParentId: "parentId",
  DisplayOrder: "displayOrder",
  IsActive: "isActive",
};

export const toOrgUnitFormValues = (record: OrgUnitItem): OrgUnitFormValues => ({
  name: record.name,
  nameEn: record.nameEn ?? "",
  parentId: record.parentId === null ? ORG_UNIT_PARENT_ROOT : String(record.parentId),
  displayOrder: String(record.displayOrder ?? 0),
  isActive: record.isActive,
});

const toParentId = (value: string): number | null =>
  value === "" || value === ORG_UNIT_PARENT_ROOT ? null : Number(value);

export const toCreateOrgUnitPayload = (values: OrgUnitFormValues): CreateOrgUnitPayload => ({
  name: values.name.trim(),
  nameEn: values.nameEn.trim() === "" ? null : values.nameEn.trim(),
  parentId: toParentId(values.parentId),
  headcount: 0,
  displayOrder: values.displayOrder === "" ? 0 : Number(values.displayOrder),
  isActive: values.isActive,
});

/** `headcount` = quân số đang lưu: PUT của BE ghi đè cả số này nên phải gửi lại nguyên, chỉ sửa ở Nhập Số Liệu. */
export const toUpdateOrgUnitPayload = (
  values: OrgUnitFormValues,
  headcount: number,
): UpdateOrgUnitPayload => ({
  name: values.name.trim(),
  nameEn: values.nameEn.trim() === "" ? null : values.nameEn.trim(),
  parentId: toParentId(values.parentId),
  headcount,
  displayOrder: values.displayOrder === "" ? 0 : Number(values.displayOrder),
  isActive: values.isActive,
});
