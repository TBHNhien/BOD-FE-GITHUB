"use client";

import { useTranslations } from "next-intl";
import { StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { ProductIndustry } from "../types/product.type";

interface ProductIndustryBadgesProps {
  industries: readonly ProductIndustry[] | undefined;
  className?: string;
}

/** Hiển thị đầy đủ mọi lĩnh vực đã gắn (contract yêu cầu không cắt bớt). */
export const ProductIndustryBadges = ({ industries, className }: ProductIndustryBadgesProps) => {
  const tHints = useTranslations("products.hints");
  const list = industries ?? [];

  if (list.length === 0) {
    return (
      <span className={cn("text-muted-foreground text-xs", className)}>
        {tHints("noIndustryLinked")}
      </span>
    );
  }

  return (
    <div className={cn("flex max-w-44 min-w-28 flex-wrap gap-1.5 whitespace-normal", className)}>
      {list.map((industry) => (
        <StatusBadge key={industry.id} tone="neutral" className="whitespace-nowrap">
          {industry.name}
        </StatusBadge>
      ))}
    </div>
  );
};
