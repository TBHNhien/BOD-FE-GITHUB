"use client";

import { useEffect, useRef, useState, type DragEvent } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { FileText, FolderUp, Paperclip, Save, Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Controller, FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  FormDrawer,
  InputField,
  ProgressBar,
  SelectField,
  SwitchField,
  TextareaField,
  toast,
} from "@/shared/components";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { uniqueSuffix } from "@/shared/utils/autofill.utils";
import { formatFileSize } from "@/shared/utils/download.utils";
import { cn } from "@/shared/utils/cn";
import { useBatchUpload, type BatchItem } from "../hooks/use-batch-upload";
import { documentLibraryKeys } from "../queries/document-library.queries";
import {
  DOCUMENT_FIELD_MAP,
  DOCUMENT_FILE_ACCEPT,
  documentSchema,
  NONE_OPTION,
  toDocumentFormValues,
  type DocumentFormValues,
} from "../schemas/document-library.schema";
import { saveDocument } from "../services/document-library.service";
import type { CompanyDocument, DocumentAccessLevel } from "../types/document-library.type";
import type { FlatFolder } from "../utils/document-library.utils";
import { DOCUMENT_LANGUAGES, folderOptionLabel } from "../utils/document-library.utils";
import { filesFromDrop, filesFromInput, uploadIssueOf } from "../utils/upload-files.utils";
import { BatchUploadList } from "./BatchUploadList";
import { tm } from "@/shared/utils/message.utils";

const FORM_ID = "document-library-form";

interface FormBodyProps {
  record: CompanyDocument | null;
  /** Thư mục đang mở ở màn quản lý: chọn sẵn khi upload mới. */
  defaultFolderId: number | null;
  folders: readonly FlatFolder[];
  accessLevels: readonly DocumentAccessLevel[];
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}

