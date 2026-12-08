import { ArrowDownRight, ArrowUpRight, BarChart3, Layers, Users, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { StatusBadge, TruncatedText } from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatNumber, formatSignedPercent, formatVndCurrency } from "@/shared/utils/format.utils";
import { breakLabelNote } from "@/shared/utils/label.utils";
import type { SaasProductStatus } from "../saas.mock";
import type { SaasPortfolioProductDto } from "../types/saas.type";
import { SaasProductIcon } from "./SaasProductIcon";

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
  developing: "info",
};

const computeMomGrowth = (monthly: readonly (number | null)[]): number | null => {
  const nonNull = monthly.filter(
    (value): value is number => value !== null && Number.isFinite(value),
  );
  if (nonNull.length < 2) return null;
  const cur = nonNull[nonNull.length - 1];
  const prev = nonNull[nonNull.length - 2];
  if (prev <= 0) return null;
  return Math.round(((cur - prev) / prev) * 1000) / 10;
};

const MiniSparkline = ({
  values,
  ariaLabel,
  positive = true,
}: {
  values: readonly number[];
  ariaLabel: string;
  positive?: boolean;
}) => {
  const w = 96;
  const h = 28;
  const pad = 3;
  const strokeColor = positive ? "var(--success)" : "var(--destructive)";

  if (values.length < 2) {
    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={ariaLabel}
        className="h-7 w-full max-w-24"
      >
        <line
          x1={pad}
          x2={w - pad}
          y1={h / 2}
          y2={h / 2}
          stroke="var(--border)"
          strokeWidth={1.5}
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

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
      <polygon points={areaPoints} fill={strokeColor} opacity={0.14} />
      <polyline
        points={points.join(" ")}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

interface SaasProductCardProps {
  product: SaasPortfolioProductDto;
  onOpen: (product: SaasPortfolioProductDto) => void;
}

/** Thẻ sản phẩm SaaS 5 cột chỉ số (KH · Doanh thu · MRR · ARR · Sparkline MoM) từ API thật. */
export const SaasProductCard = ({ product, onOpen }: SaasProductCardProps) => {
  const t = useTranslations("saas.card");
  const tStatus = useTranslations("saas.status");

  const statusKey = mapSaasProductStatus(product.status);
  const customers = product.customers ?? 0;
  const revenue = product.revenue ?? 0;
  const mrr = product.mrr ?? 0;
  const arr = product.arr ?? 0;

  const sparklineValues = (product.monthlyRevenue ?? []).filter(
    (v): v is number => v !== null && Number.isFinite(v),
  );
  const momGrowth = computeMomGrowth(product.monthlyRevenue ?? []);
  const isPositive = momGrowth === null || momGrowth >= 0;

  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      className="focus-visible:ring-ring border-border bg-card hover:bg-muted/40 @container w-full cursor-pointer space-y-4 rounded-2xl border p-4 text-left shadow-2xs transition-colors outline-none focus-visible:ring-2 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="text-primary flex size-9 shrink-0 items-center justify-center sm:size-10">
            <SaasProductIcon productId={product.code.toLowerCase()} className="size-7 sm:size-8" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
              {product.name}
            </h3>
            {Boolean(product.description) && (
              <TruncatedText
                text={product.description ?? ""}
                lines={2}
                className="text-muted-foreground text-xs leading-relaxed"
              />
            )}
          </div>
        </div>
        <StatusBadge tone={STATUS_TONE[statusKey]} className="shrink-0 whitespace-nowrap">
          {tStatus(statusKey)}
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
              {formatVndCurrency(revenue)}
            </dd>
            <dt className="text-muted-foreground text-xs leading-snug">{t("revenue")}</dt>
          </div>
        </div>

        <div className="flex items-start gap-1.5">
          <Wallet className="text-primary mt-0.5 size-4 shrink-0" aria-hidden />
          <div className="min-w-0 space-y-0.5">
            <dd className="text-foreground text-sm leading-tight font-bold tabular-nums">
              {formatVndCurrency(mrr)}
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
              {formatVndCurrency(arr)}
            </dd>
            <dt className="text-muted-foreground text-xs leading-snug whitespace-pre-line">
              {breakLabelNote(t("arr"))}
            </dt>
          </div>
        </div>

        <div className="col-span-2 flex flex-row items-center justify-between gap-2 @min-[32rem]:col-span-1 @min-[32rem]:flex-col @min-[32rem]:items-end @min-[32rem]:gap-0.5">
          <MiniSparkline
            values={sparklineValues}
            positive={isPositive}
            ariaLabel={t("shareAria", { name: product.name })}
          />
          <div className="flex items-center gap-1.5 @min-[32rem]:flex-col @min-[32rem]:items-end @min-[32rem]:gap-0.5">
            <p
              className={cn(
                "inline-flex items-center gap-0.5 text-xs font-bold tabular-nums",
                momGrowth === null
                  ? "text-muted-foreground"
                  : isPositive
                    ? "text-success"
                    : "text-destructive",
              )}
            >
              {momGrowth !== null &&
                (isPositive ? (
                  <ArrowUpRight className="size-3.5 shrink-0" aria-hidden />
                ) : (
                  <ArrowDownRight className="size-3.5 shrink-0" aria-hidden />
                ))}
              {formatSignedPercent(momGrowth, "—")}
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
