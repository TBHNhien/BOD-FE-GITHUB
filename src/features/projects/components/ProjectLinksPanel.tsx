"use client";

import { useTranslations } from "next-intl";
import { TruncatedText } from "@/shared/components";
import type { ProjectDetail } from "../types/project.type";

const LinkList = ({
  title,
  rows,
}: {
  title: string;
  rows: { id: number; code: string; name: string; relationType: string }[];
}) => {
  const t = useTranslations("projects.links");

  return (
    <section className="border-border bg-card rounded-2xl border px-5 py-4 shadow-2xs">
      <h3 className="text-foreground text-base font-semibold">{title}</h3>
      {rows.length === 0 ? (
        <p className="text-muted-foreground mt-2 text-sm">{t("empty")}</p>
      ) : (
        <ul className="divide-border mt-2 divide-y">
          {rows.map((row) => (
            <li
              key={`${row.id}-${row.relationType}`}
              className="flex items-baseline justify-between gap-3 py-3"
            >
              <div className="min-w-0">
                <p className="text-primary font-mono text-xs font-semibold">{row.code}</p>
                <p className="text-foreground text-sm leading-snug font-semibold">{row.name}</p>
              </div>
              <TruncatedText
                text={row.relationType}
                lines={1}
                className="text-muted-foreground text-xs"
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export const ProjectLinksPanel = ({ project }: { project: ProjectDetail }) => {
  const t = useTranslations("projects.links");

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <LinkList
        title={t("products")}
        rows={(project.products ?? []).map((item) => ({
          id: item.productId,
          code: item.productCode,
          name: item.productName,
          relationType: item.relationType,
        }))}
      />
      <LinkList
        title={t("partners")}
        rows={(project.partners ?? []).map((item) => ({
          id: item.partnerId,
          code: item.partnerCode,
          name: item.partnerName,
          relationType: item.relationType,
        }))}
      />
    </div>
  );
};