const DocumentFormBody = ({
  record,
  defaultFolderId,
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
  const { can } = usePermissions();
  const canCreateFolder = can("DocumentFolder.Create");
  const fileRef = useRef<HTMLInputElement>(null);
  const directoryRef = useRef<HTMLInputElement>(null);
  const [isDragging, setDragging] = useState(false);
  const [filePercent, setFilePercent] = useState(0);
  const batch = useBatchUpload(folders);
  const isBatch = batch.items.length > 0;
  // Chỉ toàn thư mục thì đặt được ở gốc; file lẻ luôn phải nằm trong một thư mục.
  const canUseRoot = isBatch && batch.items.every((item) => item.folders.length > 0);
  const isEdit = record !== null;
  // File của tài liệu SharePoint do SharePoint quản lý: chỉ sửa được thông tin nội bộ (§4.2e).
  const canPickFile = record?.source !== "SHAREPOINT";

  const folderOptions = folders.map((folder) => ({
    value: String(folder.node.id),
    label: folderOptionLabel(folder),
  }));

  const form = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema(!isEdit)),
    defaultValues: {
      ...toDocumentFormValues(record),
      ...(!isEdit && defaultFolderId !== null && { folderId: String(defaultFolderId) }),
    },
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      setFilePercent(0);
      return saveDocument(values, record?.id ?? null, { onProgress: setFilePercent });
    },
    fieldMapping: DOCUMENT_FIELD_MAP,
    successMessage: isEdit ? t("documents.updatedSuccess") : t("documents.createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: documentLibraryKeys.all });
      onClose();
    },
  });

  const isUploading = batch.progress !== null;
  const isBusy = isPending || isUploading;
  useEffect(() => onPendingChange(isBusy), [isBusy, onPendingChange]);

  /** Một file lẻ thì nhập tên, mô tả như cũ; nhiều file hoặc có thư mục thì tải theo danh sách. */
  const applyItems = (next: BatchItem[]) => {
    const single = next.length === 1 && next[0].folders.length === 0 ? next[0].file : null;
    batch.setItems(single ? [] : next);
    form.setValue("file", single, { shouldValidate: single !== null });
    const allInFolders = !single && next.length > 0 && next.every((i) => i.folders.length > 0);
    if (!allInFolders && form.getValues("folderId") === NONE_OPTION) form.setValue("folderId", "");
  };

  const addItems = (picked: BatchItem[]) => {
    const allowed = canCreateFolder ? picked : picked.filter((item) => item.folders.length === 0);
    if (allowed.length < picked.length) toast.error(t("batch.noFolderPermission"));
    else if (picked.length === 0) toast.warning(t("batch.empty"));
    if (allowed.length === 0) return;
    const current = form.getValues("file");
    applyItems([...(current ? [{ file: current, folders: [] }] : batch.items), ...allowed]);
  };

  const submitBatch = async () => {
    if (!batch.items.some(({ file }) => uploadIssueOf(file) === null)) {
      toast.error(t("batch.nothingToUpload"));
      return;
    }
    if (!(await form.trigger(["folderId", "sortOrder"], { shouldFocus: true }))) return;
    const { uploaded, failed, stopped } = await batch.upload(form.getValues());
    if (stopped) toast.warning(t("batch.stopped", { count: uploaded }));
    else if (failed > 0) toast.warning(t("batch.partial", { count: uploaded, failed }));
    else {
      toast.success(t("batch.success", { count: uploaded }));
      onClose();
    }
  };

  const acceptsDrop = (event: DragEvent) =>
    !isEdit && !isBusy && event.dataTransfer.types.includes("Files");

  const handleDrop = async (event: DragEvent) => {
    // Luôn chặn: thả hụt lúc đang tải thì trình duyệt sẽ mở file và mất trang.
    event.preventDefault();
    setDragging(false);
    if (!acceptsDrop(event)) return;
    try {
      addItems(await filesFromDrop(event.dataTransfer));
    } catch {
      toast.error(t("batch.readFailed"));
    }
  };

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (isBatch) void submitBatch();
          else submitForm();
        }}
        onDragOver={(event) => {
          event.preventDefault();
          if (acceptsDrop(event)) setDragging(true);
        }}
        onDragLeave={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setDragging(false);
        }}
        onDrop={(event) => void handleDrop(event)}
        className="min-h-full space-y-5"
      >
        {ENV.IS_LOCAL && !isEdit && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Sparkles className="size-4" />}
            onClick={() => {
              const suffix = uniqueSuffix();
              batch.setItems([]);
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
          options={
            canUseRoot
              ? [{ value: NONE_OPTION, label: t("folders.noParent") }, ...folderOptions]
              : folderOptions
          }
          placeholder={t("placeholders.folder")}
          required
        />
        {!isBatch && (
          <>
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
          </>
        )}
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
          <SelectField<DocumentFormValues>
            name="language"
            tooltip={tTip("document.language")}
            label={t("fields.language")}
            options={DOCUMENT_LANGUAGES.map((language) => ({
              value: language,
              label: t(`language.${language}`),
            }))}
            required
          />
        </div>
        <InputField<DocumentFormValues>
          name="sortOrder"
          tooltip={tTip("catalog.sortOrder")}
          placeholder={tPh("sortOrder")}
          label={t("fields.sortOrder")}
          inputMode="numeric"
        />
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
              <div
                className={cn(
                  "space-y-2",
                  !isEdit && "border-border rounded-2xl border border-dashed p-4 transition-colors",
                  isDragging && "border-primary bg-primary/5",
                )}
              >
                <p className="text-foreground text-sm font-medium">
                  {t("fields.file")}
                  {!isEdit && <span className="text-destructive ml-0.5">*</span>}
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept={DOCUMENT_FILE_ACCEPT}
                  multiple={!isEdit}
                  className="sr-only"
                  tabIndex={-1}
                  aria-hidden
                  onChange={(event) => {
                    if (isEdit) field.onChange(event.target.files?.[0] ?? null);
                    else if (event.target.files?.length)
                      addItems(filesFromInput(event.target.files));
                    event.target.value = "";
                  }}
                />
                {!isEdit && canCreateFolder && (
                  <input
                    ref={directoryRef}
                    type="file"
                    // React chưa khai báo kiểu cho thuộc tính chọn cả thư mục.
                    {...{ webkitdirectory: "" }}
                    className="sr-only"
                    tabIndex={-1}
                    aria-hidden
                    onChange={(event) => {
                      if (event.target.files?.length) addItems(filesFromInput(event.target.files));
                      event.target.value = "";
                    }}
                  />
                )}
                {!isEdit && (
                  <p className="text-muted-foreground text-xs">
                    {canCreateFolder ? t("batch.dropHint") : t("batch.dropFilesHint")}
                  </p>
                )}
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
                {isPending && filePercent > 0 && (
                  <div className="space-y-1">
                    <p className="text-foreground text-xs font-medium">
                      {t("batch.sending", { percent: filePercent })}
                    </p>
                    <ProgressBar
                      value={filePercent}
                      className="h-1.5"
                      ariaLabel={isEdit ? t("documents.editTitle") : t("documents.createTitle")}
                    />
                  </div>
                )}
                {isBatch && (
                  <BatchUploadList
                    items={batch.items}
                    progress={batch.progress}
                    onRemove={(item) => applyItems(batch.items.filter((other) => other !== item))}
                  />
                )}
                <div className="flex flex-wrap gap-2">
                  <AppButton
                    type="button"
                    variant="outline"
                    disabled={isBusy}
                    leftIcon={<Paperclip className="size-4" />}
                    onClick={() => fileRef.current?.click()}
                  >
                    {isEdit ? t("replaceFile") : t("pickFile")}
                  </AppButton>
                  {!isEdit && canCreateFolder && (
                    <AppButton
                      type="button"
                      variant="outline"
                      disabled={isBusy}
                      leftIcon={<FolderUp className="size-4" />}
                      onClick={() => directoryRef.current?.click()}
                    >
                      {t("batch.pickFolder")}
                    </AppButton>
                  )}
                </div>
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
  defaultFolderId: number | null;
  folders: readonly FlatFolder[];
  accessLevels: readonly DocumentAccessLevel[];
}

export const DocumentFormDrawer = ({
  open,
  onOpenChange,
  record,
  defaultFolderId,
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
          defaultFolderId={defaultFolderId}
          folders={folders}
          accessLevels={accessLevels}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
