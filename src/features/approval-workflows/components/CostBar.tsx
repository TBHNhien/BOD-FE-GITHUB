"use client";

import { useTranslations } from "next-intl";
import { EXPENSE_CATEGORY_COLORS } from "@/features/company-expenses";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { QUOTATION_CATEGORIES } from "../constants/workflow.constants";
import type { QuotationItem } from "../types/workflow.type";
import { quotationTotal } from "../utils/workflow.utils";

/** Thanh cơ cấu chi phí báo giá: mỗi đoạn màu = một nhóm chi phí (màu cố định như Cơ cấu chi phí ở Tổng quan). */
export const CostBar = ({
  items,
  className,
}: {
  items: readonly QuotationItem[];
  className?: string;
}) => {
  const t = useTranslations("approvalWorkflows");
  const total = quotationTotal(items);

  if (total === 0) {
    return <div aria-hidden className={cn("bg-muted h-2 rounded-full", className)} />;
  }

  return (
    <div
      role="img"
      aria-label={`${t("quotationTotal")}: ${formatVndCurrency(total)}`}
      className={cn("flex h-2 gap-0.5 overflow-hidden rounded-full", className)}
    >
      {QUOTATION_CATEGORIES.map((category) => {
        const sub = quotationTotal(items.filter((item) => item.category === category));
        if (sub === 0) return null;
        return (
          <span
            key={category}
            className="h-full first:rounded-l-full last:rounded-r-full"
            style={{
              width: `${(sub / total) * 100}%`,
              background: EXPENSE_CATEGORY_COLORS[category],
            }}
          />
        );
      })}
    </div>
  );
};
