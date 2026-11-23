"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { PATHS } from "@/shared/config/paths";
import { Page, type BreadcrumbItem } from "./Page";
import { SectionTabs, type SectionTabItem } from "./SectionTabs";

interface AccessSectionPageProps {
  actions?: ReactNode;
  breadcrumb?: readonly BreadcrumbItem[];
  children: ReactNode;
}

/**
 * Khung chung menu Truy cập: 1 mục sidebar → tab Phân quyền (`/roles`) | Tài khoản (`/users`).
 * Tab mặc định / entry ưu tiên Phân quyền. Chỉ hiện tab mà user có `*.ReadAll`.
 */
export const AccessSectionPage = ({ actions, breadcrumb, children }: AccessSectionPageProps) => {
  const t = useTranslations("access");
  const tNav = useTranslations("nav");
  const { can } = usePermissions();

  const items: SectionTabItem[] = [
    ...(can("Role.ReadAll") ? [{ href: PATHS.ROLES.ROOT, label: tNav("roles") }] : []),
    ...(can("User.ReadAll") ? [{ href: PATHS.USERS.ROOT, label: tNav("users") }] : []),
  ];

  return (
    <Page title={t("title")} subtitle={t("subtitle")} breadcrumb={breadcrumb} actions={actions}>
      <div className="space-y-5">
        {items.length > 1 && <SectionTabs items={items} />}
        {children}
      </div>
    </Page>
  );
};
