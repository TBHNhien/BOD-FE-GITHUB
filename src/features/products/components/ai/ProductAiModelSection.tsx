"use client";

import { Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  LinkSection,
  RowActionsMenu,
  StatusBadge,
  type StatusTone,
} from "@/shared/components";
import { formatNumber } from "@/shared/utils/format.utils";
import {
  PRODUCT_AI_MODEL_STATUS,
  type ProductAiModel,
  type ProductAiModelStatus,
} from "../../types/product-ai.type";
import { formatAiMoney } from "../../utils/product-ai.format";

const STATUS_TONE: Record<ProductAiModelStatus, StatusTone> = {
  [PRODUCT_AI_MODEL_STATUS.ACTIVE]: "success",
  [PRODUCT_AI_MODEL_STATUS.INACTIVE]: "neutral",
  [PRODUCT_AI_MODEL_STATUS.DEPRECATED]: "danger",
};

interface ProductAiModelSectionProps {
  models: readonly ProductAiModel[];
  canUpdate: boolean;
  onAdd: () => void;
  onEdit: (model: ProductAiModel) => void;
  onDelete: (model: ProductAiModel) => void;
}

const formatPricing = (model: ProductAiModel, unavailable: string): string => {
  const { inputPricePerMillion, cachedInputPricePerMillion, outputPricePerMillion, currency } =
    model;
  const hasAnyPrice =
    inputPricePerMillion !== null ||
    cachedInputPricePerMillion !== null ||
    outputPricePerMillion !== null;
  if (!hasAnyPrice) return unavailable;
  const format = (value: number | null) => (value === null ? "—" : formatAiMoney(value, currency));
  return [
    format(inputPricePerMillion),
    format(cachedInputPricePerMillion),
    format(outputPricePerMillion),
  ].join(" / ");
};

export const ProductAiModelSection = ({
  models,
  canUpdate,
  onAdd,
  onEdit,
  onDelete,
}: ProductAiModelSectionProps) => {
  const t = useTranslations("products.ai.models");
  const tStatus = useTranslations("products.ai.statusLabels");

  return (
    <LinkSection
      title={t("title")}
      action={
        canUpdate ? (
          <AppButton
            type="button"
            size="sm"
            leftIcon={<Plus className="size-3.5" />}
            onClick={onAdd}
          >
            {t("add")}
          </AppButton>
        ) : undefined
      }
    >
      <p className="text-muted-foreground mt-1 text-xs leading-relaxed">{t("description")}</p>

      {models.length === 0 ? (
        <p className="text-muted-foreground mt-3 text-sm">{t("empty")}</p>
      ) : (
        <ul className="divide-border mt-2 divide-y">
          {models.map((model) => (
            <li key={model.id} className="flex items-start justify-between gap-3 py-3">
              <div className="min-w-0 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-foreground text-sm font-semibold">{model.name}</span>
                  <StatusBadge tone={STATUS_TONE[model.status]} className="whitespace-nowrap">
                    {tStatus(model.status)}
                  </StatusBadge>
                </div>
                <p className="text-muted-foreground font-mono text-xs">
                  {model.provider} · {model.modelName}
                </p>
                <p className="text-muted-foreground text-xs tabular-nums">
                  {t("pricing", { value: formatPricing(model, t("noPricing")) })}
                </p>
              </div>

              <div className="flex shrink-0 items-start gap-2">
                <div className="space-y-0.5 text-right tabular-nums">
                  <p className="text-foreground text-xs font-semibold">
                    {t("calls", { count: formatNumber(model.usageSummary.totalRequests) })}
                  </p>
                  <p className="text-muted-foreground text-xs">
                    {formatAiMoney(model.usageSummary.totalCost, model.currency)}
                  </p>
                </div>
                <RowActionsMenu
                  onEdit={() => onEdit(model)}
                  readOnly={!canUpdate}
                  onDelete={canUpdate ? () => onDelete(model) : undefined}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </LinkSection>
  );
};
