"use client";

import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { SectionTabs, type SectionTabItem } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import type { PolicyCode } from "@/shared/config/policies";

interface CrmTabSpec {
  href: string;
  labelKey: "customers" | "partners" | "leads" | "opportunities";
  policy: PolicyCode;
}

const CRM_DETAIL_TABS: readonly CrmTabSpec[] = [
  { href: PATHS.CRM.CUSTOMERS, labelKey: "customers", policy: "CrmCustomer.ReadAll" },
  { href: PATHS.CRM.PARTNERS, labelKey: "partners", policy: "Partner.ReadAll" },
  { href: PATHS.CRM.LEADS, labelKey: "leads", policy: "CrmLead.ReadAll" },
  { href: PATHS.CRM.OPPORTUNITIES, labelKey: "opportunities", policy: "CrmOpportunity.ReadAll" },
];

export const PartnerSectionTabs = () => {
  const t = useTranslations("crm.subNav");
  const { can } = usePermissions();

  const items: SectionTabItem[] = CRM_DETAIL_TABS.filter((tab) => can(tab.policy)).map((tab) => ({
    href: tab.href,
    label: t(tab.labelKey),
  }));

  if (items.length <= 1) return null;
  return <SectionTabs items={items} />;
};
