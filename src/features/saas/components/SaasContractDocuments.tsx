"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, Eye, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { FilePreviewSheet, type FilePreviewTarget } from "@/features/accounting-documents";
import { productQueries } from "@/features/products";
import { ApiRouters } from "@/shared/api/api-routes";
import { callBlob } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, ErrorState, toast } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { saveBlobAsFile } from "@/shared/utils/download.utils";
import { DocumentGroup, DocumentGroupGrid } from "./SaasDocumentGroups";
import { SaasContractDocumentsSkeleton } from "./skeletons/SaasContractDocumentsSkeleton";

export const SaasContractDocuments = ({ productId }: { productId: string }) => {
  const t = useTranslations("products.documents");
  const tDocs = useTranslations("projectBase.detail.contract");
  const { can } = usePermissions();
  const canRead = can("Product.Read");
  const query = useQuery({ ...productQueries.documents(productId), enabled: canRead });
  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);
  const [busyId, setBusyId] = useState<number | null>(null);
  const groups = [
    { type: "INTRODUCTION", title: t("title") },
    { type: "CONTRACT_TEMPLATE", title: t("types.CONTRACT_TEMPLATE") },
  ] as const;

  const downloadFile = async (fileId: number, fileName: string) => {
    setBusyId(fileId);
    try {
      const blob = await callBlob(ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD(productId, fileId));
      saveBlobAsFile(blob, fileName);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("downloadFailed"));
    } finally {
      setBusyId(null);
    }
  };

  if (!canRead) return null;
  if (query.isLoading) return <SaasContractDocumentsSkeleton />;
  if (query.isError) return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  return (
    <>
      <DocumentGroupGrid>
        {groups.map((group) => {
          const items = (query.data ?? []).filter((item) => item.type === group.type);
          return (
            <DocumentGroup key={group.type} title={group.title}>
              {items.length === 0 ? (
                <p className="text-muted-foreground py-4 text-sm">{t("empty")}</p>
              ) : (
                <ul className="divide-border divide-y divide-dashed">
                  {items.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
                      <div className="flex min-w-0 flex-1 basis-48 items-start gap-2">
                        <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                        <div className="min-w-0">
                          <p className="text-foreground text-sm font-medium break-all">
                            {item.displayName}
                          </p>
                          <p className="text-muted-foreground mt-0.5 text-xs">
                            {tDocs("updated")}:{" "}
                            {formatDisplayDate(item.lastModifiedAt ?? item.createdAt)}
                          </p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busyId !== null}
                          leftIcon={<Eye aria-hidden className="size-3.5" />}
                          onClick={() =>
                            setPreview({
                              title: item.displayName,
                              fileName: item.file.fileName,
                              url: ApiRouters.PRODUCTS.DOCUMENT_FILE_DOWNLOAD(
                                productId,
                                item.file.fileAttachmentId,
                              ),
                            })
                          }
                        >
                          {tDocs("viewFile")}
                        </AppButton>
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          disabled={busyId !== null}
                          leftIcon={<Download aria-hidden className="size-3.5" />}
                          onClick={() =>
                            void downloadFile(item.file.fileAttachmentId, item.file.fileName)
                          }
                        >
                          {tDocs("downloadFile")}
                        </AppButton>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </DocumentGroup>
          );
        })}
      </DocumentGroupGrid>
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
    </>
  );
};
