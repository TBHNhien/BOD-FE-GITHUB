"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, Paperclip, Save, Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  SelectField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatFileSize } from "@/shared/utils/download.utils";
import {
  accountingDocumentQueries,
  refreshAccountingDocuments,
} from "../queries/accounting-document.queries";
import {
  ACCOUNTING_FILE_ACCEPT,
  ACCOUNTING_DOCUMENT_FIELD_MAP,
  ACCOUNTING_DOCUMENT_STATUSES,
  accountingDocumentSchema,
  toAccountingDocumentFormData,
  toAccountingDocumentFormValues,
  type AccountingDocumentFormValues,
} from "../schemas/accounting-document.schema";
import {
  createAccountingDocument,
  updateAccountingDocument,
} from "../services/accounting-document.service";
import type { AccountingDocument } from "../types/accounting-document.type";
import { msg, tm } from "@/shared/utils/message.utils";
import { categoryLabel } from "../utils/category-label.utils";

const FORM_ID = "accounting-document-form";

/** PDF 1 trang hợp lệ (có chữ ký `%PDF-`) để nút Điền nhanh (Local) gửi được lên BE. */
const buildSamplePdf = (fileName: string): File =>
  new File(
    [
      "%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n" +
        "2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n" +
        "3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]>>endobj\n" +
        "trailer<</Root 1 0 R>>\n%%EOF\n",
    ],
    fileName,
    { type: "application/pdf" },
  );

interface FormBodyProps {
  record: AccountingDocument | null;
  /** Hồ sơ cha khi đang thêm tài liệu con (danh mục + năm lấy theo cha, danh mục khoá). */
  parent: AccountingDocument | null;
  defaultYear: number;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}

