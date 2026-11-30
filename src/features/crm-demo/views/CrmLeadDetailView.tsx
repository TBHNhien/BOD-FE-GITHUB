"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, Page, toast } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { useCrmBundle } from "../hooks/useCrmBundle";
import {
  CRM_CARD_CLASS,
  CrmKeyValueList,
  CrmMissingRecord,
  CrmPageSkeleton,
} from "../components/crm-ui";
import { PartnerSectionTabs } from "../components/PartnerSectionTabs";

interface CrmLeadDetailViewProps {
  id: string;
}

export const CrmLeadDetailView = ({ id }: CrmLeadDetailViewProps) => {
  const t = useTranslations("crmDemo");
  const router = useRouter();
  const { data: bundle } = useCrmBundle();

  if (!bundle) return <CrmPageSkeleton />;

  const lead = bundle.leads.find((item) => item.id === id);
  const leadsBreadcrumb = [
    { label: t("breadcrumbRoot"), href: PATHS.CRM.ROOT },
    { label: t("subNav.leads"), href: PATHS.CRM.LEADS },
  ];

  if (!lead) {
    return (
      <Page title={t("notFound.title")} breadcrumb={leadsBreadcrumb}>
        <CrmMissingRecord backHref={PATHS.CRM.LEADS} backLabel={t("notFound.back")} />
      </Page>
    );
  }

  const handleConvert = () => {
    if (lead.opportunityId) {
      router.push(PATHS.CRM.OPPORTUNITY_DETAIL(lead.opportunityId));
      return;
    }
    toast.success(t("leadDetail.convertedToast", { company: lead.company }));
  };

  return (
    <Page
      title={t("leadDetail.pageTitle", { company: lead.company })}
      breadcrumb={[...leadsBreadcrumb, { label: lead.company }]}
      actions={
        <>
          <AppButton
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.CRM.LEADS)}
          >
            {t("leadDetail.backToList")}
          </AppButton>
          <AppButton
            variant="default"
            leftIcon={<ArrowRight className="size-4" />}
            onClick={handleConvert}
          >
            {t("leadDetail.convertToOpty")}
          </AppButton>
        </>
      }
    >
      <div className="space-y-6">
        <PartnerSectionTabs />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <section data-mock className={cn(CRM_CARD_CLASS, "space-y-4")}>
            <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {t("leadDetail.infoTitle")}
            </h2>
            <CrmKeyValueList
              rows={[
                { label: t("fields.source"), value: lead.source },
                { label: t("fields.need"), value: lead.need },
                { label: t("fields.sector"), value: lead.sector },
                {
                  label: t("fields.priority"),
                  value: t(`leads.priority.${lead.priority}`),
                },
                { label: t("fields.owner"), value: lead.owner },
              ]}
            />
          </section>

          <section data-mock className={cn(CRM_CARD_CLASS, "flex flex-col justify-between gap-5")}>
            <div className="space-y-4">
              <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
                {t("leadDetail.aiTitle")}
              </h2>
              <CrmKeyValueList
                rows={[
                  { label: t("fields.products"), value: lead.recommendedProducts },
                  { label: t("fields.documents"), value: lead.recommendedDocs },
                  { label: t("fields.package"), value: lead.recommendedPackage },
                ]}
              />
            </div>

            <div>
              <AppButton
                variant="outline"
                leftIcon={<FileText className="size-4" />}
                onClick={() =>
                  toast.success(t("leadDetail.proposalToast", { company: lead.company }))
                }
              >
                {t("leadDetail.generateProposal")}
              </AppButton>
            </div>
          </section>
        </div>

        <section data-mock className={cn(CRM_CARD_CLASS, "space-y-4")}>
          <h2 className="text-foreground text-base leading-snug font-bold tracking-tight">
            {t("leadDetail.activityTitle")}
          </h2>
          <ul className="divide-border divide-y">
            {lead.activities.map((activity) => (
              <li
                key={activity.id}
                className="flex flex-wrap gap-2 py-3 text-sm first:pt-0 last:pb-0"
              >
                <span className="text-muted-foreground font-medium tabular-nums">
                  {activity.date}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-foreground">{activity.content}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </Page>
  );
};
