"use client";

import { useState, type ReactNode } from "react";
import { Pencil } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { isPartnerRelation, isProductRelation } from "../constants/project.constants";
import type { ProjectDetail } from "../types/project.type";
import { ProjectPartnerLinksEditor } from "./links/ProjectPartnerLinksEditor";
import { ProjectProductLinksEditor } from "./links/ProjectProductLinksEditor";

interface LinkRow {
  id: number;
  code: string;
  name: string;
  relationLabel: string;
  notes?: string | null;
}

const LinkSection = ({
  title,
  action,
  className,
  children,
}: {
  title: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}) => (
  <section
    className={cn("border-border bg-card rounded-2xl border px-5 py-4 shadow-2xs", className)}
  >
    <div className="flex items-center justify-between gap-3">
      <h3 className="text-foreground text-base font-semibold">{title}</h3>
      {action}
    </div>
    {children}
  </section>
);

const EditLinksButton = ({ label, onClick }: { label: string; onClick: () => void }) => (
  <AppButton
    type="button"
    size="sm"
    variant="outline"
    leftIcon={<Pencil className="size-3.5" />}
    onClick={onClick}
  >
    {label}
  </AppButton>
);

const LinkList = ({ rows }: { rows: LinkRow[] }) => {
  const t = useTranslations("projects.links");

  if (rows.length === 0) {
    return <p className="text-muted-foreground mt-2 text-sm">{t("empty")}</p>;
  }

  return (
    <ul className="divide-border mt-2 divide-y">
      {rows.map((row) => (
        <li
          key={`${row.id}-${row.relationLabel}`}
          className="flex items-baseline justify-between gap-3 py-3"
        >
          <div className="min-w-0">
            <p className="text-primary font-mono text-xs font-semibold">{row.code}</p>
            <p className="text-foreground text-sm leading-snug font-semibold">{row.name}</p>
            {Boolean(row.notes) && (
              <TruncatedText
                text={row.notes!}
                lines={2}
                className="text-muted-foreground mt-0.5 text-xs"
              />
            )}
          </div>
          <span className="text-muted-foreground shrink-0 text-xs font-medium">
            {row.relationLabel}
          </span>
        </li>
      ))}
    </ul>
  );
};

interface ProjectLinksPanelProps {
  project: ProjectDetail;
  canUpdate: boolean;
}

export const ProjectLinksPanel = ({ project, canUpdate }: ProjectLinksPanelProps) => {
  const t = useTranslations("projects.links");
  const tRelations = useTranslations("projects.partnerRelations");
  const tProductRelations = useTranslations("projects.productRelations");
  const { can } = usePermissions();
  const [isEditingProducts, setEditingProducts] = useState(false);
  const [isEditingPartners, setEditingPartners] = useState(false);

  const products = project.products ?? [];
  const partners = project.partners ?? [];
  const relationLabel = (value: string) => (isPartnerRelation(value) ? tRelations(value) : value);
  const productRelationLabel = (value: string) =>
    isProductRelation(value) ? tProductRelations(value) : value;

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <LinkSection
        title={t("products")}
        className={cn(isEditingProducts && "lg:col-span-2")}
        action={
          canUpdate &&
          !isEditingProducts && (
            <EditLinksButton label={t("editProducts")} onClick={() => setEditingProducts(true)} />
          )
        }
      >
        {isEditingProducts ? (
          <ProjectProductLinksEditor
            projectId={String(project.id)}
            links={products}
            canSearchProducts={can("Product.ReadAll")}
            onClose={() => setEditingProducts(false)}
          />
        ) : (
          <LinkList
            rows={products.map((item) => ({
              id: item.productId,
              code: item.productCode,
              name: item.productName,
              relationLabel: productRelationLabel(item.relationType),
            }))}
          />
        )}
      </LinkSection>

      <LinkSection
        title={t("partners")}
        className={cn(isEditingPartners && "lg:col-span-2")}
        action={
          canUpdate &&
          !isEditingPartners && (
            <EditLinksButton label={t("editPartners")} onClick={() => setEditingPartners(true)} />
          )
        }
      >
        {isEditingPartners ? (
          <ProjectPartnerLinksEditor
            projectId={String(project.id)}
            links={partners}
            canSearchPartners={can("Partner.ReadAll")}
            onClose={() => setEditingPartners(false)}
          />
        ) : (
          <LinkList
            rows={partners.map((item) => ({
              id: item.partnerId,
              code: item.partnerCode,
              name: item.partnerName,
              relationLabel: relationLabel(item.relationType),
              notes: item.notes,
            }))}
          />
        )}
      </LinkSection>
    </div>
  );
};
