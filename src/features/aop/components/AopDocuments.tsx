"use client";
import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { Download, Eye, FileText, Paperclip, Pencil, Trash2, Upload } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import {
  AppButton,
  DetailSheet,
  FormDrawer,
  InputField,
  ErrorState,
  SectionCard,
  OverviewGroup,
  Skeleton,
  toast,
  useConfirm,
} from "@/shared/components";
import { toTitleCase } from "@/shared/utils/label.utils";
import { saveBlobAsFile } from "@/shared/utils/download.utils";
import { aopQueries } from "../queries/aop.queries";
import {
  getAopDocumentFile,
  stageAopFile,
  attachAopDocument,
  updateAopDocument,
  deleteAopDocument,
} from "../services/aop.service";
import type { AopDocument } from "../types/aop.type";
const ALLOWED = /\.(pdf|png|jpe?g|xlsx?|docx?|csv|txt)$/i;

const FileObject = ({ file, mime, name }: { file: Blob; mime: string; name: string }) => {
  const t = useTranslations("aop");
  const ref = useRef<HTMLObjectElement>(null);
  useEffect(() => {
    const url = URL.createObjectURL(new Blob([file], { type: mime }));
    const node = ref.current;
    if (node) node.data = url;
    return () => {
      node?.removeAttribute("data");
      URL.revokeObjectURL(url);
    };
  }, [file, mime]);
  return (
    <object ref={ref} type={mime} aria-label={name} className="h-96 w-full">
      <p className="text-sm">{t("previewUnavailable")}</p>
    </object>
  );
};

const DocumentPreview = ({
  year,
  document,
  onClose,
}: {
  year: number;
  document: AopDocument;
  onClose: () => void;
}) => {
  const t = useTranslations("aop");
  const userId = useAuthStore((state) => state.user?.id ?? "");
  const query = useQuery(aopQueries.document(year, userId, document));
  const extension = document.originalFileName.split(".").pop()?.toLowerCase();
  const previewTypes: Record<string, string> = {
    pdf: "application/pdf",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
  };
  const mime = document.canPreview ? previewTypes[extension ?? ""] : undefined;
  return (
    <DetailSheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={document.displayName || document.originalFileName}
      footer={
        <AppButton
          variant="outline"
          disabled={!query.data}
          onClick={() => {
            if (query.data) saveBlobAsFile(query.data, document.originalFileName);
          }}
          leftIcon={<Download className="size-4" />}
        >
          {t("download")}
        </AppButton>
      }
    >
      {query.isLoading && <Skeleton className="h-96 w-full" />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.data &&
        (mime ? (
          <FileObject file={query.data} mime={mime} name={document.originalFileName} />
        ) : (
          <p className="text-muted-foreground text-sm">{t("previewUnavailable")}</p>
        ))}
    </DetailSheet>
  );
};

const documentSchema = z.object({ displayName: z.string().trim().min(1).max(255) });
type DocumentValues = z.infer<typeof documentSchema>;

