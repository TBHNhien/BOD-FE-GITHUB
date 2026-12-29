"use client";

import { useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, FileText, Pencil, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DatePickerField,
  EmptyState,
  ErrorState,
  FilterSelect,
  FormDrawer,
  InputField,
  SelectField,
  StatusBadge,
  toast,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { saveBlobAsFile } from "@/shared/utils/download.utils";
import { PROJECT_DOCUMENT_STATUSES } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  createProjectDocument,
  deleteProjectDocument,
  downloadDocumentFile,
  updateProjectDocument,
  uploadDocumentFiles,
} from "../services/project-dossier.service";
import {
  KNOWN_PROJECT_DOCUMENT_KINDS,
  isKnownProjectDocumentKind,
  type ProjectDocumentItem,
} from "../types/project-dossier.type";

const NONE = "none";
/** FE_PROJECT_DOCUMENT_TYPES_CONTRACT.md: PDF / Word, tối đa 20 MiB mỗi file. */
const ACCEPTED_EXTENSIONS = [".pdf", ".doc", ".docx"] as const;
const MAX_FILE_BYTES = 20 * 1024 * 1024;

const documentSchema = z.object({
  type: z.string().min(1),
  displayName: z.string().trim().max(200, "validation.projects.documentNameMustBeAtMost200"),
  documentStatus: z.string(),
  documentDate: z.string(),
  notes: z.string().trim().max(2000, "validation.projects.noteMustBeAtMost2000Characters"),
  phaseId: z.string(),
});

type DocumentFormValues = z.infer<typeof documentSchema>;

const EMPTY_FORM: DocumentFormValues = {
  type: "CONTRACT",
  displayName: "",
  documentStatus: NONE,
  documentDate: "",
  notes: "",
  phaseId: NONE,
};

const documentStatusLabel = (
  status: string | null,
  t: (
    key: "statusUnset" | "statuses.SIGNED" | "statuses.UNSIGNED" | "statuses.RECONCILING",
  ) => string,
) => {
  if (status === "SIGNED" || status === "UNSIGNED" || status === "RECONCILING") {
    return t(`statuses.${status}`);
  }
  if (status) return status;
  return t("statusUnset");
};

const statusTone = (status: string | null): "neutral" | "success" | "warning" => {
  if (status === "SIGNED") return "success";
  if (status === "RECONCILING") return "warning";
  return "neutral";
};

