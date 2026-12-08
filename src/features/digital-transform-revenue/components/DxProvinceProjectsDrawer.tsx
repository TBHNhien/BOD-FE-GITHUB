"use client";

import Link from "next/link";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, EmptyState, FormDrawer } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { DxProjectItem } from "../types/digital-transform-revenue.type";

interface DxProvinceProjectsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  provinceName: string;
  projects: readonly DxProjectItem[];
}

export const DxProvinceProjectsDrawer = ({
  open,
  onOpenChange,
  provinceName,
  projects,
}: DxProvinceProjectsDrawerProps) => {
  const t = useTranslations("digitalTransformRevenue");
  const tCommon = useTranslations("common");

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={provinceName || t("drillTitle")}
      icon={<MapPin className="size-4" aria-hidden />}
      footer={
        <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
          {tCommon("close")}
        </AppButton>
      }
    >
      {projects.length === 0 ? (
        <EmptyState title={t("emptyProjectsTitle")} description={t("emptyProjectsDescription")} />
      ) : (
        <ul className="divide-border divide-y">
          {projects.map((project) => (
            <li
              key={project.id}
              className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 space-y-0.5">
                <Link
                  href={PATHS.DX_PROJECTS.DETAIL(project.id)}
                  className="text-foreground text-sm font-semibold"
                >
                  {project.name}
                </Link>
                <p className="text-muted-foreground font-mono text-xs">{project.code}</p>
              </div>
              <span className="text-foreground text-sm font-bold tabular-nums">
                {formatVndCurrency(project.revenue)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </FormDrawer>
  );
};
