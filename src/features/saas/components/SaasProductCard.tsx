import { ChevronRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, ProgressBar, StatusBadge } from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { calculateDonutShare } from "@/shared/utils/donut.utils";
import { formatBillionValue } from "@/shared/utils/format.utils";
import type { SaasProductStatus } from "../saas.mock";
import type { SaasPortfolioProductDto } from "../types/saas.type";
import { formatSaasFinancialAmount, saasMoneyInBillions } from "../utils/saas-financials";
import { ProductDisplayLogo } from "@/features/products";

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
  const tSaas = useTranslations("saas");

  const statusKey = mapSaasProductStatus(product.status);
  const { contractValue = 0, collectedAmount = 0, totalCost, profit } = product.financials ?? {};
  const collectedPercent = contractValue > 0 ? (collectedAmount / contractValue) * 100 : 0;

  return (
    <article
      className={cn(
        "border-border bg-card relative flex w-full flex-col gap-4 rounded-2xl border p-5 shadow-2xs",
        onOpen && "hover:border-primary/45 transition-colors",
      )}
    >
      <div className="flex items-center gap-3">
        <ProductDisplayLogo
          productId={product.id}
          name={product.name}
          logoFileId={product.logoFileId}
        />
        <h3 className="text-foreground min-w-0 flex-1 text-base leading-snug font-bold tracking-tight">
          {product.name}
        </h3>
        {statusKey !== "active" && (
          <StatusBadge tone={STATUS_TONE[statusKey]} className="shrink-0 whitespace-nowrap">
            {tSaas(`status.${statusKey}`)}
          </StatusBadge>
        )}
        {onOpen && (
          <AppButton
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onOpen}
            aria-label={`${t("view")} ${product.name}`}
            className="text-muted-foreground -mr-2 shrink-0 after:absolute after:inset-0 after:rounded-2xl active:not-aria-[haspopup]:scale-none"
          >
            <ChevronRight aria-hidden />
          </AppButton>
        )}
      </div>

      <dl className="mt-auto flex items-center justify-between gap-3">
        <dt className="text-muted-foreground text-xs">{tSaas("pnl.profit")}</dt>
        {/* BE trả null khi còn khoản chưa nhập chi phí: không hiện thành 0 tỷ. */}
        {profit == null ? (
          <dd className="text-muted-foreground text-sm leading-8 font-medium">
            {tSaas("card.costIncomplete")}
          </dd>
        ) : (
          <dd
            className={cn(
              "text-muted-foreground text-2xl leading-8 font-bold tracking-tight tabular-nums",
              profit > 0 && "text-success",
              profit < 0 && "text-destructive",
            )}
          >
            {formatSaasFinancialAmount(profit)}
          </dd>
        )}
      </dl>

      <div className="space-y-2">
        <ProgressBar
          value={collectedPercent}
          className="h-1.5"
          ariaLabel={`${tSaas("pnl.collected")} ${product.name}`}
        />
        <p className="text-muted-foreground flex flex-wrap justify-between gap-x-3 text-xs tabular-nums">
          <span>
            {contractValue > 0
              ? tSaas("card.collectedOf", {
                  collected: formatBillionValue(saasMoneyInBillions(collectedAmount)),
                  total: formatSaasFinancialAmount(contractValue),
                })
              : tSaas("card.noContract")}
          </span>
          {Boolean(totalCost) && (
            <span>
              {tSaas("pnl.cost")}{" "}
              <span className="text-foreground font-semibold">
                {formatSaasFinancialAmount(totalCost)}
              </span>
            </span>
          )}
          {contractValue > 0 && (
            <span className="text-foreground font-semibold">
              {calculateDonutShare(collectedAmount, contractValue)}
            </span>
          )}
        </p>
      </div>
    </article>
  );
};
