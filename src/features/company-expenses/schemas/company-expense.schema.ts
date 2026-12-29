import type { Path } from "react-hook-form";
import { z } from "zod";
import type {
  CompanyExpenseRecord,
  CompanyExpenseUpsertPayload,
} from "../types/company-expense.type";

const NULL_CHAR = /\0/;
const MAX_AMOUNT_DIGITS = /^\d{1,17}(\.\d{1,2})?$/;

export const companyExpenseSchema = z
  .object({
    periodType: z.enum(["MONTH", "YEAR"]),
    year: z.string().min(1, "validation.companyExpenses.selectAYear"),
    month: z.string(),
    categoryId: z.string().min(1, "validation.companyExpenses.selectAnExpenseGroup"),
    categoryCode: z.string(),
    amount: z
      .string()
      .trim()
      .refine(
        (v) => v === "" || MAX_AMOUNT_DIGITS.test(v),
        "validation.companyExpenses.invalidAmountMustBe0OrMore",
      ),
    notes: z
      .string()
      .trim()
      .max(2000, "validation.companyExpenses.noteMustBeAtMost2000")
      .refine(
        (v) => !NULL_CHAR.test(v),
        "validation.companyExpenses.theNoteContainsInvalidCharacters",
      ),
  })
  .superRefine((v, ctx) => {
    if (v.periodType === "MONTH" && !v.month) {
      ctx.addIssue({
        code: "custom",
        path: ["month"],
        message: "validation.companyExpenses.selectAMonth",
      });
    }
    if (v.categoryCode === "OTHER" && Number(v.amount || 0) > 0 && !v.notes) {
      ctx.addIssue({
        code: "custom",
        path: ["notes"],
        message: "validation.companyExpenses.anOtherGroupWithAnAmountRequires",
      });
    }
  });

export type CompanyExpenseFormValues = z.infer<typeof companyExpenseSchema>;

export const COMPANY_EXPENSE_FORM_DEFAULTS: CompanyExpenseFormValues = {
  periodType: "MONTH",
  year: String(new Date().getFullYear()),
  month: String(new Date().getMonth() + 1),
  categoryId: "",
  categoryCode: "",
  amount: "",
  notes: "",
};

export const COMPANY_EXPENSE_FORM_FIELD_MAP: Record<string, Path<CompanyExpenseFormValues>> = {
  PeriodType: "periodType",
  PeriodStart: "year",
  CategoryId: "categoryId",
  Amount: "amount",
  Notes: "notes",
};

export const toCompanyExpenseFormValues = (
  record: CompanyExpenseRecord,
): CompanyExpenseFormValues => {
  const [year, month] = record.periodStart.split("-");
  return {
    periodType: record.periodType,
    year,
    month: record.periodType === "MONTH" ? String(Number(month)) : "",
    categoryId: String(record.categoryId),
    categoryCode: record.categoryCode,
    amount: record.amount === null ? "" : record.amount.replace(/\.0+$/, ""),
    notes: record.notes ?? "",
  };
};

/** Ô trống gửi `null` (xoá số tiền/ghi chú); `0` giữ nguyên để xác nhận "không phát sinh". */
export const toCompanyExpenseUpsert = (
  values: CompanyExpenseFormValues,
): CompanyExpenseUpsertPayload => {
  const isMonth = values.periodType === "MONTH";
  const month = isMonth ? values.month.padStart(2, "0") : "01";
  return {
    periodType: values.periodType,
    periodStart: `${values.year.padStart(4, "0")}-${month}-01`,
    categoryId: Number(values.categoryId),
    amount: values.amount === "" ? null : Number(values.amount),
    notes: values.notes || null,
  };
};
