"use client";

import { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { PartnerLinksSection } from "@/features/partners";
import { usePermissions } from "@/shared/auth/use-permissions";
import { LinkList, LinkSection, LinkSectionEditButton } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { isProductRelation } from "../constants/project.constants";
import { projectKeys } from "../queries/project.queries";
import { replaceProjectPartners } from "../services/project.service";
import type { ProjectDetail } from "../types/project.type";
import { ProjectProductLinksEditor } from "./links/ProjectProductLinksEditor";

interface ProjectLinksPanelProps {
  project: ProjectDetail;
  canUpdate: boolean;
}

export const ProjectLinksPanel = ({
  project,
  canUpdate,
  onBindProductSubmit,
}: ProjectLinksPanelProps & {
  onBindProductSubmit?: (submit: (() => void) | null) => void;
}) => {
  const t = useTranslations("projects.links");
  const tProductRelations = useTranslations("projects.productRelations");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const [isEditingProducts, setEditingProducts] = useState(false);

  const projectId = String(project.id);
  const products = project.products ?? [];
  const productRelationLabel = (value: string) =>
    isProductRelation(value) ? tProductRelations(value) : value;
  const canOpenProduct = can("Product.Read");

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <LinkSection
        title={t("products")}
        className={cn(isEditingProducts && "lg:col-span-2")}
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

      <PartnerLinksSection
        links={project.partners ?? []}
        canUpdate={canUpdate}
        editingClassName="lg:col-span-2"
        save={(items) => replaceProjectPartners(projectId, items)}
        onSaved={() =>
          queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true })
        }
      />
    </div>
  );
};
