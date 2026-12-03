"use client";

import { useState } from "react";
import { Eye, FileSpreadsheet, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  DetailSheet,
  SectionCard,
  StatusBadge,
  TruncatedText,
  type StatusTone,
} from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { cn } from "@/shared/utils/cn";
import type { AccountingBctcSnapshot } from "../../types/executive.type";

export interface AccountingPdfDocumentItem {
  id: string;
  title: string;
  fileName: string;
  periodLabel: string;
  updatedAt: string;
  sizeLabel: string;
  status: "closed" | "reconciling";
  summaryRows: { label: string; value: string }[];
}

const STATUS_TONE: Record<AccountingPdfDocumentItem["status"], StatusTone> = {
  closed: "success",
  reconciling: "warning",
};

/**
 * Danh sách Báo cáo tài chính & Hồ sơ chứng từ PDF (Section 2 Kế toán — bên phải):
 * Bấm vào file mở khung xem nửa màn hình trên desktop (`DetailSheet` size="half").
 */
export const AccountingDocumentsCard = ({
  year,
  bctc,
  className,
}: {
  year: number;
  bctc: AccountingBctcSnapshot;
  className?: string;
}) => {
  const t = useTranslations("overview.executive.accountingSection");
  const [selectedDoc, setSelectedDoc] = useState<AccountingPdfDocumentItem | null>(null);

  const totalAssetsText =
    bctc.totalAssetsBillion !== null ? formatBillionVnd(bctc.totalAssetsBillion) : "28,4 tỷ";
  const liabilitiesText =
    bctc.totalLiabilitiesBillion !== null
      ? formatBillionVnd(bctc.totalLiabilitiesBillion)
      : "8,6 tỷ";
  const equityText = bctc.equityBillion !== null ? formatBillionVnd(bctc.equityBillion) : "19,8 tỷ";

  // shortcut: BE chưa có API danh sách file PDF kế toán — hiển thị danh sách mẫu theo năm đang chọn kèm viền data-mock.
  const documents: AccountingPdfDocumentItem[] = [
    {
      id: `bctc-q4-${year}`,
      title: t("sampleDocs.bctcQ4", { year }),
      fileName: `BCTC_Quy_4_${year}_Mebisoft.pdf`,
      periodLabel: `Q4/${year}`,
      updatedAt: `02/12/${year}`,
      sizeLabel: "2,4 MB",
      status: bctc.status === "closed" ? "closed" : "reconciling",
      summaryRows: [
        { label: t("preview.totalAssets"), value: totalAssetsText },
        { label: t("preview.totalLiabilities"), value: liabilitiesText },
        { label: t("preview.equity"), value: equityText },
      ],
    },
    {
      id: `tax-t11-${year}`,
      title: t("sampleDocs.taxNov", { year }),
      fileName: `To_Khai_Thue_BHXH_T11_${year}.pdf`,
      periodLabel: `T11/${year}`,
      updatedAt: `28/11/${year}`,
      sizeLabel: "1,8 MB",
      status: "closed",
      summaryRows: [
        { label: t("buckets.tax"), value: "0,42 tỷ" },
        { label: t("buckets.insurance"), value: "0,31 tỷ" },
        { label: t("buckets.salary"), value: "1,48 tỷ" },
      ],
    },
    {
      id: `bctc-q3-${year}`,
      title: t("sampleDocs.bctcQ3", { year }),
      fileName: `BCTC_Quy_3_${year}_Mebisoft.pdf`,
      periodLabel: `Q3/${year}`,
      updatedAt: `15/10/${year}`,
      sizeLabel: "2,6 MB",
      status: "closed",
      summaryRows: [
        { label: t("preview.totalAssets"), value: "26,9 tỷ" },
        { label: t("preview.totalLiabilities"), value: "8,1 tỷ" },
        { label: t("preview.equity"), value: "18,8 tỷ" },
      ],
    },
    {
      id: `audit-h1-${year}`,
      title: t("sampleDocs.reconcileH1", { year }),
      fileName: `Bien_Ban_Quyet_Toan_6T_${year}.pdf`,
      periodLabel: `6T/${year}`,
      updatedAt: `20/07/${year}`,
      sizeLabel: "3,1 MB",
      status: "closed",
      summaryRows: [
        { label: t("preview.totalAssets"), value: "25,2 tỷ" },
        { label: t("preview.totalLiabilities"), value: "7,8 tỷ" },
        { label: t("preview.equity"), value: "17,4 tỷ" },
      ],
    },
  ];

  return (
    <>
      <SectionCard
        mock
        titleIcon={FileSpreadsheet}
        title={t("documentsTitle")}
        className={cn("h-full", className)}
      >
        <ul className="divide-border divide-y">
          {documents.map((doc) => (
            <li
              key={doc.id}
              className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="flex min-w-0 flex-1 items-start gap-2.5">
                <FileText className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
                <div className="min-w-0 flex-1">
                  <TruncatedText
                    text={doc.title}
                    lines={1}
                    className="text-foreground text-sm font-medium"
                  />
                  <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs tabular-nums">
                    <span>{doc.periodLabel}</span>
                    <span>{doc.sizeLabel}</span>
                    <span>{doc.updatedAt}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <StatusBadge tone={STATUS_TONE[doc.status]} dot>
                  {t(`docStatus.${doc.status}`)}
                </StatusBadge>
                <AppButton
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedDoc(doc)}
                  leftIcon={<Eye className="size-3.5" />}
                >
                  {t("viewPdf")}
                </AppButton>
              </div>
            </li>
          ))}
        </ul>
      </SectionCard>

      <DetailSheet
        open={Boolean(selectedDoc)}
        onOpenChange={(open) => {
          if (!open) setSelectedDoc(null);
        }}
        size="half"
        title={selectedDoc?.title ?? ""}
        description={
          selectedDoc
            ? `${selectedDoc.fileName} (${selectedDoc.periodLabel}, ${selectedDoc.sizeLabel})`
            : undefined
        }
      >
        {Boolean(selectedDoc) && (
          <div className="space-y-5">
            <div className="border-border flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-xs">
              <span className="text-muted-foreground">
                {t("preview.updatedLabel")}:{" "}
                <strong className="text-foreground font-semibold tabular-nums">
                  {selectedDoc!.updatedAt}
                </strong>
              </span>
              <StatusBadge tone={STATUS_TONE[selectedDoc!.status]} dot>
                {t(`docStatus.${selectedDoc!.status}`)}
              </StatusBadge>
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-muted-foreground text-xs font-medium">
                    Công ty Cổ phần Công nghệ Mebisoft
                  </p>
                  <h3 className="text-foreground mt-0.5 text-base font-bold">
                    {selectedDoc!.title}
                  </h3>
                </div>
                <StatusBadge tone="info">{selectedDoc!.fileName}</StatusBadge>
              </div>

              <dl className="divide-border border-border divide-y border-y text-sm">
                {selectedDoc!.summaryRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="text-foreground font-bold tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-muted-foreground text-xs leading-relaxed">
                {t("preview.placeholderHint")}
              </p>
            </div>
          </div>
        )}
      </DetailSheet>
    </>
  );
};
