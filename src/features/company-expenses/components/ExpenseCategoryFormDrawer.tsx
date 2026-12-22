"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Tags, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  InputField,
  Skeleton,
  SwitchField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  companyExpenseCategoryQueries,
  refreshCompanyExpenseCategories,
} from "../queries/company-expense-category.queries";
import {
  COMPANY_EXPENSE_CATEGORY_FORM_DEFAULTS,
  COMPANY_EXPENSE_CATEGORY_FORM_FIELD_MAP,
  companyExpenseCategorySchema,
  toCompanyExpenseCategoryFormValues,
  toCompanyExpenseCategoryUpsert,
  type CompanyExpenseCategoryFormValues,
} from "../schemas/company-expense-category.schema";
import {
  createCompanyExpenseCategory,
  updateCompanyExpenseCategory,
} from "../services/company-expense-category.service";
import type { CompanyExpenseCategory } from "../types/company-expense.type";

const FORM_ID = "company-expense-category-form";

export interface ExpenseCategoryFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: CompanyExpenseCategory | null;
  onSaved?: () => void;
}

const ExpenseCategoryFormBody = ({
  record,
  canEdit,
  onClose,
  onSaved,
  onPendingChange,
}: {
  record: CompanyExpenseCategory | null;
  canEdit: boolean;
  onClose: () => void;
  onSaved?: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("companyExpenses.categories");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();
  const detail = useQuery({
    ...companyExpenseCategoryQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("CompanyExpenseCategory.Read"),
  });
  const source = detail.data ?? record;

  const form = useForm<CompanyExpenseCategoryFormValues>({
    resolver: zodResolver(companyExpenseCategorySchema),
    disabled: !canEdit,
    defaultValues: source
      ? toCompanyExpenseCategoryFormValues(source)
      : COMPANY_EXPENSE_CATEGORY_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (detail.data) {
      form.reset(toCompanyExpenseCategoryFormValues(detail.data), { keepDirtyValues: true });
    }
  }, [detail.data, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateCompanyExpenseCategory(record.id, toCompanyExpenseCategoryUpsert(values))
        : createCompanyExpenseCategory(toCompanyExpenseCategoryUpsert(values)),
    fieldMapping: COMPANY_EXPENSE_CATEGORY_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshCompanyExpenseCategories(queryClient);
      onSaved?.();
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
        {Boolean(isEdit && detail.isPending && detail.fetchStatus === "fetching") && (
          <Skeleton className="h-1 w-full rounded-full" />
        )}
        <InputField<CompanyExpenseCategoryFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.name")}
          required
        />
        <InputField<CompanyExpenseCategoryFormValues>
          name="sortOrder"
          tooltip={tTip("catalog.sortOrder")}
          label={t("fields.sortOrder")}
          placeholder="0"
        />
        <SwitchField<CompanyExpenseCategoryFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.isActive")}
        />
      </form>
    </FormProvider>
  );
};

export const ExpenseCategoryFormDrawer = ({
  open,
  onOpenChange,
  record,
  onSaved,
}: ExpenseCategoryFormDrawerProps) => {
  const t = useTranslations("companyExpenses.categories");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  const canEdit = isEdit
    ? can("CompanyExpenseCategory.Update")
    : can("CompanyExpenseCategory.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? undefined : t("createDescription")}
      icon={<Tags className="size-4" />}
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
        <ExpenseCategoryFormBody
          key={record?.id ?? "create"}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
