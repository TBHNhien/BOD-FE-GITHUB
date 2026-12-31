"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { FolderTree, Save, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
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
import { documentLibraryKeys } from "../queries/document-library.queries";
import {
  DOCUMENT_FOLDER_FIELD_MAP,
  NONE_OPTION,
  documentFolderSchema,
  toDocumentFolderFormValues,
  toDocumentFolderWrite,
  type DocumentFolderFormValues,
} from "../schemas/document-library.schema";
import { createDocumentFolder, updateDocumentFolder } from "../services/document-library.service";
import type { DocumentAccessLevel, DocumentFolderTreeNode } from "../types/document-library.type";
import {
  DOCUMENT_LANGUAGES,
  FOLDER_ICON_NAMES,
  flattenFolders,
  folderOptionLabel,
  type FlatFolder,
} from "../utils/document-library.utils";

const FORM_ID = "document-folder-form";

interface FormBodyProps {
  record: DocumentFolderTreeNode | null;
  /** Thư mục đang mở ở màn quản lý: chọn sẵn làm thư mục cha khi thêm mới. */
  defaultParentId: number | null;
  folders: readonly FlatFolder[];
  accessLevels: readonly DocumentAccessLevel[];
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}

const FolderFormBody = ({
  record,
  defaultParentId,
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
  const isEdit = record !== null;
  // Tên và vị trí của thư mục SharePoint do lần đồng bộ quyết định (§4.1e).
  const isSharePoint = record?.source === "SHAREPOINT";

  // Không cho chọn chính nó hoặc thư mục con của nó làm cha (BE trả 409 khi tạo vòng lặp).
  const blockedIds = new Set(record ? flattenFolders([record]).map((f) => f.node.id) : []);
  const parentOptions = [
    { value: NONE_OPTION, label: t("folders.noParent") },
    ...folders
      .filter((folder) => !blockedIds.has(folder.node.id))
      .map((folder) => ({ value: String(folder.node.id), label: folderOptionLabel(folder) })),
  ];

  const iconOptions = [
    { value: NONE_OPTION, label: t("icons.default") },
    ...FOLDER_ICON_NAMES.map((name) => ({ value: name, label: t(`icons.${name}`) })),
  ];
  if (record?.icon && !iconOptions.some((o) => o.value === record.icon)) {
    iconOptions.push({ value: record.icon, label: record.icon });
  }

  const form = useForm<DocumentFolderFormValues>({
    resolver: zodResolver(documentFolderSchema),
    defaultValues: {
      ...toDocumentFolderFormValues(record),
      ...(!isEdit && defaultParentId !== null && { parentId: String(defaultParentId) }),
    },
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateDocumentFolder(record.id, toDocumentFolderWrite(values))
        : createDocumentFolder(toDocumentFolderWrite(values)),
    fieldMapping: DOCUMENT_FOLDER_FIELD_MAP,
    successMessage: isEdit ? t("folders.updatedSuccess") : t("folders.createdSuccess"),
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
            onClick={() =>
              form.reset({
                ...form.getValues(),
                name: `Thư mục thử ${uniqueSuffix()}`,
                description: "Thư mục mẫu tạo từ nút điền nhanh.",
              })
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )}

        {isSharePoint && (
          <p className="text-muted-foreground text-xs">{t("hints.sharePointFolder")}</p>
        )}
        <InputField<DocumentFolderFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.folderName")}
          disabled={isSharePoint}
          required
        />
        <SelectField<DocumentFolderFormValues>
          name="parentId"
          tooltip={tTip("document.parentId")}
          label={t("fields.parent")}
          options={parentOptions}
          disabled={isSharePoint}
        />
        <TextareaField<DocumentFolderFormValues>
          name="description"
          label={t("fields.description")}
          placeholder={t("placeholders.description")}
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <SelectField<DocumentFolderFormValues>
            name="accessLevel"
            tooltip={tTip("document.folderAccessLevel")}
            label={t("fields.accessLevel")}
            options={accessLevels.map((level) => ({
              value: level,
              label: t(`accessLevel.${level}`),
            }))}
            required
          />
          <SelectField<DocumentFolderFormValues>
            name="language"
            tooltip={tTip("document.language")}
            label={t("fields.language")}
            options={DOCUMENT_LANGUAGES.map((language) => ({
              value: language,
              label: t(`language.${language}`),
            }))}
            required
          />
          <SelectField<DocumentFolderFormValues>
            name="icon"
            label={t("fields.icon")}
            options={iconOptions}
          />
          <InputField<DocumentFolderFormValues>
            name="sortOrder"
            tooltip={tTip("catalog.sortOrder")}
            placeholder={tPh("sortOrder")}
            label={t("fields.sortOrder")}
            inputMode="numeric"
          />
        </div>
        <SwitchField<DocumentFolderFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.folderActive")}
        />
      </form>
    </FormProvider>
  );
};

export interface DocumentFolderFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: DocumentFolderTreeNode | null;
  defaultParentId: number | null;
  folders: readonly FlatFolder[];
  accessLevels: readonly DocumentAccessLevel[];
}

export const DocumentFolderFormDrawer = ({
  open,
  onOpenChange,
  record,
  defaultParentId,
  folders,
  accessLevels,
}: DocumentFolderFormDrawerProps) => {
  const t = useTranslations("documents.manage");
  const tCommon = useTranslations("common");
  const [isPending, setPending] = useState(false);
  const isEdit = record !== null;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("folders.editTitle") : t("folders.createTitle")}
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
        <FolderFormBody
          key={record?.id ?? "create"}
          record={record}
          defaultParentId={defaultParentId}
          folders={folders}
          accessLevels={accessLevels}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
