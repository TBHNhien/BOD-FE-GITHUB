import { ChartColumnIncreasing, Coins, Layers, Target } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, CardMetricGrid, StatusBadge } from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import type { SaasProductStatus } from "../saas.mock";
import type { SaasPortfolioProductDto } from "../types/saas.type";
import { formatSaasFinancialAmount } from "../utils/saas-financials";
import { ProductDisplayLogo } from "@/features/products";

const FINANCE_METRICS = [
  { key: "contract", field: "contractValue", icon: Layers },
  { key: "cost", field: "totalCost", icon: Coins },
  { key: "revenue", field: "collectedAmount", icon: ChartColumnIncreasing },
  { key: "profit", field: "profit", icon: Target },
] as const;

export const mapSaasProductStatus = (raw: string): SaasProductStatus => {
  const upper = raw.toUpperCase();
  if (upper.includes("DEV") || upper.includes("DRAFT") || upper.includes("PLAN")) {
    return "developing";
  }
  if (upper.includes("DEPLOY") || upper.includes("BETA") || upper.includes("PILOT")) {
    return "deploying";
  }
  return "active";
};

const STATUS_TONE: Record<SaasProductStatus, StatusTone> = {
  active: "success",
  deploying: "warning",
  developing: "warning",
};

interface SaasProductCardProps {
  product: SaasPortfolioProductDto;
  onOpen?: () => void;
}

export const SaasProductCard = ({ product, onOpen }: SaasProductCardProps) => {
  const t = useTranslations("common");
  const tStatus = useTranslations("saas.status");
  const tFinance = useTranslations("projectBase.portfolio.list");

  const statusKey = mapSaasProductStatus(product.status);

  return (
    <article
      className={cn(
        "border-border bg-card @container relative w-full space-y-3.5 rounded-2xl border p-5 shadow-2xs",
        onOpen && "hover:border-primary/45 transition-colors",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ProductDisplayLogo
            productId={product.id}
            name={product.name}
            logoFileId={product.logoFileId}
          />
          <h3 className="text-foreground min-w-0 text-base leading-snug font-bold tracking-tight">
            {product.name}
          </h3>
        </div>
        <StatusBadge tone={STATUS_TONE[statusKey]} className="shrink-0 whitespace-nowrap">
          {tStatus(statusKey)}
        </StatusBadge>
      </div>

      <div className="border-border space-y-2.5 border-t pt-3">
        <CardMetricGrid
          metrics={FINANCE_METRICS.map(({ key, field, icon }) => ({
            icon,
            label: tFinance(key),
            value: formatSaasFinancialAmount(product.financials?.[field]),
          }))}
        />
        {onOpen && (
          <div className="border-border flex justify-end border-t pt-3">
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              onClick={onOpen}
              aria-label={`${t("view")} ${product.name}`}
              className="after:absolute after:inset-0 after:rounded-2xl active:not-aria-[haspopup]:scale-none"
            >
              {t("view")}
            </AppButton>
          </div>
        )}
      </div>
    </article>
  );
};
