"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Page, SectionTabs, type BreadcrumbItem } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";

interface AiSectionPageProps {
  breadcrumb?: readonly BreadcrumbItem[];
  actions?: ReactNode;
  children: ReactNode;
}

/**
 * Khung chung của menu AI: tiêu đề + tab con (Tổng quan | Theo sản phẩm | Nhà cung cấp & Model |
 * Ngân sách & Cảnh báo | Agents). Mỗi tab là một route để bộ lọc trên URL của từng màn độc lập.
 */
export const AiSectionPage = ({ breadcrumb, actions, children }: AiSectionPageProps) => {
  const t = useTranslations("ai");

  return (
    <Page title={t("title")} subtitle={t("subtitle")} breadcrumb={breadcrumb} actions={actions}>
      <div className="space-y-5">
        <SectionTabs
          items={[
            { href: PATHS.AI.ROOT, label: t("tabs.overview") },
            { href: PATHS.AI.PRODUCTS, label: t("tabs.products") },
            { href: PATHS.AI.PROVIDERS, label: t("tabs.providers") },
            { href: PATHS.AI.BUDGETS, label: t("tabs.budgets") },
            { href: PATHS.AI.AGENTS, label: t("tabs.agents") },
          ]}
        />
        {children}
      </div>
    </Page>
  );
};