export const AopDocuments = ({
  year,
  month,
  canWrite = false,
  asGroup = false,
}: {
  year: number;
  month?: number;
  canWrite?: boolean;
  asGroup?: boolean;
}) => {
  const t = useTranslations("aop");
  const locale = useLocale();
  const userId = useAuthStore((state) => state.user?.id ?? "");
  const client = useQueryClient();
  const query = useQuery(aopQueries.documents(year, userId, month));
  const input = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<AopDocument | null>(null);
  const [editor, setEditor] = useState<AopDocument | null | undefined>(undefined);
  const [file, setFile] = useState<File | null>(null);
  const staged = useRef<{ operationId: string; fileId?: number } | null>(null);
  const [downloading, setDownloading] = useState<number | null>(null);
  const { confirmDestructive } = useConfirm();
  const form = useForm<DocumentValues>({
    resolver: zodResolver(documentSchema),
    defaultValues: { displayName: "" },
  });
  const refresh = async () => {
    // Keep the editor's number draft/version untouched; report and file lists refresh independently.
    await Promise.all([
      client.invalidateQueries({ queryKey: ["aop", userId, "documents"] }),
      client.invalidateQueries({ queryKey: ["aop", userId, "report"] }),
      client.invalidateQueries({ queryKey: ["aop", userId, "plan"] }),
    ]);
  };
  const save = useMutation({
    mutationFn: async (values: DocumentValues) => {
      if (!canWrite || month === undefined) throw new Error(t("readOnly"));
      let fileId = editor?.fileId;
      if (file) {
        staged.current ??= { operationId: crypto.randomUUID() };
        if (!staged.current.fileId) {
          const uploaded = await stageAopFile(year, month, file, staged.current.operationId);
          if (!uploaded.files[0]) throw new Error(t("fileError"));
          staged.current.fileId = uploaded.files[0].id;
        }
        fileId = staged.current.fileId;
      }
      if (!fileId) throw new Error(t("chooseFile"));
      if (editor)
        return updateAopDocument(year, editor.id, {
          displayName: values.displayName,
          ...(file ? { fileId } : {}),
        });
      return attachAopDocument(year, month, fileId, values.displayName);
    },
    onSuccess: async () => {
      setEditor(undefined);
      setFile(null);
      staged.current = null;
      toast.success(t("documentSaved"));
      await refresh();
    },
    onError: (error) => toast.error(error.message),
  });
  const remove = useMutation({
    mutationFn: async (document: AopDocument) => {
      if (!canWrite) throw new Error(t("readOnly"));
      await deleteAopDocument(year, document.id);
    },
    onSuccess: refresh,
    onError: (error) => toast.error(error.message),
  });
  const openEditor = (document: AopDocument | null) => {
    form.reset({ displayName: document ? document.displayName || document.originalFileName : "" });
    setFile(null);
    staged.current = null;
    setEditor(document);
  };
  const download = async (document: AopDocument) => {
    setDownloading(document.id);
    try {
      saveBlobAsFile(await getAopDocumentFile(year, document), document.originalFileName);
    } catch {
      toast.error(t("fileError"));
    } finally {
      setDownloading(null);
    }
  };
  const title = month === undefined ? t("annualDocuments") : t("monthlyDocuments", { month });
  const content = (
    <>
      {query.isLoading && <Skeleton className="h-40 w-full" />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.isSuccess && query.data.length === 0 && (
        <p className="text-muted-foreground py-6 text-center text-sm">{t("noFiles")}</p>
      )}
      <ul className="divide-border divide-y">
        {query.data?.map((document) => (
          <li key={document.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
            <div className="flex min-w-0 flex-1 basis-52 items-start gap-2.5">
              <FileText className="text-primary mt-0.5 size-4 shrink-0" />
              <div className="min-w-0">
                <p className="text-sm font-semibold wrap-break-word">
                  {document.displayName || document.originalFileName}
                </p>
                <p className="text-muted-foreground mt-1 text-xs tabular-nums">
                  {month === undefined && (
                    <>{t("monthLabel", { month: document.month, year })} · </>
                  )}
                  {t("updatedDate")}:{" "}
                  {new Intl.DateTimeFormat(locale, { dateStyle: "short" }).format(
                    new Date(document.uploadedAt),
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPreview(document)}
                leftIcon={<Eye className="size-4" />}
              >
                {t("view")}
              </AppButton>
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                loading={downloading === document.id}
                onClick={() => void download(document)}
                leftIcon={<Download className="size-4" />}
              >
                {t("download")}
              </AppButton>
              {canWrite && (
                <>
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => openEditor(document)}
                    leftIcon={<Pencil className="size-4" />}
                  >
                    {t("editDocument")}
                  </AppButton>
                  <AppButton
                    type="button"
                    variant="ghost"
                    size="icon"
                    disabled={remove.isPending}
                    aria-label={t("removeFile", {
                      name: document.displayName || document.originalFileName,
                    })}
                    onClick={() =>
                      confirmDestructive({
                        description: t("confirmRemoveFile", {
                          name: document.displayName || document.originalFileName,
                        }),
                        onConfirm: () => remove.mutateAsync(document),
                      })
                    }
                  >
                    <Trash2 className="size-4" />
                  </AppButton>
                </>
              )}
            </div>
          </li>
        ))}
      </ul>
    </>
  );
  return (
    <>
      {asGroup ? (
        <OverviewGroup title={title} icon={Paperclip}>
          {content}
        </OverviewGroup>
      ) : (
        <SectionCard
          title={title}
          titleIcon={Paperclip}
          className="h-full"
          headerRight={
            canWrite &&
            month !== undefined && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() => openEditor(null)}
                leftIcon={<Upload className="size-4" />}
              >
                {t("addDocument")}
              </AppButton>
            )
          }
        >
          {content}
        </SectionCard>
      )}
      {preview && (
        <DocumentPreview year={year} document={preview} onClose={() => setPreview(null)} />
      )}
      <FormDrawer
        open={editor !== undefined}
        onOpenChange={(open) => {
          if (!open && !save.isPending) setEditor(undefined);
        }}
        title={toTitleCase(t(editor ? "editDocument" : "addDocument"))}
        footer={
          <>
            <AppButton
              type="button"
              variant="outline"
              disabled={save.isPending}
              onClick={() => setEditor(undefined)}
            >
              {t("cancel")}
            </AppButton>
            <AppButton type="submit" form="aop-document-form" loading={save.isPending}>
              {t("saveDocument")}
            </AppButton>
          </>
        }
      >
        <FormProvider {...form}>
          <form
            id="aop-document-form"
            className="space-y-5"
            onSubmit={form.handleSubmit((values) => {
              if (!save.isPending) save.mutate(values);
            })}
          >
            <InputField
              name="displayName"
              label={toTitleCase(t("displayName"))}
              required
              maxLength={255}
              disabled={save.isPending}
            />
            <div className="space-y-3">
              <AppButton
                type="button"
                variant="outline"
                disabled={save.isPending}
                onClick={() => input.current?.click()}
              >
                {t("chooseFile")}
              </AppButton>
              <input
                ref={input}
                type="file"
                className="sr-only"
                accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.doc,.docx,.csv,.txt"
                onChange={(event) => {
                  const picked = event.target.files?.[0];
                  event.target.value = "";
                  if (!picked) return;
                  if (
                    !ALLOWED.test(picked.name) ||
                    picked.size === 0 ||
                    picked.size > 20 * 1024 * 1024
                  ) {
                    toast.error(t("invalidFile", { name: picked.name }));
                    return;
                  }
                  setFile(picked);
                  staged.current = null;
                }}
              />
              <p className="text-sm wrap-break-word">{file?.name || editor?.originalFileName}</p>
              <p className="text-muted-foreground text-xs">{t("allowedFiles")}</p>
            </div>
          </form>
        </FormProvider>
      </FormDrawer>
    </>
  );
};
