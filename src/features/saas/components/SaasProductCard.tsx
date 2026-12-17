import {
  ArrowDownRight,
  ArrowUpRight,
  ChartColumnIncreasing,
  Coins,
  Layers,
  Repeat,
  Target,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { CardMetricGrid, StatusBadge } from "@/shared/components";
import type { StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatSignedPercent } from "@/shared/utils/format.utils";
import type { SaasProductStatus } from "../saas.mock";
import type { SaasPortfolioProductDto } from "../types/saas.type";
import { formatSaasFinancialAmount } from "../utils/saas-financials";
import { SaasProductIcon } from "./SaasProductIcon";

const BILLION = 1_000_000_000;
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
  const w = 120;
  const h = 36;
  const pad = 3;
  const strokeColor = positive ? "var(--success)" : "var(--destructive)";

  if (values.length < 2) {
    return (
      <svg
        viewBox={`0 0 ${w} ${h}`}
        role="img"
        aria-label={ariaLabel}
        className="h-9 w-full max-w-36"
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
      className="h-9 w-full max-w-36"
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

/**
 * Thẻ sản phẩm: trạng thái, xu hướng doanh thu, bốn chỉ số tài chính và MRR.
 */
export const SaasProductCard = ({ product, onOpen }: SaasProductCardProps) => {
  const t = useTranslations("saas.card");
  const tStatus = useTranslations("saas.status");
  const tFinance = useTranslations("projectBase.portfolio.list");

  const statusKey = mapSaasProductStatus(product.status);
  const { mrr } = product;

  const sparklineValues = (product.monthlyRevenue ?? []).filter(
    (v): v is number => v !== null && Number.isFinite(v),
  );
  const momGrowth = computeMomGrowth(product.monthlyRevenue ?? []);
  const isPositive = momGrowth === null || momGrowth >= 0;

  return (
    <button
      type="button"
      onClick={() => onOpen(product)}
      className="focus-visible:ring-ring border-border bg-card hover:border-primary/45 @container w-full cursor-pointer space-y-3.5 rounded-2xl border p-5 text-left shadow-2xs transition-[transform,border-color,box-shadow,background-color] duration-250 ease-[var(--ease-macos)] outline-none hover:-translate-y-0.5 hover:shadow-[0_8px_22px_-6px_rgba(23,37,30,0.10),0_2px_6px_-2px_rgba(12,130,83,0.08)] focus-visible:ring-2 active:translate-y-0 active:scale-[0.985]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <SaasProductIcon
            productId={product.code.toLowerCase()}
            productName={product.name}
            className="size-5"
          />
          <h3 className="text-foreground min-w-0 text-base leading-snug font-bold tracking-tight">
            {product.name}
          </h3>
        </div>
        <StatusBadge tone={STATUS_TONE[statusKey]} className="shrink-0 whitespace-nowrap">
          {tStatus(statusKey)}
        </StatusBadge>
      </div>

      <div className="border-border/70 flex items-center justify-between gap-3 border-t pt-3.5">
        <MiniSparkline
          values={sparklineValues}
          positive={isPositive}
          ariaLabel={t("shareAria", { name: product.name })}
        />
        <div className="flex shrink-0 flex-col items-end gap-0.5">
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
          <p className="text-muted-foreground text-right text-xs leading-snug whitespace-pre-line">
            {t("vsLastMonth")}
          </p>
        </div>
      </div>

      <div className="border-border space-y-2.5 border-t pt-3">
        <CardMetricGrid
          metrics={FINANCE_METRICS.map(({ key, field, icon }) => ({
            icon,
            label: tFinance(key),
            value: formatSaasFinancialAmount(product.financials?.[field]),
          }))}
        />
        <dl className="border-border flex items-center justify-between gap-3 border-t pt-3">
          <dt className="text-muted-foreground inline-flex min-w-0 items-center gap-2 text-xs">
            <Repeat aria-hidden className="text-primary size-3.5 shrink-0" />
            {t("mrr")}
          </dt>
          <dd className="text-foreground shrink-0 text-sm font-bold tabular-nums">
            {mrr == null ? "—" : formatBillionVnd(mrr / BILLION)}
          </dd>
        </dl>
      </div>
    </button>
  );
};
