"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Download, Eye, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { FilePreviewSheet, type FilePreviewTarget } from "@/features/accounting-documents";
import { ApiRouters } from "@/shared/api/api-routes";
import { callBlob } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, SectionCard, toast } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { saveBlobAsFile } from "@/shared/utils/download.utils";
import type { SaasProductDocumentCountDto, SaasProductDocumentFileDto } from "../types/saas.type";
import { DocumentGroup, DocumentGroupGrid } from "./SaasDocumentGroups";

export const SaasContractDocuments = ({
  documents,
}: {
  documents: readonly SaasProductDocumentCountDto[];
}) => {
  const t = useTranslations("saas.detail.cashflow");
  const tDocs = useTranslations("projectBase.detail.contract");
  const { can } = usePermissions();
  const canReadFiles = can("Document.ReadAll");
  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);
  const download = useMutation({
    mutationFn: async (file: SaasProductDocumentFileDto) => {
      const url = ApiRouters.DOCUMENTS.FILE(file.documentId);
      const blob = await callBlob(`${url}?download=true`);
      saveBlobAsFile(blob, file.fileName);
    },
    onError: (error) => toast.error(error.message),
  });
  const groups = [
    { title: tDocs("sow"), kinds: documents.filter((doc) => doc.kind.toUpperCase() === "SOW") },
    {
      title: tDocs("contractDocs"),
      kinds: documents.filter((doc) => doc.kind.toUpperCase() !== "SOW"),
    },
  ];

  return (
    <SectionCard title={tDocs("docsTitle")} titleIcon={FileText}>
      <DocumentGroupGrid>
        {groups.map(({ title, kinds }) => {
          const files = kinds.flatMap((kind) => (canReadFiles ? (kind.files ?? []) : []));
          const total = kinds.reduce((sum, kind) => sum + kind.count, 0);

          return (
            <DocumentGroup key={title} title={title}>
              {files.length > 0 && (
                <ul className="divide-border mt-1 divide-y divide-dashed">
                  {files.map((file) => (
                    <li
                      key={file.documentId}
                      className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3"
                    >
                      <div className="flex min-w-0 flex-1 basis-48 items-start gap-2">
                        <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-foreground text-sm font-medium wrap-break-word">
                            {file.fileName}
                          </p>
                          {file.updatedAt && (
                            <p className="text-muted-foreground mt-0.5 text-xs">
                              {tDocs("updated")}: {formatDisplayDate(file.updatedAt)}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          leftIcon={<Eye className="size-3.5" aria-hidden />}
                          onClick={() =>
                            setPreview({
                              title: file.fileName,
                              fileName: file.fileName,
                              url: ApiRouters.DOCUMENTS.FILE(file.documentId),
                            })
                          }
                        >
                          {tDocs("viewFile")}
                        </AppButton>
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          leftIcon={<Download className="size-3.5" aria-hidden />}
                          disabled={download.isPending}
                          loading={
                            download.isPending && download.variables?.documentId === file.documentId
                          }
                          onClick={() => download.mutate(file)}
                        >
                          {tDocs("downloadFile")}
                        </AppButton>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {files.length === 0 && total === 0 && (
                <p className="text-muted-foreground py-4 text-sm">{tDocs("groupEmpty")}</p>
              )}
              {total > files.length && (
                <p className="text-muted-foreground py-4 text-sm">
                  {t("filesUnavailable", { count: total - files.length })}
                </p>
              )}
            </DocumentGroup>
          );
        })}
      </DocumentGroupGrid>
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
    </SectionCard>
  );
};
