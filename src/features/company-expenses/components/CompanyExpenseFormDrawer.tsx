"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ReceiptText, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  MoneyField,
  SelectField,
  Skeleton,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { buildCompanyExpenseAutofillValues } from "../utils/company-expense.autofill";
import { EXPENSE_CATEGORIES, MONTHS, yearOptions } from "../constants/company-expense.constants";
import { companyExpenseQueries, refreshCompanyExpenses } from "../queries/company-expense.queries";
import {
  COMPANY_EXPENSE_FORM_DEFAULTS,
  COMPANY_EXPENSE_FORM_FIELD_MAP,
  companyExpenseSchema,
  toCompanyExpenseFormValues,
  toCompanyExpenseUpsert,
  type CompanyExpenseFormValues,
} from "../schemas/company-expense.schema";
import { createCompanyExpense, updateCompanyExpense } from "../services/company-expense.service";
import type { CompanyExpenseRecord } from "../types/company-expense.type";

const FORM_ID = "company-expense-form";

export interface CompanyExpenseFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Bản ghi đang sửa; `null` = thêm mới. */
  record: CompanyExpenseRecord | null;
}

const CompanyExpenseFormBody = ({
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  record: CompanyExpenseRecord | null;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("companyExpenses");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();
  const detail = useQuery({
    ...companyExpenseQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("CompanyExpense.Read"),
  });
  const source = detail.data ?? record;

  const form = useForm<CompanyExpenseFormValues>({
    resolver: zodResolver(companyExpenseSchema),
    disabled: !canEdit,
    defaultValues: source ? toCompanyExpenseFormValues(source) : COMPANY_EXPENSE_FORM_DEFAULTS,
  });
  const periodType = useWatch({ control: form.control, name: "periodType" });

  useEffect(() => {
    if (detail.data) {
      form.reset(toCompanyExpenseFormValues(detail.data), { keepDirtyValues: true });
    }
  }, [detail.data, form]);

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

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  if (isEdit && detail.isError && !record) {
    return <ErrorState error={detail.error} onRetry={() => void detail.refetch()} />;
  }

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (canEdit) submitForm();
        }}
        className="space-y-5"
      >
        {isEdit && detail.isPending && detail.fetchStatus === "fetching" && (
          <Skeleton className="h-1 w-full rounded-full" />
        )}
        {ENV.IS_LOCAL && !isEdit && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Zap className="text-warning size-4" />}
            onClick={() =>
              form.reset(buildCompanyExpenseAutofillValues(), { keepDefaultValues: false })
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )}
        <SelectField<CompanyExpenseFormValues>
          name="periodType"
          label={t("fields.periodType")}
          required
          options={[
            { value: "MONTH", label: t("periodType.MONTH") },
            { value: "YEAR", label: t("periodType.YEAR") },
          ]}
        />
        <div className="grid grid-cols-2 gap-4">
          <SelectField<CompanyExpenseFormValues>
            name="year"
            label={t("fields.year")}
            required
            options={yearOptions().map((y) => ({ value: y, label: y }))}
          />
          {periodType === "MONTH" && (
            <SelectField<CompanyExpenseFormValues>
              name="month"
              label={t("fields.month")}
              required
              options={MONTHS.map((m) => ({ value: m, label: t("monthOption", { month: m }) }))}
            />
          )}
        </div>
        <SelectField<CompanyExpenseFormValues>
          name="category"
          label={t("fields.category")}
          required
          options={EXPENSE_CATEGORIES.map((c) => ({ value: c, label: t(`category.${c}`) }))}
        />
        <MoneyField<CompanyExpenseFormValues>
          name="amount"
          label={t("fields.amount")}
          helperText={t("hints.amount")}
        />
        <TextareaField<CompanyExpenseFormValues>
          name="notes"
          label={t("fields.notes")}
          placeholder={t("placeholders.notes")}
          rows={4}
        />
      </form>
    </FormProvider>
  );
};

/** Thêm/sửa một khoản chi phí (nhóm × kỳ) trong drawer. */
export const CompanyExpenseFormDrawer = ({
  open,
  onOpenChange,
  record,
}: CompanyExpenseFormDrawerProps) => {
  const t = useTranslations("companyExpenses");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  const canEdit = isEdit ? can("CompanyExpense.Update") : can("CompanyExpense.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? t(`category.${record.category}`) : t("createDescription")}
      icon={<ReceiptText className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
          >
            {canEdit ? tCommon("cancel") : tCommon("close")}
          </AppButton>
          {canEdit && (
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              className="flex-1 sm:flex-none"
              leftIcon={<Save className="size-4" />}
            >
              {isEdit ? tCommon("save") : tCommon("createSubmit")}
            </AppButton>
          )}
        </>
      }
    >
      {open && (
        <CompanyExpenseFormBody
          key={record?.id ?? "create"}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
