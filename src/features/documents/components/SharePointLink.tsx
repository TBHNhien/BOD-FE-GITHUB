"use client";

import { ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import type { CompanyDocument } from "../types/document-library.type";
import { sharePointUrlOf } from "../utils/document-library.utils";

/** Link "Mở trên SharePoint" — chỉ hiện với tài liệu đồng bộ từ SharePoint có link hợp lệ. */
export const SharePointLink = ({
  doc,
  className,
}: {
  doc: CompanyDocument;
  className?: string;
}) => {
  const t = useTranslations("documents.library");
  const url = sharePointUrlOf(doc);
  if (!url) return null;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      title={t("openSharePointHint")}
      className={cn(
        "text-primary focus-visible:ring-ring inline-flex shrink-0 items-center gap-1 rounded-sm font-semibold hover:underline focus-visible:ring-2 focus-visible:outline-none",
        className,
      )}
    >
      <ExternalLink className="size-3.5" aria-hidden />
      {t("openSharePoint")}
    </a>
  );
};
