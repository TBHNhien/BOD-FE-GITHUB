"use client";

import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { LinkList, LinkSection, StatusBadge } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { isPartnerRelation } from "../constants/partner.constants";
import type { PartnerDetail } from "../types/partner.type";

/**
 * Sản phẩm và Dự án mà đối tác tham gia (chỉ đọc — sửa liên kết tại màn Sản phẩm/Dự án).
 * Mỗi vai trò là một dòng, khóa dòng là cặp (id, relationType).
 */
export const PartnerUsagePanel = ({ partner }: { partner: PartnerDetail }) => {
  const t = useTranslations("partners.usage");
  const tRelations = useTranslations("partners.relations");
  const tProductStatus = useTranslations("products.status");
  const tProjectStatus = useTranslations("projects.status");
  const { can } = usePermissions();

  const relationLabel = (value: string) => (isPartnerRelation(value) ? tRelations(value) : value);
  // Trạng thái lạ (chưa có nhãn) hiển thị nguyên văn thay vì báo lỗi thiếu key.
  const productStatus = (value: string) =>
    tProductStatus.has(value as never) ? tProductStatus(value as never) : value;
  const projectStatus = (value: string) =>
    tProjectStatus.has(value as never) ? tProjectStatus(value as never) : value;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <LinkSection title={t("productsTitle")}>
        <LinkList
          emptyText={t("noProducts")}
          rows={partner.products.map((item) => ({
            key: `${item.id}|${item.relationType}`,
            code: item.code,
            name: item.name,
            relationLabel: relationLabel(item.relationType),
            href: can("Product.Read") ? PATHS.PRODUCTS.DETAIL(item.id) : undefined,
            aside: (
              <StatusBadge tone="neutral" className="whitespace-nowrap">
                {productStatus(item.status)}
              </StatusBadge>
            ),
          }))}
        />
      </LinkSection>
      <LinkSection title={t("projectsTitle")}>
        <LinkList
          emptyText={t("noProjects")}
          rows={partner.projects.map((item) => ({
            key: `${item.id}|${item.relationType}`,
            code: item.code,
            name: item.name,
            relationLabel: relationLabel(item.relationType),
            href: can("Project.Read") ? PATHS.PROJECTS.DETAIL(item.id) : undefined,
            aside: (
              <StatusBadge tone="neutral" className="whitespace-nowrap">
                {projectStatus(item.status)}
              </StatusBadge>
            ),
          }))}
        />
      </LinkSection>
    </div>
  );
};
