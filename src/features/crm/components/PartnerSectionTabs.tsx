"use client";

import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { SectionTabs, type SectionTabItem } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import type { PolicyCode } from "@/shared/config/policies";

interface CrmTabSpec {
  href: string;
  labelKey: "overview" | "leads" | "opportunities" | "customers" | "partners";
  policy: PolicyCode;
}

const CRM_TABS: readonly CrmTabSpec[] = [
  { href: PATHS.CRM.ROOT, labelKey: "overview", policy: "CrmAnalytics.FunnelRead" },
  { href: PATHS.CRM.LEADS, labelKey: "leads", policy: "CrmLead.ReadAll" },
  { href: PATHS.CRM.OPPORTUNITIES, labelKey: "opportunities", policy: "CrmOpportunity.ReadAll" },
  { href: PATHS.CRM.CUSTOMERS, labelKey: "customers", policy: "CrmCustomer.ReadAll" },
  { href: PATHS.PARTNERS.ROOT, labelKey: "partners", policy: "Partner.ReadAll" },
];

export const PartnerSectionTabs = () => {
  const t = useTranslations("crm.subNav");
  const { can } = usePermissions();

  const items: SectionTabItem[] = CRM_TABS.filter((tab) => can(tab.policy)).map((tab) => ({
    href: tab.href,
    label: t(tab.labelKey),
  }));

  if (items.length <= 1) return null;
  return <SectionTabs items={items} />;
};
