"use client";

import { Construction, FileText, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { EmptyState, Page } from "@/shared/components";

export type DocumentsSection = "overview" | "ai";

export const DocumentsPlaceholderView = ({ section }: { section: DocumentsSection }) => {
  const t = useTranslations("documents");
  const isAi = section === "ai";

  return (
    <Page
      title={isAi ? t("aiTitle") : t("overviewTitle")}
      subtitle={isAi ? t("aiSubtitle") : t("overviewSubtitle")}
      titleIcon={isAi ? Sparkles : FileText}
    >
      <EmptyState
        icon={Construction}
        title={t("developingTitle")}
        description={t("developingDescription")}
      />
    </Page>
  );
};
