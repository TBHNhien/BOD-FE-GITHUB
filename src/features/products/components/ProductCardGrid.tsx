"use client";

import { ExternalLink, Layers, Package, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { RowActionsMenu, StatusBadge, TruncatedText } from "@/shared/components";
import { resolveProductStatusTone } from "../configs/product.columns";
import {
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
  type KnownPricingModel,
  type KnownProductStatus,
} from "../constants/product.constants";
import type { ProductOwnerOption, ProductRecord } from "../types/product.type";
import { ProductIndustryBadges } from "./ProductIndustryBadges";

const isKnownStatus = (val: string): val is KnownProductStatus =>
  (PRODUCT_STATUS_PRESETS as readonly string[]).includes(val);

const isKnownPricing = (val: string): val is KnownPricingModel =>
  (PRODUCT_PRICING_MODEL_PRESETS as readonly string[]).includes(val);

interface ProductCardGridProps {
  items: ProductRecord[];
  ownersMap: ReadonlyMap<number, ProductOwnerOption>;
  canUpdate: boolean;
  canDelete: boolean;
  onOpenDetail: (product: ProductRecord) => void;
  onDelete: (product: ProductRecord) => void;
}

/** Danh sách thẻ xếp dọc chỉ dành riêng cho màn hình Mobile (< 768px, md:hidden). */
export const ProductCardGrid = ({
  items,
  ownersMap,
  canUpdate,
  canDelete,
  onOpenDetail,
  onDelete,
}: ProductCardGridProps) => {
  const tProducts = useTranslations("products");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");
  const tHints = useTranslations("products.hints");

  return (
    <div className="space-y-3 md:hidden">
      {items.map((prd) => {
        const statusLabel = isKnownStatus(prd.status) ? tStatus(prd.status) : prd.status;
        const pricingLabel =
          prd.pricingModel && isKnownPricing(prd.pricingModel)
            ? tPricing(prd.pricingModel)
            : (prd.pricingModel ?? tHints("notSet"));

        const owner = prd.ownerUserId ? ownersMap.get(prd.ownerUserId) : undefined;
        let ownerLabel = tHints("noOwner");
        if (owner) {
          ownerLabel = owner.fullName;
        } else if (prd.ownerUserId) {
          ownerLabel = `#${prd.ownerUserId}`;
        }

        return (
          <div
            key={prd.id}
            tabIndex={0}
            onClick={() => onOpenDetail(prd)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpenDetail(prd);
              }
            }}
            className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex cursor-pointer flex-col justify-between rounded-2xl border p-4 shadow-2xs transition-colors outline-none"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3">
                  <div className="bg-brand-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                    <Package className="size-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-primary font-mono text-xs font-semibold">{prd.code}</div>
                    <h3 className="text-foreground text-base font-bold">{prd.name}</h3>
                  </div>
                </div>

                <div
                  className="flex shrink-0 items-center gap-1"
                  onClick={(e) => e.stopPropagation()}
                >
                  <StatusBadge
                    className="shrink-0 whitespace-nowrap"
                    tone={resolveProductStatusTone(prd.status)}
                  >
                    {statusLabel}
                  </StatusBadge>
                  <RowActionsMenu
                    onEdit={() => onOpenDetail(prd)}
                    readOnly={!canUpdate}
                    onDelete={canDelete ? () => onDelete(prd) : undefined}
                  />
                </div>
              </div>

              {Boolean(prd.description) && (
                <TruncatedText
                  text={prd.description!}
                  lines={2}
                  className="text-muted-foreground mt-3 text-xs leading-relaxed"
                />
              )}

              <ProductIndustryBadges industries={prd.industries} className="mt-3" />
            </div>

            <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs tabular-nums">
              <div className="text-muted-foreground inline-flex items-center gap-1.5">
                <User className="text-primary size-3.5 shrink-0" />
                <span className="text-foreground font-medium">{ownerLabel}</span>
              </div>

              <div className="inline-flex items-center gap-2.5">
                <span className="text-muted-foreground inline-flex items-center gap-1.5">
                  <Layers className="size-3.5 shrink-0" />
                  <span className="text-foreground font-semibold">{pricingLabel}</span>
                </span>

                {Boolean(prd.demoUrl) && (
                  <a
                    href={prd.demoUrl!}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-primary hover:text-primary/80 inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
                  >
                    <span>{tProducts("openDemo")}</span>
                    <ExternalLink className="size-3.5 shrink-0" />
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
