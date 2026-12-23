"use client";

import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Download, FileUp, Paperclip, Trash2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  InputField,
  SelectField,
  StatusBadge,
  toast,
  TruncatedText,
  useConfirm,
} from "@/shared/components";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useFormAction } from "@/shared/hooks/use-form-action";
import type { ApiResponse } from "@/shared/types/api.type";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatFileSize, saveBlobAsFile } from "@/shared/utils/download.utils";
import {
  DOCUMENT_UPLOAD_DEFAULTS,
  DOCUMENT_UPLOAD_FIELD_MAP,
  documentUploadSchema,
  type DocumentUploadFormValues,
} from "../schemas/project-dossier.schema";
import {
  attachDocumentFile,
  detachDocumentFile,
  downloadDocumentFile,
  uploadDocumentFiles,
} from "../services/project-dossier.service";
import type {
  AttachFileResult,
  DocumentFileAttachment,
  DocumentFileTarget,
} from "../types/project-dossier.type";
import { DOCUMENT_FILE_ROLE_LIST, fileSizeOf } from "../utils/project-dossier.utils";

/**
 * Danh sách tệp đính kèm của một chứng từ + biểu mẫu tải lên.
 * Tải lên rồi gắn tuần tự: `projectRevision` của kết quả upload làm `expectedProjectRevision`
 * cho tệp đầu tiên, `projectRevision` của mỗi lần gắn làm revision cho tệp kế tiếp.
 * Đặt NGOÀI thẻ `<form>` của chứng từ (có form riêng).
 */
