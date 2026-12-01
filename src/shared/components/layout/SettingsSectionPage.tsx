"use client";

import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { PATHS } from "@/shared/config/paths";
import { Page, type BreadcrumbItem } from "./Page";
import { SectionTabs, type SectionTabItem } from "./SectionTabs";

export interface SettingsSectionPageProps {
  subtitle?: string;
  actions?: ReactNode;
  breadcrumb?: readonly BreadcrumbItem[];
  children: ReactNode;
}

/**
 * Khung chung Phân hệ 6 — Cấu hình hệ thống:
 * 1 mục sidebar → Phân quyền (`/roles`) | Tài khoản (`/users`) | Lĩnh vực (`/industries`) | Nhật ký (`/audits`).
 * Chỉ hiện tab mà tài khoản có quyền `*.ReadAll`.
 */
// shortcut: flat SectionTabs while settings has 4 screens, group sub-tabs once 6.1/6.5 land
export const SettingsSectionPage = ({
  subtitle,
  actions,
  breadcrumb,
  children,
}: SettingsSectionPageProps) => {
  const t = useTranslations("settings");
  const tNav = useTranslations("nav");
  const { can } = usePermissions();

  const items: SectionTabItem[] = [
    ...(can("Project.ReadAll") ? [{ href: PATHS.PROJECTS.ROOT, label: tNav("projects") }] : []),
    ...(can("Role.ReadAll") ? [{ href: PATHS.ROLES.ROOT, label: tNav("roles") }] : []),
    ...(can("User.ReadAll") ? [{ href: PATHS.USERS.ROOT, label: tNav("users") }] : []),
    ...(can("Industry.ReadAll")
      ? [{ href: PATHS.INDUSTRIES.ROOT, label: tNav("industries") }]
      : []),
    ...(can("AuditLog.ReadAll") ? [{ href: PATHS.AUDITS.ROOT, label: tNav("audits") }] : []),
  ];

  return (
    <Page
      title={t("title")}
      subtitle={subtitle ?? t("subtitle")}
      breadcrumb={breadcrumb}
      actions={actions}
    >
      <div className="space-y-5">
        {items.length > 0 && <SectionTabs items={items} />}
        {children}
      </div>
    </Page>
  );
};
