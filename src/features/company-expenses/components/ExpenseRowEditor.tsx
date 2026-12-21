"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Check, X, Zap } from "lucide-react";
import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { AppButton, InputField, MoneyField, SelectField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { MONTHS, yearOptions } from "../constants/company-expense.constants";
import { refreshCompanyExpenses } from "../queries/company-expense.queries";
import {
  COMPANY_EXPENSE_FORM_DEFAULTS,
  COMPANY_EXPENSE_FORM_FIELD_MAP,
  companyExpenseSchema,
  toCompanyExpenseFormValues,
  toCompanyExpenseUpsert,
  type CompanyExpenseFormValues,
} from "../schemas/company-expense.schema";
import { createCompanyExpense, updateCompanyExpense } from "../services/company-expense.service";
import type { CompanyExpenseCategory, CompanyExpenseRecord } from "../types/company-expense.type";
import { buildCompanyExpenseAutofillValues } from "../utils/company-expense.autofill";

interface ExpenseRowEditorProps {
  record: CompanyExpenseRecord | null;
  categories: readonly CompanyExpenseCategory[];
  onClose: () => void;
}

/** Legacy dòng nhập đơn — giữ để compile; màn chính dùng lưới năm. */
export const ExpenseRowEditor = ({ record, categories, onClose }: ExpenseRowEditorProps) => {
  const t = useTranslations("companyExpenses");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<CompanyExpenseFormValues>({
    resolver: zodResolver(companyExpenseSchema),
    defaultValues: record ? toCompanyExpenseFormValues(record) : COMPANY_EXPENSE_FORM_DEFAULTS,
  });
  const periodType = useWatch({ control: form.control, name: "periodType" });
  const categoryId = useWatch({ control: form.control, name: "categoryId" });

  useEffect(() => {
    const match = categories.find((c) => String(c.id) === categoryId);
    form.setValue("categoryCode", match?.code ?? "", { shouldValidate: true });
  }, [categories, categoryId, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateCompanyExpense(record.id, toCompanyExpenseUpsert(values))
        : createCompanyExpense(toCompanyExpenseUpsert(values)),
    fieldMapping: COMPANY_EXPENSE_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshCompanyExpenses(queryClient);
      onClose();
    },
  });

  return (
    <FormProvider {...form}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          submitForm();
        }}
        className="bg-brand-soft/40 space-y-3 px-4 py-3"
      >
        <div className="grid grid-cols-2 items-start gap-3 md:grid-cols-[9rem_7rem_8.5rem_11rem_11rem_minmax(0,1fr)]">
          <SelectField<CompanyExpenseFormValues>
            name="periodType"
            tooltip={tTip("catalog.expensePeriodType")}
            label={t("fields.periodType")}
            required
            options={[
              { value: "MONTH", label: t("periodType.MONTH") },
              { value: "YEAR", label: t("periodType.YEAR") },
            ]}
          />
          <SelectField<CompanyExpenseFormValues>
            name="year"
            label={t("fields.year")}
            required
            options={yearOptions().map((y) => ({ value: y, label: y }))}
          />
          {periodType === "MONTH" ? (
            <SelectField<CompanyExpenseFormValues>
              name="month"
              label={t("fields.month")}
              required
              options={MONTHS.map((m) => ({ value: m, label: t("monthOption", { month: m }) }))}
            />
          ) : (
            <span aria-hidden className="hidden md:block" />
          )}
          <SelectField<CompanyExpenseFormValues>
            name="categoryId"
            label={t("fields.category")}
            required
            options={categories.map((c) => ({ value: String(c.id), label: c.name }))}
          />
          <MoneyField<CompanyExpenseFormValues>
            name="amount"
            placeholder={tPh("money")}
            label={t("fields.amount")}
          />
          <div className="col-span-2 md:col-span-1">
            <InputField<CompanyExpenseFormValues>
              name="notes"
              label={t("fields.notes")}
              placeholder={t("placeholders.notes")}
            />
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-end gap-2">
          {!isEdit && categories[0] ? (
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              className="mr-auto"
              disabled={isPending}
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => {
                const pick = categories[Math.floor(Math.random() * categories.length)]!;
                form.reset(
                  buildCompanyExpenseAutofillValues({
                    categoryId: pick.id,
                    categoryCode: pick.code,
                  }),
                  { keepDefaultValues: false },
                );
              }}
            >
              {tCommon("autofill")}
            </AppButton>
          ) : null}
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            disabled={isPending}
            leftIcon={<X className="size-4" />}
            onClick={onClose}
          >
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            size="sm"
            loading={isPending}
            leftIcon={<Check className="size-4" />}
          >
            {isEdit ? tCommon("save") : t("saveRow")}
          </AppButton>
        </div>
      </form>
    </FormProvider>
  );
};
