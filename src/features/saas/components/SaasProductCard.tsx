import { ArrowUpRight, BarChart3, Layers, Users, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, TruncatedText } from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { breakLabelNote } from "@/shared/utils/label.utils";
import type { SaasProductItem, SaasProductStatus } from "../saas.mock";
import { SaasProductIcon } from "./SaasProductIcon";

const STATUS_TONE: Record<SaasProductStatus, StatusTone> = {
  active: "success",
  deploying: "warning",
  developing: "info",
};

const PRODUCT_ICON_COLOR: Record<string, string> = {
  "crm-callcenter": "text-success",
  cdp: "text-chart-5",
  "kpi-hrm": "text-warning",
  "data-warehouse": "text-chart-4",
  "ecommerce-pos": "text-success",
  "ai-chatbot": "text-chart-4",
  "context-hub": "text-chart-5",
  "smart-contract": "text-warning",
};

const MiniSparkline = ({ values, ariaLabel }: { values: readonly number[]; ariaLabel: string }) => {
  const w = 96;
  const h = 28;
  const pad = 3;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = Math.max(0.01, max - min);
  const step = (w - pad * 2) / Math.max(1, values.length - 1);
  const points = values.map((v, i) => {
    const x = pad + i * step;
    const y = h - pad - ((v - min) / span) * (h - pad * 2);
    return `${x},${y}`;
  });
  const areaPoints = `${pad},${h - pad} ${points.join(" ")} ${w - pad},${h - pad}`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      role="img"
      aria-label={ariaLabel}
      className="h-7 w-full max-w-24"
    >
      <polygon points={areaPoints} fill="var(--success)" opacity={0.14} />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke="var(--success)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface SaasProductCardProps {
  product: SaasProductItem;
  scaleFactor?: number;
  onOpen: (product: SaasProductItem) => void;
}

/** Thẻ sản phẩm SaaS 5 cột chỉ số (KH · Doanh thu · MRR · ARR · Sparkline tăng trưởng) chuẩn thiết kế BOD. */
export const SaasProductCard = ({ product, scaleFactor = 1, onOpen }: SaasProductCardProps) => {
  const t = useTranslations("saas.card");
  const tStatus = useTranslations("saas.status");

  const revenue = Math.round(product.revenueBillion * scaleFactor * 100) / 100;
  const mrr = Math.round(product.mrrMillion * scaleFactor * 10) / 10;
  const arr = Math.round(product.arrBillion * 100) / 100;
  const customers = Math.max(1, Math.round(product.customers));
  // shortcut: BE chưa có khách hàng/MRR/ARR theo sản phẩm — thẻ luôn có số mẫu nên luôn gắn mock.
  const isMock = true;

  return (
    <button
      type="button"
      data-mock={isMock || undefined}
      onClick={() => onOpen(product)}
      className={cn(
        "focus-visible:ring-ring @container w-full cursor-pointer space-y-4 rounded-2xl border p-4 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2 sm:p-5",
        isMock
          ? "border-warning/90 bg-warning-soft/25 hover:bg-warning-soft/40 border-dashed"
          : "border-border bg-card hover:bg-muted/40",
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span
            className={cn(
              "flex size-9 shrink-0 items-center justify-center sm:size-10",
              PRODUCT_ICON_COLOR[product.id] ?? "text-primary",
            )}
          >
            <SaasProductIcon productId={product.id} className="size-7 sm:size-8" />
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

      <dl className="border-border/70 grid grid-cols-2 items-start gap-3 border-t pt-3.5 @min-[32rem]:grid-cols-5">
        <div className="flex items-start gap-1.5">
          <Users className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
          <div className="min-w-0 space-y-0.5">
            <dd className="text-foreground text-sm leading-tight font-bold tabular-nums">
              {formatNumber(customers)}
            </dd>
            <dt className="text-muted-foreground text-xs leading-snug">{t("customers")}</dt>
          </div>
        </div>

        <div className="flex items-start gap-1.5">
          <Layers className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
          <div className="min-w-0 space-y-0.5">
            <dd className="text-foreground text-sm leading-tight font-bold tabular-nums">
              {t("billion", { value: formatDecimal(revenue) })}
            </dd>
            <dt className="text-muted-foreground text-xs leading-snug">{t("revenue")}</dt>
          </div>
        </div>

        <div className="flex items-start gap-1.5">
          <Wallet className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
          <div className="min-w-0 space-y-0.5">
            <dd className="text-foreground text-sm leading-tight font-bold tabular-nums">
              {t("million", { value: formatDecimal(mrr) })}
            </dd>
            <dt className="text-muted-foreground text-xs leading-snug whitespace-pre-line">
              {breakLabelNote(t("mrr"))}
            </dt>
          </div>
        </div>

        <div className="flex items-start gap-1.5">
          <BarChart3 className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
          <div className="min-w-0 space-y-0.5">
            <dd className="text-foreground text-sm leading-tight font-bold tabular-nums">
              {t("billion", { value: formatDecimal(arr) })}
            </dd>
            <dt className="text-muted-foreground text-xs leading-snug whitespace-pre-line">
              {breakLabelNote(t("arr"))}
            </dt>
          </div>
        </div>

        <div className="col-span-2 flex flex-row items-center justify-between gap-2 @min-[32rem]:col-span-1 @min-[32rem]:flex-col @min-[32rem]:items-end @min-[32rem]:gap-0.5">
          <MiniSparkline
            values={product.monthlyRevenueBillion}
            ariaLabel={t("shareAria", { name: product.name })}
          />
          <div className="flex items-center gap-1.5 @min-[32rem]:flex-col @min-[32rem]:items-end @min-[32rem]:gap-0.5">
            <p className="text-success inline-flex items-center gap-0.5 text-xs font-bold tabular-nums">
              <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
              {formatSignedPercent(product.revenueGrowthPercent)}
            </p>
            <p className="text-muted-foreground text-xs leading-snug @min-[32rem]:text-right">
              {t("vsLastMonth")}
            </p>
          </div>
        </div>
      </dl>
    </button>
  );
};
