"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Eye, FileSpreadsheet, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ACCOUNTING_STATUS_TONE,
  accountingDocumentQueries,
  FilePreviewSheet,
  type AccountingDocument,
  type FilePreviewTarget,
} from "@/features/accounting-documents";
import { ApiRouters } from "@/shared/api/api-routes";
import { AppButton, ErrorState, SectionCard, Skeleton, StatusBadge } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatFileSize } from "@/shared/utils/download.utils";
import { cn } from "@/shared/utils/cn";

/**
 * Hồ Sơ Kế Toán (Section Kế toán — bên phải): đọc `GET /api/v1/dashboard/executive/accounting-documents`
 * theo năm đang lọc. BE chỉ trả danh mục có hồ sơ, đã sắp theo `sortOrder`. Nhập ở
 * Cấu Hình Hệ Thống → Nhập số liệu → Hồ sơ kế toán.
 */
export const AccountingDocumentsCard = ({
  year,
  className,
}: {
  year: number;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.accountingSection");
  const query = useQuery(accountingDocumentQueries.executive(year));
  const groups = query.data ?? [];

  const [preview, setPreview] = useState<FilePreviewTarget | null>(null);
  const viewPdf = (doc: AccountingDocument) =>
    setPreview({
      title: doc.title,
      fileName: doc.fileName,
      url: ApiRouters.ACCOUNTING_DOCUMENTS.EXECUTIVE_FILE(doc.id),
    });

  return (
    <>
      <FilePreviewSheet target={preview} onClose={() => setPreview(null)} />
      <SectionCard
        titleIcon={FileSpreadsheet}
        title={t("documentsTitle")}
        className={cn("h-full", className)}
      >
        {query.isLoading && <Skeleton className="h-40 w-full rounded-xl" />}
        {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
        {query.isSuccess && groups.length === 0 && (
          <p className="text-muted-foreground py-6 text-center text-sm">
            {t("documentsEmpty", { year })}
          </p>
        )}
        {groups.length > 0 && (
          <div
            // Giới hạn chiều cao ngang thẻ biểu đồ bên trái; nhiều hồ sơ thì cuộn trong thẻ, không kéo dài cả hàng.
            className={cn(
              "max-h-136 space-y-4 overflow-y-auto pr-2 transition-opacity duration-200",
              query.isPlaceholderData && "opacity-60",
            )}
          >
            {groups.map((group) => (
              <section key={group.categoryId} aria-label={group.categoryName} className="space-y-2">
                <h3 className="text-foreground text-xs font-bold">{group.categoryName}</h3>
                <ul className="divide-border divide-y">
                  {group.documents.map((doc) => (
                    <li
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0"
                    >
                      {/* Tên tài liệu và tên file luôn xuống dòng đủ chữ, không cắt "..." (họp BOD 04/12). */}
                      <div className="flex min-w-0 flex-1 basis-56 items-start gap-2.5">
                        <FileText className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
                        <div className="min-w-0 flex-1">
                          <p className="text-foreground text-sm font-medium wrap-break-word">
                            {doc.title}
                          </p>
                          <p className="text-muted-foreground mt-0.5 text-xs break-all">
                            {doc.fileName}
                          </p>
                          <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs tabular-nums">
                            {Boolean(doc.periodLabel) && <span>{doc.periodLabel}</span>}
                            <span>{formatFileSize(doc.fileSizeBytes)}</span>
                            <span>
                              {t("updatedDateLabel")}:{" "}
                              {formatDisplayDate(doc.lastModifiedAt ?? doc.documentDate)}
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <StatusBadge tone={ACCOUNTING_STATUS_TONE[doc.status]} dot>
                          {t(`docStatus.${doc.status}`)}
                        </StatusBadge>
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => viewPdf(doc)}
                          leftIcon={<Eye className="size-3.5" />}
                        >
                          {t("viewPdf")}
                        </AppButton>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        )}
      </SectionCard>
    </>
  );
};
