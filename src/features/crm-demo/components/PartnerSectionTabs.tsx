"use client";

import { useTranslations } from "next-intl";
import { SectionTabs, type SectionTabItem } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";

export const PartnerSectionTabs = () => {
  const t = useTranslations("crmDemo.subNav");

  const items: SectionTabItem[] = [
    { href: PATHS.CRM.ROOT, label: t("overview") },
    { href: PATHS.CRM.LEADS, label: t("leads") },
    { href: PATHS.CRM.OPPORTUNITIES, label: t("opportunities") },
    { href: PATHS.CRM.CUSTOMERS, label: t("customers") },
    { href: PATHS.PARTNERS.ROOT, label: t("partners") },
  ];

  return <SectionTabs items={items} />;
};
