"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { FolderTree, Save, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, FormDrawer, InputField, SwitchField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { refreshAccountingDocuments } from "../queries/accounting-document.queries";
import {
  ACCOUNTING_CATEGORY_FIELD_MAP,
  accountingCategorySchema,
  toAccountingCategoryFormValues,
  toAccountingCategoryWrite,
  type AccountingCategoryFormValues,
} from "../schemas/accounting-document.schema";
import {
  createAccountingDocumentCategory,
  updateAccountingDocumentCategory,
} from "../services/accounting-document.service";
import type { AccountingDocumentCategory } from "../types/accounting-document.type";
import { tm } from "@/shared/utils/message.utils";

const FORM_ID = "accounting-category-form";

const SAMPLE_NAMES = [
  "labels.accountingDocuments.auditReport",
  "labels.accountingDocuments.bankDocuments",
  "labels.accountingDocuments.inputInvoices",
] as const;

const CategoryFormBody = ({
  record,
  nextSortOrder,
  onClose,
  onPendingChange,
}: {
  record: AccountingDocumentCategory | null;
  nextSortOrder: number;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("accountingDocuments.categories");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<AccountingCategoryFormValues>({
    resolver: zodResolver(accountingCategorySchema),
    defaultValues: toAccountingCategoryFormValues(record, nextSortOrder),
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateAccountingDocumentCategory(record.id, toAccountingCategoryWrite(values))
        : createAccountingDocumentCategory(toAccountingCategoryWrite(values)),
    fieldMapping: ACCOUNTING_CATEGORY_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshAccountingDocuments(queryClient);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          submitForm();
        }}
        className="space-y-5"
      >
        {/* Hiện ở mọi môi trường theo yêu cầu 07/12/2026 (ngoại lệ của quy tắc autofill chỉ Local). */}
        {!isEdit && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Sparkles className="size-4" />}
            onClick={() =>
              form.reset({
                name: tm(SAMPLE_NAMES[randomInt(0, SAMPLE_NAMES.length - 1)] ?? SAMPLE_NAMES[0]),
                sortOrder: String(nextSortOrder),
                isActive: true,
              })
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )}
        <InputField<AccountingCategoryFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.name")}
          required
        />
        <InputField<AccountingCategoryFormValues>
          name="sortOrder"
          tooltip={tTip("accounting.categorySortOrder")}
          placeholder={tPh("sortOrder")}
          label={t("fields.sortOrder")}
          inputMode="numeric"
        />
        <SwitchField<AccountingCategoryFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.isActive")}
        />
      </form>
    </FormProvider>
  );
};

export const AccountingCategoryFormDrawer = ({
  open,
  onOpenChange,
  record,
  nextSortOrder,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: AccountingDocumentCategory | null;
  nextSortOrder: number;
}) => {
  const t = useTranslations("accountingDocuments.categories");
  const tCommon = useTranslations("common");
  const [isPending, setPending] = useState(false);
  const isEdit = record !== null;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      icon={<FolderTree className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
          >
            {tCommon("cancel")}
          </AppButton>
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
        </>
      }
    >
      {open && (
        <CategoryFormBody
          key={record?.id ?? "create"}
          record={record}
          nextSortOrder={nextSortOrder}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
