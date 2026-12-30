"use client";

import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { canOpenSettingsTab, findSettingsGroup } from "@/shared/config/settings-groups";
import { Page, type BreadcrumbItem } from "./Page";
import { SectionTabs, type SectionTabItem } from "./SectionTabs";

export interface SettingsSectionPageProps {
  title?: string;
  titleIcon?: LucideIcon;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumb?: readonly BreadcrumbItem[];
  children: ReactNode;
}

/**
 * Khung chung Phân hệ 7 — Cấu hình hệ thống: menu con trên sidebar chọn nhóm (7.2 / 7.3 / 7.6),
 * tab ở đầu trang chuyển giữa các màn trong nhóm đó. Chỉ hiện tab mà tài khoản mở được.
 */
export const SettingsSectionPage = ({
  title,
  titleIcon,
  subtitle,
  actions,
  breadcrumb,
  children,
}: SettingsSectionPageProps) => {
  const t = useTranslations("settings");
  const tNav = useTranslations("nav");
  const pathname = usePathname();
  const { can } = usePermissions();

  const items: SectionTabItem[] = (findSettingsGroup(pathname)?.tabs ?? [])
    .filter((tab) => canOpenSettingsTab(tab, can))
    .map((tab) => ({ href: tab.href, label: tNav(tab.labelKey) }));

  return (
    <Page
      title={title ?? t("title")}
      titleIcon={titleIcon}
      subtitle={subtitle ?? t("subtitle")}
      breadcrumb={breadcrumb}
      actions={actions}
    >
      <div className="space-y-5">
        {items.length > 1 && <SectionTabs items={items} />}
        {children}
      </div>
    </Page>
  );
};
