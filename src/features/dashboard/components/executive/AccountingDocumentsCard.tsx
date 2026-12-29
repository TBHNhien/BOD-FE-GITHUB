"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Download, Eye, FileSpreadsheet, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  categoryLabel,
  accountingDocumentQueries,
  FilePreviewSheet,
  type AccountingDocument,
  type FilePreviewTarget,
} from "@/features/accounting-documents";
import { ApiRouters } from "@/shared/api/api-routes";
import { callBlob } from "@/shared/api/handle-api";
import { AppButton, ErrorState, SectionCard, Skeleton, toast } from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { saveBlobAsFile } from "@/shared/utils/download.utils";
import { cn } from "@/shared/utils/cn";
import { toTitleCase } from "@/shared/utils/label.utils";

/**
 * Hồ Sơ Kế Toán (Section Kế toán — bên phải): đọc `GET /api/v1/dashboard/executive/accounting-documents`
 * theo năm đang lọc. Theo họp BOD 16/12 chỉ giữ 4 thông tin: Tên, Ngày Cập Nhật, Xem File (trước), Tải File (sau).
 */
/** BOD 22/12: tên nhóm bỏ phần viết tắt trong ngoặc ở cuối ("Báo cáo tài chính (BCTC)" → "Báo cáo tài chính"). */
/** BOD 22/12: tên nhóm viết hoa chữ cái đầu mỗi từ như các tiêu đề khác ("Báo cáo tài chính" → "Báo Cáo Tài Chính"). */
const groupTitle = (name: string) =>
  toTitleCase(
    categoryLabel(name)
      .replace(/\s*\([^()]*\)\s*$/, "")
      .trim() || name,
  );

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
  const [downloadingId, setDownloadingId] = useState<number | null>(null);

  const viewFile = (doc: AccountingDocument) =>
    setPreview({
      title: doc.title,
      fileName: doc.fileName,
      url: ApiRouters.ACCOUNTING_DOCUMENTS.EXECUTIVE_FILE(doc.id),
    });

  const downloadFile = async (doc: AccountingDocument) => {
    setDownloadingId(doc.id);
    try {
      const blob = await callBlob(ApiRouters.ACCOUNTING_DOCUMENTS.EXECUTIVE_FILE(doc.id));
      saveBlobAsFile(blob, doc.fileName || `${doc.title}.pdf`);
    } catch {
      toast.error(t("downloadError"));
    } finally {
      setDownloadingId((current) => (current === doc.id ? null : current));
    }
  };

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
              "max-h-80 space-y-4 overflow-y-auto pr-2 transition-opacity duration-200",
              query.isPlaceholderData && "opacity-60",
            )}
          >
            {/* BOD: tên nhóm cùng cỡ tiêu đề thẻ, in đậm (22/12), gạch 1 đường bên dưới; tên file cỡ chữ chú giải biểu đồ. */}
            {groups.map((group) => (
              <section
                key={group.categoryId}
                aria-label={groupTitle(group.categoryName)}
                className="space-y-2"
              >
                <h3 className="text-foreground border-border border-b pb-1.5 text-sm font-bold">
                  {groupTitle(group.categoryName)}
                </h3>
                <ul className="divide-border/60 divide-y divide-dashed">
                  {group.documents.map((doc) => (
                    <li
                      key={doc.id}
                      className="flex flex-wrap items-center justify-between gap-3 py-2 first:pt-0 last:pb-0"
                    >
                      {/* Tên tài liệu luôn xuống dòng đủ chữ, không cắt "..." (họp BOD 16/12). */}
                      <div className="flex min-w-0 flex-1 basis-52 items-start gap-2.5">
                        <FileText className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
                        <div className="min-w-0 flex-1">
                          {/* Tên file 12px, Ngày Cập Nhật 11px (ngoại lệ của quy định <12px, theo yêu cầu). */}
                          <p className="text-foreground text-xs wrap-break-word">{doc.title}</p>
                          <p className="text-muted-foreground mt-0.5 text-[11px] tabular-nums">
                            {t("updatedDateLabel")}:{" "}
                            {formatDisplayDate(doc.lastModifiedAt ?? doc.documentDate)}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => viewFile(doc)}
                          leftIcon={<Eye className="size-3.5" />}
                        >
                          {t("viewPdf")}
                        </AppButton>
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          loading={downloadingId === doc.id}
                          onClick={() => void downloadFile(doc)}
                          leftIcon={<Download className="size-3.5" />}
                        >
                          {t("downloadFile")}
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
