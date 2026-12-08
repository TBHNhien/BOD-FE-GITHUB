"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { LinkList, LinkSection, LinkSectionEditButton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import type { ApiResponse } from "@/shared/types/api.type";
import { cn } from "@/shared/utils/cn";
import { isPartnerRelation } from "../../constants/partner.constants";
import type { PartnerLink, PartnerLinkWriteItem } from "../../types/partner.type";
import { PartnerLinksEditor } from "./PartnerLinksEditor";

export interface PartnerLinksSectionProps {
  links: readonly PartnerLink[];
  canUpdate: boolean;
  save: (items: PartnerLinkWriteItem[]) => Promise<ApiResponse<null>>;
  /** Làm mới dữ liệu chủ (chi tiết Dự án/Sản phẩm) sau khi lưu. */
  onSaved: () => Promise<void> | void;
  className?: string;
  /** Ô mở rộng khi đang sửa (VD: `lg:col-span-2` trong lưới 2 cột). */
  editingClassName?: string;
}

/** Card "Đối tác liên kết": xem danh sách, bấm sửa để thêm/gỡ/đổi vai trò. */
export const PartnerLinksSection = ({
  links,
  canUpdate,
  save,
  onSaved,
  className,
  editingClassName,
}: PartnerLinksSectionProps) => {
  const t = useTranslations("partners.links");
  const tRelations = useTranslations("partners.relations");
  const { can } = usePermissions();
  const [isEditing, setEditing] = useState(false);
  const canOpenPartner = can("Partner.Read");

  return (
    <LinkSection
      title={t("title")}
      className={cn(className, isEditing && editingClassName)}
      action={canUpdate && !isEditing && <LinkSectionEditButton onClick={() => setEditing(true)} />}
    >
      {isEditing ? (
        <PartnerLinksEditor
          links={links}
          canSearchPartners={can("Partner.ReadAll")}
          save={save}
          onSaved={onSaved}
          onClose={() => setEditing(false)}
        />
      ) : (
        <LinkList
          rows={links.map((link) => ({
            key: `${link.partnerId}|${link.relationType}`,
            code: link.partnerCode,
            name: link.partnerName,
            relationLabel: isPartnerRelation(link.relationType)
              ? tRelations(link.relationType)
              : link.relationType,
            notes: link.notes,
            href: canOpenPartner ? PATHS.CRM.PARTNER_DETAIL(link.partnerId) : undefined,
          }))}
        />
      )}
    </LinkSection>
  );
};
