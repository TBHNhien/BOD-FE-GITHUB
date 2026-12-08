"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { LinkList, LinkSection, LinkSectionEditButton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { isProductRelation } from "../constants/project.constants";
import type { ProjectDetail } from "../types/project.type";
import { ProjectProductLinksEditor } from "./links/ProjectProductLinksEditor";

interface ProjectLinksPanelProps {
  project: ProjectDetail;
  canUpdate: boolean;
  onBindProductSubmit?: (submit: (() => void) | null) => void;
}

export const ProjectLinksPanel = ({
  project,
  canUpdate,
  onBindProductSubmit,
}: ProjectLinksPanelProps) => {
  const t = useTranslations("projects.links");
  const tProductRelations = useTranslations("projects.productRelations");
  const { can } = usePermissions();
  const [isEditingProducts, setEditingProducts] = useState(false);

  const projectId = String(project.id);
  const products = project.products ?? [];
  const productRelationLabel = (value: string) =>
    isProductRelation(value) ? tProductRelations(value) : value;
  const canOpenProduct = can("Product.Read");

  return (
    <LinkSection
      title={t("products")}
      action={
        canUpdate &&
        !isEditingProducts && <LinkSectionEditButton onClick={() => setEditingProducts(true)} />
      }
    >
      {isEditingProducts ? (
        <ProjectProductLinksEditor
          projectId={projectId}
          expectedProjectRevision={project.projectRevision ?? 0}
          links={products}
          canSearchProducts={can("Product.ReadAll")}
          onClose={() => setEditingProducts(false)}
          onBindSubmit={onBindProductSubmit}
        />
      ) : (
        <LinkList
          rows={products.map((item) => ({
            key: `${item.productId}|${item.relationType}`,
            code: item.productCode,
            name: item.productName,
            relationLabel: productRelationLabel(item.relationType),
            href: canOpenProduct ? PATHS.PRODUCTS.DETAIL(item.productId) : undefined,
          }))}
        />
      )}
    </LinkSection>
  );
};