const AccountingDocumentFormBody = ({
  record,
  parent,
  defaultYear,
  onClose,
  onPendingChange,
}: FormBodyProps) => {
  const t = useTranslations("accountingDocuments");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = record !== null;

  // Danh mục đang dùng; khi sửa giữ được danh mục cũ dù đã tắt (BE cho phép giữ nguyên).
  const categoriesQuery = useQuery(accountingDocumentQueries.categories(true));
  const options = (categoriesQuery.data ?? []).map((c) => ({
    value: String(c.id),
    label: categoryLabel(c.name),
  }));
  const keptCategory = record ?? parent;
  if (keptCategory && !options.some((o) => o.value === String(keptCategory.categoryId))) {
    options.push({
      value: String(keptCategory.categoryId),
      label: categoryLabel(keptCategory.categoryName),
    });
  }

  const form = useForm<AccountingDocumentFormValues>({
    resolver: zodResolver(accountingDocumentSchema(!isEdit)),
    defaultValues: parent
      ? {
          ...toAccountingDocumentFormValues(null, parent.year),
          categoryId: String(parent.categoryId),
        }
      : toAccountingDocumentFormValues(record, defaultYear),
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toAccountingDocumentFormData(values, parent?.id);
      return isEdit
        ? updateAccountingDocument(record.id, payload)
        : createAccountingDocument(payload);
    },
    fieldMapping: ACCOUNTING_DOCUMENT_FIELD_MAP,
    successMessage: isEdit
      ? t("updatedSuccess")
      : t(parent ? "children.createdSuccess" : "createdSuccess"),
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
                ...form.getValues(),
                categoryId: parent ? String(parent.categoryId) : (options[0]?.value ?? ""),
                title: parent
                  ? tm(
                      msg("labels.accountingDocuments.firstQuarterReport", {
                        year: String(parent.year),
                      }),
                    )
                  : tm(
                      msg("labels.accountingDocuments.fourthQuarterReport", {
                        year: String(defaultYear),
                      }),
                    ),
                periodLabel: parent ? `Q1/${parent.year}` : `Q4/${defaultYear}`,
                documentDate: `${parent?.year ?? defaultYear}-12-02`,
                status: "RECONCILING",
                file: buildSamplePdf(`BCTC_Quy_4_${defaultYear}_Mebisoft.pdf`),
              })
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )}

        {parent && (
          <p className="text-muted-foreground bg-muted/50 rounded-xl px-3 py-2 text-xs">
            {t("children.parentLabel")}:{" "}
            <span className="text-foreground font-semibold wrap-break-word">{parent.title}</span>
          </p>
        )}
        <SelectField<AccountingDocumentFormValues>
          name="categoryId"
          tooltip={tTip("accounting.category")}
          label={t("fields.category")}
          disabled={Boolean(parent)}
          options={options}
          placeholder={t("placeholders.category")}
          required
        />
        <InputField<AccountingDocumentFormValues>
          name="title"
          label={t("fields.title")}
          placeholder={t("placeholders.title")}
          required
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField<AccountingDocumentFormValues>
            name="year"
            tooltip={tTip("accounting.year")}
            placeholder={tPh("year")}
            label={t("fields.year")}
            inputMode="numeric"
            required
          />
          <InputField<AccountingDocumentFormValues>
            name="periodLabel"
            tooltip={tTip("accounting.periodLabel")}
            label={t("fields.periodLabel")}
            placeholder={t("placeholders.periodLabel")}
          />
          <DatePickerField<AccountingDocumentFormValues>
            name="documentDate"
            tooltip={tTip("accounting.documentDate")}
            label={t("fields.documentDate")}
          />
          <SelectField<AccountingDocumentFormValues>
            name="status"
            tooltip={tTip("accounting.status")}
            label={t("fields.status")}
            options={ACCOUNTING_DOCUMENT_STATUSES.map((s) => ({
              value: s,
              label: t(`status.${s}`),
            }))}
            required
          />
        </div>

        <Controller
          control={form.control}
          name="file"
          render={({ field, fieldState }) => (
            <div className="space-y-2">
              <p className="text-foreground text-sm font-medium">
                {t("fields.file")}
                {!isEdit && <span className="text-destructive ml-0.5">*</span>}
              </p>
              <input
                ref={fileRef}
                type="file"
                accept={ACCOUNTING_FILE_ACCEPT}
                className="sr-only"
                tabIndex={-1}
                aria-hidden
                onChange={(event) => {
                  field.onChange(event.target.files?.[0] ?? null);
                  event.target.value = "";
                }}
              />
              {isEdit && !field.value && (
                <p className="text-muted-foreground flex items-start gap-2 text-xs">
                  <FileText aria-hidden className="mt-0.5 size-3.5 shrink-0" />
                  <span className="break-all">
                    {t("currentFile", {
                      name: record.fileName,
                      size: formatFileSize(record.fileSizeBytes),
                    })}
                  </span>
                </p>
              )}
              {Boolean(field.value) && (
                <div className="bg-muted/50 flex items-start justify-between gap-2 rounded-xl px-3 py-2 text-xs">
                  <span className="text-foreground break-all">
                    {field.value!.name} · {formatFileSize(field.value!.size)}
                  </span>
                  <AppButton
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={t("removeFile")}
                    onClick={() => field.onChange(null)}
                  >
                    <X className="size-3.5" />
                  </AppButton>
                </div>
              )}
              <AppButton
                type="button"
                variant="outline"
                leftIcon={<Paperclip className="size-4" />}
                onClick={() => fileRef.current?.click()}
              >
                {isEdit ? t("replaceFile") : t("pickFile")}
              </AppButton>
              <p className="text-muted-foreground text-xs">{t("hints.file")}</p>
              {Boolean(fieldState.error?.message) && (
                <p className="text-destructive text-xs font-medium">
                  {tm(fieldState.error!.message ?? "")}
                </p>
              )}
            </div>
          )}
        />
      </form>
    </FormProvider>
  );
};

export interface AccountingDocumentFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: AccountingDocument | null;
  /** Có giá trị = đang thêm tài liệu con (cấp 3) cho hồ sơ này. */
  parent?: AccountingDocument | null;
  defaultYear: number;
}

export const AccountingDocumentFormDrawer = ({
  open,
  onOpenChange,
  record,
  parent = null,
  defaultYear,
}: AccountingDocumentFormDrawerProps) => {
  const t = useTranslations("accountingDocuments");
  const tCommon = useTranslations("common");
  const [isPending, setPending] = useState(false);
  const isEdit = record !== null;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t(parent ? "children.createTitle" : "createTitle")}
      icon={<FileText className="size-4" />}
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
        <AccountingDocumentFormBody
          key={record?.id ?? (parent ? `child-${parent.id}` : "create")}
          record={record}
          parent={parent}
          defaultYear={defaultYear}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
