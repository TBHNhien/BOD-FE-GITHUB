"use client";

import { Building2, Construction, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { EmptyState, Page } from "@/shared/components";

export type GovDxSection = "overview" | "detail";

export const GovDxPlaceholderView = ({ section }: { section: GovDxSection }) => {
  const t = useTranslations("govDx");
  const isDetail = section === "detail";

  return (
    <Page
      title={isDetail ? t("detailTitle") : t("overviewTitle")}
      titleIcon={isDetail ? FileText : Building2}
    >
      <EmptyState
        icon={Construction}
        title={t("developingTitle")}
        description={t("developingDescription")}
      />
    </Page>
  );
};