export const ProjectDocumentFilesPanel = ({
  projectId,
  projectRevision,
  target,
  files,
  canAttach,
  canDetach,
  onChanged,
}: {
  projectId: string;
  projectRevision: number;
  target: DocumentFileTarget;
  files: readonly DocumentFileAttachment[];
  /** `Project.Update` và chứng từ chưa bị huỷ / vô hiệu. */
  canAttach: boolean;
  /** `Project.Update` và chứng từ còn là bản nháp. */
  canDetach: boolean;
  onChanged: () => Promise<unknown> | void;
}) => {
  const t = useTranslations("projects.dossier.files");
  const tPh = useTranslations("placeholders");
  const tTip = useTranslations("fieldTooltips");
  const { confirmDestructive } = useConfirm();
  const inputRef = useRef<HTMLInputElement>(null);
  const [selected, setSelected] = useState<File[]>([]);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const form = useForm<DocumentUploadFormValues>({
    resolver: zodResolver(documentUploadSchema),
    defaultValues: DOCUMENT_UPLOAD_DEFAULTS,
  });

  const roleOptions = DOCUMENT_FILE_ROLE_LIST.map((role) => ({
    value: role,
    label: t(`roles.${role}`),
  }));

  const { submitForm, isPending } = useFormAction({
    form,
    action: async (values): Promise<ApiResponse<AttachFileResult>> => {
      const upload = await uploadDocumentFiles(projectId, selected, projectRevision);
      if (!upload.result) {
        await onChanged();
        return { ...upload, data: {} };
      }

      let revision = upload.data.projectRevision;
      let last: ApiResponse<AttachFileResult> = { ...upload, data: {} };
      for (const uploaded of upload.data.files) {
        const attached = await attachDocumentFile(projectId, target, uploaded.fileAttachmentId, {
          expectedProjectRevision: revision,
          fileRole: values.fileRole,
          caption: values.caption.trim() || null,
        });
        last = attached;
        if (!attached.result) break;
        revision = attached.data?.projectRevision ?? revision;
      }
      await onChanged();
      return last;
    },
    fieldMapping: DOCUMENT_UPLOAD_FIELD_MAP,
    successMessage: t("uploadSuccess", { count: selected.length }),
    onSuccess: () => {
      setSelected([]);
      form.reset(DOCUMENT_UPLOAD_DEFAULTS);
      if (inputRef.current) inputRef.current.value = "";
    },
  });

  const handleDownload = async (file: DocumentFileAttachment) => {
    setDownloadingId(file.fileAttachmentId);
    try {
      const blob = await downloadDocumentFile(projectId, file.fileAttachmentId);
      saveBlobAsFile(blob, file.fileName);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("downloadFailed"));
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDetach = (file: DocumentFileAttachment) => {
    confirmDestructive({
      title: t("detachTitle"),
      description: t("detachDescription", { name: file.fileName }),
      confirmText: t("detachConfirm"),
      onConfirm: async () => {
        const res = await detachDocumentFile(
          projectId,
          target,
          file.fileAttachmentId,
          projectRevision,
        );
        handleApiResponse(res, { successMessage: t("detachSuccess") });
        if (res.result) await onChanged();
      },
    });
  };

  return (
    <section className="space-y-4" aria-label={t("title")}>
      <div className="flex items-center gap-2">
        <Paperclip className="text-primary size-4" />
        <h3 className="text-foreground text-sm font-semibold">{t("title")}</h3>
      </div>

      {files.length === 0 ? (
        <p className="text-muted-foreground text-xs">{t("empty")}</p>
      ) : (
        <ul className="divide-border divide-y">
          {files.map((file) => {
            const size = formatFileSize(fileSizeOf(file));
            return (
              <li key={file.fileAttachmentId} className="flex items-start gap-3 py-2.5">
                <div className="min-w-0 flex-1 space-y-1">
                  <TruncatedText
                    text={file.fileName}
                    lines={1}
                    className="text-foreground text-sm font-medium"
                  />
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <StatusBadge
                      tone={file.fileRole === "SIGNED_COPY" ? "success" : "neutral"}
                      className="whitespace-nowrap"
                    >
                      {t(`roles.${file.fileRole}`)}
                    </StatusBadge>
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {[size, formatDisplayDate(file.attachedAt)].filter(Boolean).join(" · ")}
                    </span>
                  </div>
                  {Boolean(file.caption) && (
                    <TruncatedText
                      text={file.caption ?? ""}
                      lines={2}
                      className="text-muted-foreground text-xs"
                    />
                  )}
                </div>
                <div className="flex shrink-0 items-center gap-1">
                  <AppButton
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={t("download", { name: file.fileName })}
                    disabled={downloadingId === file.fileAttachmentId}
                    onClick={() => void handleDownload(file)}
                  >
                    <Download className="size-4" />
                  </AppButton>
                  {canDetach && (
                    <AppButton
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={t("detach", { name: file.fileName })}
                      onClick={() => handleDetach(file)}
                    >
                      <Trash2 className="size-4" />
                    </AppButton>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {!canDetach && files.length > 0 && canAttach && (
        <p className="text-muted-foreground text-xs">{t("lockedHint")}</p>
      )}

      {canAttach && (
        <FormProvider {...form}>
          <form
            className="bg-muted/40 space-y-4 rounded-xl p-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (selected.length > 0) submitForm();
            }}
          >
            <input
              ref={inputRef}
              type="file"
              multiple
              className="sr-only"
              tabIndex={-1}
              aria-hidden
              onChange={(event) => {
                const picked = Array.from(event.target.files ?? []);
                setSelected((prev) => [...prev, ...picked]);
                event.target.value = "";
              }}
            />
            <div className="flex flex-wrap items-center gap-3">
              <AppButton
                type="button"
                variant="outline"
                leftIcon={<Paperclip className="size-4" />}
                onClick={() => inputRef.current?.click()}
              >
                {t("pick")}
              </AppButton>
              <span className="text-muted-foreground text-xs">
                {selected.length > 0
                  ? t("selected", { count: selected.length })
                  : t("noneSelected")}
              </span>
            </div>

            {selected.length > 0 && (
              <ul className="space-y-1.5">
                {selected.map((file, index) => (
                  <li
                    key={`${file.name}-${file.size}-${file.lastModified}-${index}`}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <TruncatedText
                      text={`${file.name} · ${formatFileSize(file.size)}`}
                      lines={1}
                      className="text-foreground"
                    />
                    <AppButton
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      aria-label={t("removeSelected", { name: file.name })}
                      onClick={() => setSelected((prev) => prev.filter((_, i) => i !== index))}
                    >
                      <X className="size-4" />
                    </AppButton>
                  </li>
                ))}
              </ul>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SelectField<DocumentUploadFormValues>
                name="fileRole"
                tooltip={tTip("project.fileRole")}
                label={t("role")}
                options={roleOptions}
                required
              />
              <InputField<DocumentUploadFormValues>
                name="caption"
                placeholder={tPh("caption")}
                label={t("caption")}
              />
            </div>

            <AppButton
              type="submit"
              loading={isPending}
              disabled={selected.length === 0}
              leftIcon={<FileUp className="size-4" />}
            >
              {t("upload")}
            </AppButton>
          </form>
        </FormProvider>
      )}
    </section>
  );
};
