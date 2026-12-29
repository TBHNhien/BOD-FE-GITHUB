"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { FileText, Paperclip, Save, Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  FormDrawer,
  InputField,
  SelectField,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { uniqueSuffix } from "@/shared/utils/autofill.utils";
import { formatFileSize } from "@/shared/utils/download.utils";
import { documentLibraryKeys } from "../queries/document-library.queries";
import {
  DOCUMENT_FIELD_MAP,
  DOCUMENT_FILE_ACCEPT,
  documentSchema,
  toDocumentFormData,
  toDocumentFormValues,
  type DocumentFormValues,
} from "../schemas/document-library.schema";
import { createDocument, updateDocument } from "../services/document-library.service";
import type { CompanyDocument, DocumentAccessLevel } from "../types/document-library.type";
import type { FlatFolder } from "../utils/document-library.utils";
import { folderOptionLabel } from "../utils/document-library.utils";
import { tm } from "@/shared/utils/message.utils";

const FORM_ID = "document-library-form";

interface FormBodyProps {
  record: CompanyDocument | null;
  folders: readonly FlatFolder[];
  accessLevels: readonly DocumentAccessLevel[];
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}

const DocumentFormBody = ({
  record,
  folders,
  accessLevels,
  onClose,
  onPendingChange,
}: FormBodyProps) => {
  const t = useTranslations("documents.manage");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const fileRef = useRef<HTMLInputElement>(null);
  const isEdit = record !== null;
  // File của tài liệu SharePoint do SharePoint quản lý: chỉ sửa được thông tin nội bộ (§4.2e).
  const canPickFile = record?.source !== "SHAREPOINT";

  const folderOptions = folders.map((folder) => ({
    value: String(folder.node.id),
    label: folderOptionLabel(folder),
  }));

  const form = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema(!isEdit)),
    defaultValues: toDocumentFormValues(record),
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toDocumentFormData(values);
      return isEdit ? updateDocument(record.id, payload) : createDocument(payload);
    },
    fieldMapping: DOCUMENT_FIELD_MAP,
    successMessage: isEdit ? t("documents.updatedSuccess") : t("documents.createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: documentLibraryKeys.all });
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
        {ENV.IS_LOCAL && !isEdit && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Sparkles className="size-4" />}
            onClick={() => {
              const suffix = uniqueSuffix();
              form.reset({
                ...form.getValues(),
                folderId: folderOptions[0]?.value ?? "",
                title: `Tài liệu thử ${suffix}`,
                summary: "Tài liệu mẫu tạo từ nút điền nhanh.",
                file: new File([`Tài liệu thử ${suffix}\n`], `tai-lieu-thu-${suffix}.txt`, {
                  type: "text/plain",
                }),
              });
            }}
          >
            {tCommon("autofill")}
          </AppButton>
        )}

        <SelectField<DocumentFormValues>
          name="folderId"
          label={t("fields.folder")}
          options={folderOptions}
          placeholder={t("placeholders.folder")}
          required
        />
        <InputField<DocumentFormValues>
          name="title"
          label={t("fields.title")}
          placeholder={t("placeholders.title")}
          required
        />
        <TextareaField<DocumentFormValues>
          name="summary"
          label={t("fields.summary")}
          placeholder={t("placeholders.summary")}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField<DocumentFormValues>
            name="accessLevel"
            tooltip={tTip("document.accessLevel")}
            label={t("fields.accessLevel")}
            options={accessLevels.map((level) => ({
              value: level,
              label: t(`accessLevel.${level}`),
            }))}
            required
          />
          <InputField<DocumentFormValues>
            name="sortOrder"
            tooltip={tTip("catalog.sortOrder")}
            placeholder={tPh("sortOrder")}
            label={t("fields.sortOrder")}
            inputMode="numeric"
          />
        </div>
        <SwitchField<DocumentFormValues>
          name="allowAiRead"
          tooltip={tTip("product.allowAiRead")}
          label={t("fields.allowAiRead")}
        />
        <SwitchField<DocumentFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.documentActive")}
        />

        {!canPickFile && (
          <p className="text-muted-foreground flex items-start gap-2 text-xs">
            <FileText aria-hidden className="mt-0.5 size-3.5 shrink-0" />
            <span className="break-all">
              {t("hints.sharePointFile", { name: record?.fileName ?? "" })}
            </span>
          </p>
        )}

        {canPickFile && (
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
                  accept={DOCUMENT_FILE_ACCEPT}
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
                        size: formatFileSize(record.fileSize),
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
        )}
      </form>
    </FormProvider>
  );
};

export interface DocumentFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: CompanyDocument | null;
  folders: readonly FlatFolder[];
  accessLevels: readonly DocumentAccessLevel[];
}

export const DocumentFormDrawer = ({
  open,
  onOpenChange,
  record,
  folders,
  accessLevels,
}: DocumentFormDrawerProps) => {
  const t = useTranslations("documents.manage");
  const tCommon = useTranslations("common");
  const [isPending, setPending] = useState(false);
  const isEdit = record !== null;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("documents.editTitle") : t("documents.createTitle")}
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
        <DocumentFormBody
          key={record?.id ?? "create"}
          record={record}
          folders={folders}
          accessLevels={accessLevels}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
