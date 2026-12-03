import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  CompanyExpenseCategory,
  CompanyExpenseCategoryUpsertPayload,
} from "../types/company-expense.type";

const NULL_CHAR = /\0/;

export const companyExpenseCategorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Vui lòng nhập tên nhóm chi phí.")
    .max(200, "Tên nhóm tối đa 200 ký tự.")
    .refine((value) => !NULL_CHAR.test(value), "Tên chứa ký tự không hợp lệ."),
  sortOrder: z
    .string()
    .trim()
    .refine((value) => value === "" || /^\d+$/.test(value), "Thứ tự phải là số không âm.")
    .refine((value) => value === "" || Number(value) <= 2_147_483_647, "Thứ tự quá lớn."),
  isActive: z.boolean(),
});

export type CompanyExpenseCategoryFormValues = z.infer<typeof companyExpenseCategorySchema>;

export const COMPANY_EXPENSE_CATEGORY_FORM_DEFAULTS: CompanyExpenseCategoryFormValues = {
  name: "",
  sortOrder: "0",
  isActive: true,
};

export const COMPANY_EXPENSE_CATEGORY_FORM_FIELD_MAP: Record<
  string,
  Path<CompanyExpenseCategoryFormValues>
> = {
  Name: "name",
  SortOrder: "sortOrder",
  IsActive: "isActive",
};

export const toCompanyExpenseCategoryFormValues = (
  record: CompanyExpenseCategory,
): CompanyExpenseCategoryFormValues => ({
  name: record.name,
  sortOrder: String(record.sortOrder ?? 0),
  isActive: record.isActive,
});

export const toCompanyExpenseCategoryUpsert = (
  values: CompanyExpenseCategoryFormValues,
): CompanyExpenseCategoryUpsertPayload => ({
  name: values.name.trim(),
  sortOrder: values.sortOrder === "" ? 0 : Number(values.sortOrder),
  isActive: values.isActive,
});