export const ProjectDocumentsTab = ({
  projectId,
  projectRevision,
  canUpdate,
}: {
  projectId: string;
  projectRevision: number;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.documents");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const { can } = usePermissions();
  // Lookup cần Project.ReadAll — thiếu quyền thì dùng danh sách mã FE đã biết.
  const lookupsQuery = useQuery({
    ...projectQueries.lookups(),
    enabled: can("Project.ReadAll"),
  });
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const documentsQuery = useQuery(projectQueries.documents(projectId));
  const phasesQuery = useQuery(projectQueries.phases(projectId));
  const [typeFilter, setTypeFilter] = useState("");
  const [editor, setEditor] = useState<ProjectDocumentItem | null | undefined>(undefined);
  const [file, setFile] = useState<File | null>(null);
  const [downloadingId, setDownloadingId] = useState<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Một lượt lưu = một OperationId; bấm lưu lại sau lỗi với cùng file thì dùng lại.
  const operationIdRef = useRef<string | null>(null);
  const open = editor !== undefined;
  const isEdit = editor != null;

  const form = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
    defaultValues: EMPTY_FORM,
  });
  const selectedType = useWatch({ control: form.control, name: "type" });

  const refresh = () => queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) });

  const { submitForm, isPending } = useFormAction<DocumentFormValues, unknown>({
    form,
    action: async (values) => {
      if (!isEdit && !file) {
        const message = t("fileRequired");
        toast.error(message);
        return { result: false, statusCode: 400, message, data: null };
      }
      let revision = documentsQuery.data?.projectRevision ?? projectRevision;
      let fileAttachmentId = editor?.file.fileAttachmentId ?? null;
      if (file) {
        operationIdRef.current ??= crypto.randomUUID();
        const uploaded = await uploadDocumentFiles(
          projectId,
          [file],
          revision,
          operationIdRef.current,
        );
        if (!uploaded.result || !uploaded.data?.files[0]) return uploaded;
        fileAttachmentId = uploaded.data.files[0].fileAttachmentId;
        revision = uploaded.data.projectRevision ?? revision;
      }
      const isAcceptance = values.type === "ACCEPTANCE";
      const phaseId = isAcceptance && values.phaseId !== NONE ? Number(values.phaseId) : null;
      const payload = {
        type: values.type,
        fileAttachmentId,
        // Tạo: chỉ gửi phaseId cho Biên bản nghiệm thu. Sửa: gửi null để gỡ liên kết khi đổi loại.
        ...(isEdit || isAcceptance ? { phaseId } : {}),
        displayName: values.displayName.trim() || null,
        documentStatus: values.documentStatus === NONE ? null : values.documentStatus,
        documentDate: values.documentDate.trim() || null,
        notes: values.notes.trim() || null,
        expectedProjectRevision: revision,
      };
      if (isEdit && editor) return updateProjectDocument(projectId, editor.id, payload);
      return createProjectDocument(projectId, payload);
    },
    successMessage: isEdit ? t("updated") : t("created"),
    onSuccess: async () => {
      operationIdRef.current = null;
      setEditor(undefined);
      setFile(null);
      await refresh();
    },
  });

  const pickFile = (picked: File | null) => {
    operationIdRef.current = null;
    if (!picked) {
      setFile(null);
      return;
    }
    const name = picked.name.toLowerCase();
    if (!ACCEPTED_EXTENSIONS.some((ext) => name.endsWith(ext))) {
      toast.error(t("fileInvalidType"));
      return;
    }
    if (picked.size > MAX_FILE_BYTES) {
      toast.error(t("fileTooLarge"));
      return;
    }
    setFile(picked);
  };

  const openCreate = () => {
    operationIdRef.current = null;
    form.reset(EMPTY_FORM);
    setFile(null);
    setEditor(null);
  };

  const openEdit = (item: ProjectDocumentItem) => {
    operationIdRef.current = null;
    form.reset({
      type: item.type,
      displayName: item.displayName ?? "",
      documentStatus: item.documentStatus ?? NONE,
      documentDate: item.documentDate?.slice(0, 10) ?? "",
      notes: item.notes ?? "",
      phaseId: item.phaseId ? String(item.phaseId) : NONE,
    });
    setFile(null);
    setEditor(item);
  };

  const handleDownload = async (item: ProjectDocumentItem) => {
    setDownloadingId(item.id);
    try {
      const blob = await downloadDocumentFile(projectId, item.file.fileAttachmentId);
      saveBlobAsFile(blob, item.file.fileName);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("downloadFailed"));
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDelete = (item: ProjectDocumentItem) => {
    confirmDestructive({
      title: t("deleteTitle", { name: item.displayName || item.file.fileName }),
      description: t("deleteDescription"),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const revision = documentsQuery.data?.projectRevision ?? projectRevision;
        const res = await deleteProjectDocument(projectId, item.id, revision);
        if (handleApiResponse(res, { successMessage: t("deleted") })) await refresh();
      },
    });
  };

  if (documentsQuery.isError) {
    return (
      <ErrorState error={documentsQuery.error} onRetry={() => void documentsQuery.refetch()} />
    );
  }

  const allItems = documentsQuery.data?.items ?? [];
  const items = allItems.filter((item) => !typeFilter || item.type === typeFilter);
  const typeLabel = (code: string) =>
    isKnownProjectDocumentKind(code) ? t(`types.${code}`) : code;
  const baseTypes = lookupsQuery.data?.documentTypes?.length
    ? lookupsQuery.data.documentTypes
    : KNOWN_PROJECT_DOCUMENT_KINDS;
  // Giữ cả mã đang dùng trong hồ sơ (VD BE bỏ khỏi lookup) để lọc / sửa không mất giá trị.
  const typeCodes = [
    ...new Set<string>([
      ...baseTypes,
      ...allItems.map((item) => item.type),
      ...(editor ? [editor.type] : []),
    ]),
  ];
  const typeOptions = typeCodes.map((code) => ({ value: code, label: typeLabel(code) }));
  const phases = (phasesQuery.data ?? []).filter((phase) => !phase.isGeneralFinance);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterSelect
          label={t("filterType")}
          value={typeFilter}
          onChange={setTypeFilter}
          allLabel={t("allTypes")}
          options={typeOptions}
          className="w-full sm:w-56"
        />
        {canUpdate && (
          <AppButton type="button" leftIcon={<Plus className="size-4" />} onClick={openCreate}>
            {t("add")}
          </AppButton>
        )}
      </div>

      {items.length === 0 ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <ul className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {items.map((item) => (
            <li key={item.id} className="border-border bg-card space-y-3 rounded-2xl border p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <p className="text-foreground text-sm font-semibold wrap-break-word">
                    {item.displayName || item.file.fileName}
                  </p>
                  <p className="text-muted-foreground text-xs wrap-break-word">
                    {item.file.fileName}
                  </p>
                </div>
                <StatusBadge tone={statusTone(item.documentStatus)} className="whitespace-nowrap">
                  {documentStatusLabel(item.documentStatus, t)}
                </StatusBadge>
              </div>
              <p className="text-muted-foreground text-xs">
                {typeLabel(item.type)}
                {" · "}
                {formatDisplayDate(item.documentDate) || t("noDate")}
              </p>
              <div className="flex flex-wrap gap-2">
                <AppButton
                  type="button"
                  size="sm"
                  variant="outline"
                  loading={downloadingId === item.id}
                  leftIcon={<Download className="size-3.5" />}
                  onClick={() => void handleDownload(item)}
                >
                  {t("download")}
                </AppButton>
                {canUpdate && (
                  <AppButton
                    type="button"
                    size="sm"
                    variant="outline"
                    leftIcon={<Pencil className="size-3.5" />}
                    onClick={() => openEdit(item)}
                  >
                    {tCommon("edit")}
                  </AppButton>
                )}
                {canUpdate && (
                  <AppButton
                    type="button"
                    size="sm"
                    variant="outline"
                    leftIcon={<Trash2 className="size-3.5" />}
                    onClick={() => handleDelete(item)}
                  >
                    {tCommon("delete")}
                  </AppButton>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <FormDrawer
        open={open}
        onOpenChange={(next) => {
          if (!next) setEditor(undefined);
        }}
        title={isEdit ? t("editTitle") : t("createTitle")}
        icon={<FileText className="size-4" />}
        footer={
          <>
            <AppButton type="button" variant="outline" onClick={() => setEditor(undefined)}>
              {tCommon("cancel")}
            </AppButton>
            <AppButton type="submit" form="project-document-form" loading={isPending}>
              {tCommon("save")}
            </AppButton>
          </>
        }
      >
        <FormProvider {...form}>
          <form
            id="project-document-form"
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (canUpdate) submitForm();
            }}
          >
            <SelectField<DocumentFormValues>
              name="type"
              tooltip={tTip("project.documentType")}
              label={t("fields.type")}
              required
              options={typeOptions}
            />
            <div className="space-y-1.5">
              <p className="text-foreground text-sm font-medium">
                {t("fields.file")}
                {!isEdit && <span className="text-destructive ml-0.5">*</span>}
              </p>
              <AppButton type="button" variant="outline" onClick={() => inputRef.current?.click()}>
                {t("chooseFile")}
              </AppButton>
              <p className="text-muted-foreground text-xs">{t("fileHint")}</p>
              {Boolean(file?.name || editor?.file.fileName) && (
                <p className="text-foreground text-xs wrap-break-word">
                  {file?.name || editor?.file.fileName}
                </p>
              )}
              <input
                ref={inputRef}
                type="file"
                accept={ACCEPTED_EXTENSIONS.join(",")}
                className="sr-only"
                onChange={(event) => {
                  pickFile(event.target.files?.[0] ?? null);
                  event.target.value = "";
                }}
              />
            </div>
            <InputField<DocumentFormValues>
              name="displayName"
              placeholder={tPh("documentName")}
              label={t("fields.displayName")}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <SelectField<DocumentFormValues>
                name="documentStatus"
                tooltip={tTip("project.documentStatus")}
                label={t("fields.status")}
                options={[
                  { value: NONE, label: t("statusUnset") },
                  ...PROJECT_DOCUMENT_STATUSES.map((status) => ({
                    value: status,
                    label: t(`statuses.${status}`),
                  })),
                ]}
              />
              <DatePickerField<DocumentFormValues> name="documentDate" label={t("fields.date")} />
            </div>
            {selectedType === "ACCEPTANCE" && (
              <SelectField<DocumentFormValues>
                name="phaseId"
                tooltip={tTip("project.documentPhase")}
                label={t("fields.phase")}
                options={[
                  { value: NONE, label: t("noPhase") },
                  ...phases.map((phase) => ({ value: String(phase.id), label: phase.name })),
                ]}
              />
            )}
          </form>
        </FormProvider>
      </FormDrawer>
    </div>
  );
};
