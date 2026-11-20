"use client";

import type { ReactNode } from "react";
import { FolderKanban, Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { PartnerListItem, PartnerUsageSummary as UsageItem } from "../types/partner.type";

const UsageLine = ({
  icon,
  label,
  items,
}: {
  icon: ReactNode;
  label: string;
  items: readonly UsageItem[];
}) => (
  <div className="flex min-w-0 items-start gap-1.5">
    <span className="text-muted-foreground mt-0.5 shrink-0">{icon}</span>
    <div className="min-w-0">
      <span className="text-foreground text-xs font-semibold tabular-nums">{label}</span>
      <TruncatedText
        text={items.map((item) => item.name).join(", ")}
        lines={1}
        className="text-muted-foreground text-xs"
      />
    </div>
  </div>
);

/** Sản phẩm/Dự án mà đối tác đang tham gia — số lượng kèm tên (hover xem đủ). */
export const PartnerUsageSummary = ({
  partner,
  className,
}: {
  partner: Pick<PartnerListItem, "products" | "projects" | "productCount" | "projectCount">;
  className?: string;
}) => {
  const t = useTranslations("partners.usage");

  if (partner.productCount === 0 && partner.projectCount === 0) {
    return <span className="text-muted-foreground text-xs">{t("none")}</span>;
  }

  return (
    <div className={cn("max-w-48 min-w-36 space-y-1.5 whitespace-normal", className)}>
      {partner.productCount > 0 && (
        <UsageLine
          icon={<Package className="size-3.5" />}
          label={t("products", { count: partner.productCount })}
          items={partner.products}
        />
      )}
      {partner.projectCount > 0 && (
        <UsageLine
          icon={<FolderKanban className="size-3.5" />}
          label={t("projects", { count: partner.projectCount })}
          items={partner.projects}
        />
      )}
    </div>
  );
};
