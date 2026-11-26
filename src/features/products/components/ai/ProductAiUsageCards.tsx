"use client";

import { useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge } from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import type { ProductAiUsage } from "../../types/product-ai.type";
import { formatAiMoney, formatUsageDate } from "../../utils/product-ai.format";

interface ProductAiUsageCardsProps {
  usages: readonly ProductAiUsage[];
  canUpdate: boolean;
  onEdit: (usage: ProductAiUsage) => void;
  onDelete: (usage: ProductAiUsage) => void;
}

export const ProductAiUsageCards = ({
  usages,
  canUpdate,
  onEdit,
  onDelete,
}: ProductAiUsageCardsProps) => {
  const t = useTranslations("products.ai.usage.columns");

  return (
    <ul className="space-y-3 md:hidden">
      {usages.map((usage) => (
        <li
          key={usage.id}
          className="border-border bg-card space-y-3 rounded-2xl border p-4 shadow-2xs"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-0.5">
              <p className="text-muted-foreground text-xs font-medium tabular-nums">
                {formatUsageDate(usage.usageDate)}
              </p>
              <p className="text-foreground text-sm font-semibold">{usage.aiModelDisplayName}</p>
              <p className="text-muted-foreground font-mono text-xs break-all">{usage.taskName}</p>
            </div>
            <RowActionsMenu
              onEdit={() => onEdit(usage)}
              readOnly={!canUpdate}
              onDelete={canUpdate ? () => onDelete(usage) : undefined}
            />
          </div>

          <dl className="grid grid-cols-3 gap-3 text-xs tabular-nums">
            <div>
              <dt className="text-muted-foreground">{t("requests")}</dt>
              <dd className="text-foreground mt-0.5 font-semibold">
                {formatNumber(usage.requestCount)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("tokens")}</dt>
              <dd className="text-foreground mt-0.5 font-semibold">
                {formatNumber(usage.totalTokens)}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">{t("cost")}</dt>
              <dd className="text-foreground mt-0.5 font-semibold">
                {formatAiMoney(usage.cost, usage.currency)}
              </dd>
            </div>
          </dl>

          {usage.errorCount > 0 && (
            <StatusBadge tone="danger">
              {formatNumber(usage.errorCount)} {t("errorsSuffix")}
            </StatusBadge>
          )}
        </li>
      ))}
    </ul>
  );
};
