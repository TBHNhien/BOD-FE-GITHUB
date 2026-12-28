"use client";
import { useEffect, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, Eye, FileText, Paperclip, Trash2, Upload } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  AppButton,
  DetailSheet,
  ErrorState,
  FilterPillSelect,
  SectionCard,
  Skeleton,
  toast,
  useConfirm,
} from "@/shared/components";
import { saveBlobAsFile } from "@/shared/utils/download.utils";
import { aopQueries } from "../queries/aop.queries";
import { getAopDocumentFile } from "../services/aop.service";
import type { AopDocument, AopDocumentGroup } from "../types/aop.type";
const GROUPS: readonly AopDocumentGroup[] = ["plan", "quotation", "voucher", "other"];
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

const DocumentPreview = ({ document, onClose }: { document: AopDocument; onClose: () => void }) => {
  const t = useTranslations("aop");
  const query = useQuery(aopQueries.document(document));
  const extension = document.fileName.split(".").pop()?.toLowerCase();
  const previewTypes: Record<string, string> = {
    pdf: "application/pdf",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
  };
  const mime = previewTypes[extension ?? ""];
  return (
    <DetailSheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={document.fileName}
      footer={
        <AppButton
          variant="outline"
          disabled={!query.data}
          onClick={() => {
            if (query.data) saveBlobAsFile(query.data, document.fileName);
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
          <FileObject file={query.data} mime={mime} name={document.fileName} />
        ) : (
          <p className="text-muted-foreground text-sm">{t("previewUnavailable")}</p>
        ))}
    </DetailSheet>
  );
};

export const AopDocuments = ({
  documents,
  onChange,
  canWrite = false,
  title,
}: {
  documents: AopDocument[];
  title?: string;
  onChange?: (documents: AopDocument[]) => void;
  canWrite?: boolean;
}) => {
  const t = useTranslations("aop");
  const locale = useLocale();
  const input = useRef<HTMLInputElement>(null);
  const [group, setGroup] = useState<AopDocumentGroup>("plan");
  const [preview, setPreview] = useState<AopDocument | null>(null);
  const [downloading, setDownloading] = useState<string | null>(null);
  const { confirmDestructive } = useConfirm();
  const upload = (files: FileList | null) => {
    if (!files || !canWrite || !onChange) return;
    const accepted: AopDocument[] = [];
    for (const file of Array.from(files)) {
      if (!ALLOWED.test(file.name) || file.size > 20 * 1024 * 1024 || file.size === 0) {
        toast.error(t("invalidFile", { name: file.name }));
        continue;
      }
      accepted.push({
        id: crypto.randomUUID(),
        group,
        file,
        fileName: file.name,
        contentType: file.type,
        size: file.size,
        addedAt: new Date().toISOString(),
      });
    }
    if (accepted.length > 0) onChange([...documents, ...accepted]);
    if (input.current) input.current.value = "";
  };
  const download = async (document: AopDocument) => {
    setDownloading(document.id);
    try {
      saveBlobAsFile(await getAopDocumentFile(document), document.fileName);
    } catch {
      toast.error(t("fileError"));
    } finally {
      setDownloading(null);
    }
  };
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={title ?? t("documents")}
      titleIcon={Paperclip}
      className="@container h-full"
      headerRight={
        canWrite && (
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            onClick={() => input.current?.click()}
            leftIcon={<Upload className="size-4" />}
          >
            {t("upload")}
          </AppButton>
        )
      }
    >
      <div className="space-y-4">
        {canWrite && (
          <div className="space-y-3">
            <FilterPillSelect
              label={t("fileGroup")}
              value={group}
              options={GROUPS.map((value) => ({ value, label: t(`documentGroups.${value}`) }))}
              onChange={(value) => setGroup(value as AopDocumentGroup)}
              compact
            />
            <input
              ref={input}
              className="hidden"
              type="file"
              multiple
              accept=".pdf,.png,.jpg,.jpeg,.xlsx,.xls,.doc,.docx,.csv,.txt"
              aria-label={t("upload")}
              onChange={(event) => upload(event.target.files)}
            />
            <p className="text-muted-foreground text-xs">{t("allowedFiles")}</p>
          </div>
        )}
        {documents.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <FileText className="text-muted-foreground size-5" />
            <p className="text-muted-foreground text-sm">{t("noFiles")}</p>
          </div>
        )}
        <div className="grid grid-cols-1 gap-5 @min-[40rem]:grid-cols-2">
          {GROUPS.filter((key) => documents.some((document) => document.group === key)).map(
            (key) => (
              <div key={key} className="min-w-0 space-y-2">
                <h3 className="border-border border-b pb-2 text-sm font-semibold">
                  {t(`documentGroups.${key}`)}
                </h3>
                <ul className="divide-border divide-y">
                  {documents
                    .filter((document) => document.group === key)
                    .map((document) => (
                      <li key={document.id} className="space-y-3 py-3">
                        <div className="flex items-start gap-2.5">
                          <FileText className="text-primary mt-0.5 size-4 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-sm wrap-break-word">{document.fileName}</p>
                            <p className="text-muted-foreground mt-1 text-xs tabular-nums">
                              {Math.ceil(document.size / 1024)} KB ·{" "}
                              {new Intl.DateTimeFormat(locale, { dateStyle: "short" }).format(
                                new Date(document.addedAt),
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
                            <AppButton
                              type="button"
                              variant="ghost"
                              size="icon"
                              aria-label={t("removeFile", { name: document.fileName })}
                              onClick={() =>
                                confirmDestructive({
                                  description: t("confirmRemoveFile", { name: document.fileName }),
                                  onConfirm: () =>
                                    onChange?.(documents.filter((item) => item.id !== document.id)),
                                })
                              }
                            >
                              <Trash2 className="size-4" />
                            </AppButton>
                          )}
                        </div>
                      </li>
                    ))}
                </ul>
              </div>
            ),
          )}
        </div>
      </div>
      {preview && <DocumentPreview document={preview} onClose={() => setPreview(null)} />}
    </SectionCard>
  );
};
