"use client";

import { ArrowUpRight, FileSpreadsheet, FileText, Presentation } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { BodSalesSourceDoc } from "../types/bod-sales-ai.type";

const FORMAT_STYLE: Record<
  BodSalesSourceDoc["fileFormat"],
  { bg: string; iconColor: string; label: string }
> = {
  PPTX: { bg: "bg-brand/10", iconColor: "text-brand", label: "PPTX" },
  PDF: { bg: "bg-destructive/10", iconColor: "text-destructive", label: "PDF" },
  XLSX: { bg: "bg-success/10", iconColor: "text-success", label: "XLSX" },
  DOCX: { bg: "bg-chart-4/15", iconColor: "text-chart-4", label: "DOCX" },
};

const FormatIcon = ({
  format,
  className,
}: {
  format: BodSalesSourceDoc["fileFormat"];
  className: string;
}) => {
  switch (format) {
    case "XLSX":
      return <FileSpreadsheet className={className} aria-hidden />;
    case "PPTX":
      return <Presentation className={className} aria-hidden />;
    default:
      return <FileText className={className} aria-hidden />;
  }
};

interface SourceDocumentCardProps {
  doc: BodSalesSourceDoc;
  onPreview: (doc: BodSalesSourceDoc) => void;
}

/** Thẻ tệp đính kèm trực quan nằm ngay trong câu trả lời AI — ít chữ, nhận diện nhanh loại tệp & bấm mở xem ngay. */
export const SourceDocumentCard = ({ doc, onPreview }: SourceDocumentCardProps) => {
  const t = useTranslations("documents.ai");
  const style = FORMAT_STYLE[doc.fileFormat];

  return (
    <button
      type="button"
      onClick={() => onPreview(doc)}
      className="group border-border bg-card hover:border-primary/45 hover:bg-brand-soft/20 flex w-full cursor-pointer items-center gap-3 rounded-xl border p-3 text-left transition-all"
    >
      <div
        className={cn(
          "flex size-11 shrink-0 flex-col items-center justify-center rounded-xl",
          style.bg,
        )}
      >
        <FormatIcon format={doc.fileFormat} className={cn("size-4", style.iconColor)} />
        <span className={cn("mt-0.5 text-[9px] leading-none font-bold", style.iconColor)}>
          {style.label}
        </span>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-1.5">
          <span className="text-muted-foreground text-[11px] font-medium">
            {t(`docTypes.${doc.docType}`)}
          </span>
          <span className="text-primary text-[11px] font-semibold tabular-nums">
            · {doc.relevanceScore}%
          </span>
        </div>
        <p className="text-foreground group-hover:text-primary mt-0.5 truncate text-sm font-semibold transition-colors">
          {doc.title}
        </p>
        <p className="text-muted-foreground mt-0.5 truncate text-xs">
          {doc.linkedEntityName} · {doc.fileSize}
        </p>
      </div>

      <ArrowUpRight
        className="text-muted-foreground group-hover:text-primary size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden
      />
    </button>
  );
};
