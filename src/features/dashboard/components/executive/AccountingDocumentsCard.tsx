"use client";

import { useState } from "react";
import { Eye, FileSpreadsheet, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  DetailSheet,
  SectionCard,
  StatusBadge,
  type StatusTone,
} from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { cn } from "@/shared/utils/cn";
import type { AccountingBctcSnapshot } from "../../types/executive.type";

type DocumentGroup = "bctc" | "insurance" | "tax";

/** 3 nhóm hồ sơ kế toán chốt trong họp BOD 04/12/2026. */
const DOCUMENT_GROUPS: readonly DocumentGroup[] = ["bctc", "insurance", "tax"];

export interface AccountingPdfDocumentItem {
  id: string;
  group: DocumentGroup;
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
      group: "bctc",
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
      id: `bctc-q3-${year}`,
      group: "bctc",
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
      id: `insurance-t11-${year}`,
      group: "insurance",
      title: t("sampleDocs.insuranceNov", { year }),
      fileName: `Doi_Chieu_BHXH_Thang_11_${year}_Mebisoft.pdf`,
      periodLabel: `T11/${year}`,
      updatedAt: `28/11/${year}`,
      sizeLabel: "1,2 MB",
      status: "closed",
      summaryRows: [
        { label: t("preview.insuranceAmount"), value: "0,31 tỷ" },
        { label: t("preview.insuredPeople"), value: "86" },
      ],
    },
    {
      id: `tax-vat-t11-${year}`,
      group: "tax",
      title: t("sampleDocs.vatNov", { year }),
      fileName: `To_Khai_Thue_GTGT_Thang_11_${year}_Mebisoft.pdf`,
      periodLabel: `T11/${year}`,
      updatedAt: `20/11/${year}`,
      sizeLabel: "0,9 MB",
      status: "closed",
      summaryRows: [{ label: t("preview.taxAmount"), value: "0,42 tỷ" }],
    },
    {
      id: `tax-cit-${year}`,
      group: "tax",
      title: t("sampleDocs.citYear", { year: year - 1 }),
      fileName: `Quyet_Toan_Thue_TNDN_Nam_${year - 1}_Mebisoft.pdf`,
      periodLabel: String(year - 1),
      updatedAt: `28/03/${year}`,
      sizeLabel: "1,6 MB",
      status: "closed",
      summaryRows: [{ label: t("preview.taxAmount"), value: "1,05 tỷ" }],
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
        <div className="space-y-4">
          {DOCUMENT_GROUPS.map((group) => (
            <section key={group} aria-label={t(`docGroups.${group}`)} className="space-y-2">
              <h3 className="text-foreground text-xs font-bold">{t(`docGroups.${group}`)}</h3>
              <ul className="divide-border divide-y">
                {documents
                  .filter((doc) => doc.group === group)
                  .map((doc) => (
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
            </section>
          ))}
        </div>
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
