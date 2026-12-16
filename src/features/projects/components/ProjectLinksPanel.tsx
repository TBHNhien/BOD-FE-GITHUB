"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { LinkList, LinkSection, LinkSectionEditButton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import type { ProjectDetail } from "../types/project.type";
import {
  ProjectSaasSubscriptionsEditor,
  useSubscriptionRow,
} from "./links/ProjectSaasSubscriptionsEditor";

interface ProjectLinksPanelProps {
  project: ProjectDetail;
  canUpdate: boolean;
  onBindProductSubmit?: (submit: (() => Promise<boolean>) | null) => void;
}

export const ProjectLinksPanel = ({
  project,
  canUpdate,
  onBindProductSubmit,
}: ProjectLinksPanelProps) => {
  const t = useTranslations("projects.links");
  const { can } = usePermissions();
  const [isEditing, setEditing] = useState(false);
  const toRow = useSubscriptionRow();

  const subscriptions = project.saasSubscriptions ?? [];
  const legacyProducts = project.products ?? [];
  // Bộ chọn lọc theo khách hàng chính ĐÃ LƯU; chưa có khách hàng thì khoá.
  const hasCustomer = project.customerPartnerId != null;
  const canOpenProduct = can("Product.Read");

  return (
    <>
      <LinkSection
        title={t("subscriptions")}
        action={
          canUpdate &&
          hasCustomer &&
          !isEditing && <LinkSectionEditButton onClick={() => setEditing(true)} />
        }
      >
        {isEditing ? (
          <ProjectSaasSubscriptionsEditor
            projectId={String(project.id)}
            expectedProjectRevision={project.projectRevision ?? 0}
            assigned={subscriptions}
            onClose={() => setEditing(false)}
            onBindSubmit={onBindProductSubmit}
          />
        ) : (
          <LinkList
            rows={subscriptions.map(toRow)}
            emptyText={hasCustomer ? t("noSubscriptions") : t("customerRequired")}
          />
        )}
      </LinkSection>

      {legacyProducts.length > 0 && (
        <LinkSection title={t("legacyProducts")}>
          <LinkList
            rows={legacyProducts.map((item) => ({
              key: `${item.productId}|${item.relationType}`,
              code: item.productCode,
              name: item.productName,
              relationLabel: t("unknownSubscription"),
              href: canOpenProduct ? PATHS.PRODUCTS.DETAIL(item.productId) : undefined,
            }))}
          />
        </LinkSection>
      )}
    </>
  );
};
