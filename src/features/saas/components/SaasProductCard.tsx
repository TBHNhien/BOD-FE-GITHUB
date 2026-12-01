"use client";

import { ArrowUpRight, BarChart3, Users, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, StatusBadge, TruncatedText } from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import type { SaasProductItem, SaasProductStatus } from "../saas.mock";
import { SaasProductIcon } from "./SaasProductIcon";

const STATUS_TONE: Record<SaasProductStatus, StatusTone> = {
  active: "success",
  deploying: "warning",
  developing: "info",
};

interface SaasProductCardProps {
  product: SaasProductItem;
  scaleFactor?: number;
  onOpen: (product: SaasProductItem) => void;
}

/**
 * Thẻ sản phẩm SaaS theo Item-First List Rule (`02-design-system-fe.md` mục 5.6):
 * 1 số neo (`Doanh thu lũy kế`), 1 thanh tỷ trọng (`ProgressBar`), 1 badge trạng thái (`StatusBadge`),
 * các chỉ số hỗ trợ (`KH · MRR · ARR`) ngăn bằng hairline `border-t`.
 */
export const SaasProductCard = ({ product, scaleFactor = 1, onOpen }: SaasProductCardProps) => {
  const t = useTranslations("saas.card");
  const tStatus = useTranslations("saas.status");

  const revenue = Math.round(product.revenueBillion * scaleFactor);
  const mrr = Math.round(product.mrrMillion * scaleFactor * 10) / 10;
  const arr = Math.round(product.arrBillion * scaleFactor);
  const customers = Math.round(product.customers * scaleFactor);

  return (
    <button
      type="button"
      data-mock
      onClick={() => onOpen(product)}
      className="border-warning/60 bg-warning-soft/25 hover:bg-warning-soft/40 focus-visible:ring-ring w-full cursor-pointer space-y-4 rounded-2xl border border-dashed p-5 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="bg-success-soft text-success flex size-10 shrink-0 items-center justify-center rounded-full">
            <SaasProductIcon productId={product.id} className="size-5" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {product.name}
            </h3>
            <TruncatedText
              text={product.description}
              lines={2}
              className="text-muted-foreground text-xs leading-relaxed"
            />
          </div>
        </div>
        <StatusBadge tone={STATUS_TONE[product.status]} className="shrink-0 whitespace-nowrap">
          {tStatus(product.status)}
        </StatusBadge>
      </div>

      <div className="space-y-2">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-muted-foreground text-xs font-medium">{t("revenue")}</p>
            <p className="text-foreground text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
              {t("billion", { value: formatNumber(revenue) })}
            </p>
          </div>
          <div className="text-right">
            <p className="text-success inline-flex items-center gap-0.5 text-sm font-bold tabular-nums">
              <ArrowUpRight className="size-3.5" aria-hidden />
              {formatSignedPercent(product.revenueGrowthPercent)}
            </p>
            <p className="text-muted-foreground text-xs">{t("vsLastMonth")}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ProgressBar
            value={product.revenueSharePercent}
            tone="success"
            className="flex-1"
            ariaLabel={t("shareAria", { name: product.name })}
          />
          <span className="text-muted-foreground shrink-0 text-xs font-semibold tabular-nums">
            {formatNumber(product.revenueSharePercent)}%
          </span>
        </div>
      </div>

      <dl className="border-border/70 grid grid-cols-3 gap-3 border-t pt-3.5 text-xs">
        <div className="space-y-0.5">
          <dt className="text-muted-foreground inline-flex items-center gap-1">
            <Users className="text-success size-3.5 shrink-0" aria-hidden />
            {t("customers")}
          </dt>
          <dd className="text-foreground text-sm font-semibold tabular-nums">
            {formatNumber(customers)}
          </dd>
        </div>
        <div className="space-y-0.5">
          <dt className="text-muted-foreground inline-flex items-center gap-1">
            <Wallet className="text-primary size-3.5 shrink-0" aria-hidden />
            {t("mrr")}
          </dt>
          <dd className="text-foreground text-sm font-semibold tabular-nums">
            {t("million", { value: formatDecimal(mrr) })}
          </dd>
        </div>
        <div className="space-y-0.5">
          <dt className="text-muted-foreground inline-flex items-center gap-1">
            <BarChart3 className="text-warning size-3.5 shrink-0" aria-hidden />
            {t("arr")}
          </dt>
          <dd className="text-foreground text-sm font-semibold tabular-nums">
            {t("billion", { value: formatNumber(arr) })}
          </dd>
        </div>
      </dl>
    </button>
  );
};
