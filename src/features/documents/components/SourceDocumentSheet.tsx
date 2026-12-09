"use client";

import {
  Building2,
  CalendarDays,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  MessageSquarePlus,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  DetailSheet,
  InfoFieldList,
  StatusBadge,
  toast,
  type StatusTone,
} from "@/shared/components";
import type { BodSalesDocumentType, BodSalesSourceDoc } from "../types/bod-sales-ai.type";

const DOC_TYPE_TONE: Record<BodSalesDocumentType, StatusTone> = {
  PRODUCT_DECK: "info",
  CASE_STUDY: "success",
  QUOTATION: "warning",
  CONTRACT: "neutral",
  PROPOSAL: "info",
  ACCEPTANCE: "success",
};

interface SourceDocumentSheetProps {
  doc: BodSalesSourceDoc | null;
  onClose: () => void;
  onAskAbout: (doc: BodSalesSourceDoc) => void;
}

export const SourceDocumentSheet = ({ doc, onClose, onAskAbout }: SourceDocumentSheetProps) => {
  const t = useTranslations("documents.ai");

  const handleCopySummary = async () => {
    if (!doc) return;
    const text = [
      doc.title,
      `Tệp: ${doc.fileName}`,
      doc.summary,
      ...doc.highlights.map((h) => `- ${h}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      toast.success(t("copiedSummary"));
    } catch {
      toast.error(t("copyFailed"));
    }
  };

  return (
    <DetailSheet
      open={Boolean(doc)}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      size="half"
      title={doc?.title ?? ""}
      description={doc ? `${doc.code} · ${doc.fileName}` : undefined}
    >
      {Boolean(doc) && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge tone={DOC_TYPE_TONE[doc!.docType]}>
                {t(`docTypes.${doc!.docType}`)}
              </StatusBadge>
              <StatusBadge tone="neutral">
                {doc!.fileFormat} · {doc!.fileSize}
              </StatusBadge>
            </div>
            <span className="text-primary text-xs font-semibold tabular-nums">
              {t("matchScore", { score: doc!.relevanceScore })}
            </span>
          </div>

          <InfoFieldList
            rows={[
              {
                id: "linkedEntity",
                icon: Building2,
                label: t("sheet.linkedEntity"),
                value: doc!.linkedEntityName,
              },
              {
                id: "owner",
                icon: User,
                label: t("sheet.owner"),
                value: doc!.ownerName,
              },
              {
                id: "updatedAt",
                icon: CalendarDays,
                label: t("sheet.updatedAt"),
                value: doc!.updatedAt,
              },
              {
                id: "fileName",
                icon: FileText,
                label: t("sheet.fileName"),
                value: <span className="font-mono text-sm break-all">{doc!.fileName}</span>,
              },
            ]}
          />

          <div className="space-y-2">
            <h4 className="text-foreground text-sm font-semibold">{t("sheet.summaryTitle")}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">{doc!.summary}</p>
          </div>

          <div className="border-primary/30 bg-brand-soft/30 space-y-1.5 rounded-xl border-l-3 px-3.5 py-3">
            <p className="text-primary text-xs font-semibold">{t("sheet.matchedExcerpt")}</p>
            <p className="text-foreground text-sm leading-relaxed">“{doc!.matchedExcerpt}”</p>
          </div>

          <div className="space-y-2">
            <h4 className="text-foreground text-sm font-semibold">{t("sheet.highlightsTitle")}</h4>
            <ul className="space-y-2">
              {doc!.highlights.map((item) => (
                <li key={item} className="text-foreground flex items-start gap-2 text-sm">
                  <CheckCircle2 className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-border flex flex-wrap items-center gap-2 border-t pt-4">
            <AppButton
              type="button"
              leftIcon={<Download className="size-4" />}
              onClick={() => toast.info(t("downloadMockNotice", { file: doc!.fileName }))}
            >
              {t("sheet.downloadFile")}
            </AppButton>
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Copy className="size-4" />}
              onClick={() => void handleCopySummary()}
            >
              {t("sheet.copySummary")}
            </AppButton>
            <AppButton
              type="button"
              variant="ghost"
              leftIcon={<MessageSquarePlus className="size-4" />}
              onClick={() => {
                onAskAbout(doc!);
                onClose();
              }}
            >
              {t("askAboutDoc")}
            </AppButton>
          </div>
        </div>
      )}
    </DetailSheet>
  );
};
