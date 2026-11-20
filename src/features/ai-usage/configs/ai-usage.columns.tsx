import { createColumnHelper } from "@tanstack/react-table";
import { ChevronRight, Pencil } from "lucide-react";
import { AppButton, TruncatedText, type SharedTableFeatures } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatSignedPercent } from "@/shared/utils/format.utils";
import { BudgetStatusBadge, StageBadge } from "../components/AiBadges";
import { BudgetMeter } from "../components/BudgetMeter";
import type {
  AiModelUsageRow,
  AiOverBudgetAction,
  AiPlanQuota,
  AiProductUsageRow,
  AiTenantUsageRow,
} from "../types/ai-usage.type";
import {
  formatPercent,
  formatUsd,
  formatWholePercent,
  percentChange,
} from "../utils/ai-usage.format";

const Dash = () => <span className="text-muted-foreground text-xs">—</span>;

const CostDelta = ({ current, previous }: { current: number; previous: number }) => {
  const change = percentChange(current, previous);
  if (change === null) return <Dash />;
  return (
    <span
      className={cn(
        "text-xs font-semibold whitespace-nowrap",
        change > 0 ? "text-destructive" : "text-success",
      )}
    >
      {formatSignedPercent(change)}
    </span>
  );
};

const BudgetCell = ({ row, label }: { row: AiProductUsageRow; label: string }) => {
  if (row.monthlyBudget === null || row.budgetUsedPercent === null) return <Dash />;
  return (
    <div className="w-44 space-y-1.5">
      <div className="flex justify-between gap-2 text-xs">
        <span className="text-muted-foreground">
          {formatUsd(row.monthToDateCost)} / {formatUsd(row.monthlyBudget)}
        </span>
        <span className="text-foreground font-semibold">
          {formatWholePercent(row.budgetUsedPercent)}
        </span>
      </div>
      <BudgetMeter percent={row.budgetUsedPercent} label={label} />
    </div>
  );
};

/* ---------------------------- Theo sản phẩm ---------------------------- */

const productHelper = createColumnHelper<SharedTableFeatures, AiProductUsageRow>();

type ProductColumnKey =
  | "product"
  | "requests"
  | "tokens"
  | "cost"
  | "share"
  | "change"
  | "successRate"
  | "monthBudget"
  | "status";

export const buildProductUsageColumns = ({
  tCol,
  totalCost,
  detailLabel,
}: {
  tCol: (key: ProductColumnKey) => string;
  totalCost: number;
  detailLabel: string;
}) =>
  productHelper.columns([
    productHelper.accessor("name", {
      header: () => tCol("product"),
      cell: ({ row }) => (
        <div className="max-w-64 min-w-44 space-y-0.5 whitespace-normal">
          <div className="text-foreground font-semibold">{row.original.name}</div>
          <TruncatedText
            text={row.original.description}
            lines={1}
            className="text-muted-foreground text-xs"
          />
        </div>
      ),
    }),
    productHelper.accessor("requests", {
      header: () => tCol("requests"),
      cell: ({ row }) =>
        row.original.budgetStatus === "unused" ? <Dash /> : formatNumber(row.original.requests),
    }),
    productHelper.accessor("tokensMillion", {
      header: () => tCol("tokens"),
      cell: ({ row }) =>
        row.original.budgetStatus === "unused" ? (
          <Dash />
        ) : (
          formatDecimal(row.original.tokensMillion)
        ),
    }),
    productHelper.accessor("cost", {
      header: () => tCol("cost"),
      cell: ({ row }) => (
        <span className="text-foreground font-semibold">{formatUsd(row.original.cost)}</span>
      ),
    }),
    productHelper.display({
      id: "share",
      header: () => tCol("share"),
      cell: ({ row }) =>
        totalCost > 0 ? (
          <span className="text-muted-foreground text-xs">
            {formatPercent((row.original.cost / totalCost) * 100)}
          </span>
        ) : (
          <Dash />
        ),
    }),
    productHelper.display({
      id: "change",
      header: () => tCol("change"),
      cell: ({ row }) => (
        <CostDelta current={row.original.cost} previous={row.original.previousCost} />
      ),
    }),
    productHelper.accessor("successRate", {
      header: () => tCol("successRate"),
      cell: ({ getValue }) => {
        const value = getValue();
        return value === null ? <Dash /> : formatPercent(value);
      },
    }),
    productHelper.display({
      id: "monthBudget",
      header: () => tCol("monthBudget"),
      cell: ({ row }) => <BudgetCell row={row.original} label={tCol("monthBudget")} />,
    }),
    productHelper.accessor("budgetStatus", {
      header: () => tCol("status"),
      cell: ({ getValue }) => <BudgetStatusBadge status={getValue()} />,
    }),
    productHelper.display({
      id: "actions",
      header: () => "",
      cell: () => (
        <ChevronRight aria-label={detailLabel} className="text-muted-foreground ml-auto size-4" />
      ),
    }),
  ]);

/* ---------------------------- Tenant của một sản phẩm ---------------------------- */

const tenantHelper = createColumnHelper<SharedTableFeatures, AiTenantUsageRow>();

type TenantColumnKey =
  "tenant" | "industry" | "stage" | "plan" | "requests" | "cost" | "quota" | "status";

export const buildTenantUsageColumns = ({
  tCol,
  planLabel,
  quotaStatusLabel,
}: {
  tCol: (key: TenantColumnKey) => string;
  planLabel: (plan: AiTenantUsageRow["plan"]) => string;
  quotaStatusLabel: (percent: number) => { label: string; tone: "success" | "warning" | "danger" };
}) =>
  tenantHelper.columns([
    tenantHelper.accessor("name", {
      header: () => tCol("tenant"),
      cell: ({ row }) => (
        <div className="min-w-44 space-y-0.5 whitespace-normal">
          <div className="text-foreground font-semibold">{row.original.name}</div>
          <div className="text-muted-foreground text-xs">{row.original.customerType}</div>
        </div>
      ),
    }),
    tenantHelper.accessor("industry", { header: () => tCol("industry") }),
    tenantHelper.accessor("stage", {
      header: () => tCol("stage"),
      cell: ({ getValue }) => <StageBadge stage={getValue()} />,
    }),
    tenantHelper.accessor("plan", {
      header: () => tCol("plan"),
      cell: ({ getValue }) => planLabel(getValue()),
    }),
    tenantHelper.accessor("requests", {
      header: () => tCol("requests"),
      cell: ({ getValue }) => formatNumber(getValue()),
    }),
    tenantHelper.accessor("cost", {
      header: () => tCol("cost"),
      cell: ({ getValue }) => (
        <span className="text-foreground font-semibold">{formatUsd(getValue())}</span>
      ),
    }),
    tenantHelper.display({
      id: "quota",
      header: () => tCol("quota"),
      cell: ({ row }) => (
        <div className="w-40 space-y-1.5">
          <div className="flex justify-between gap-2 text-xs">
            <span className="text-muted-foreground">{formatUsd(row.original.monthlyQuota)}</span>
            <span className="text-foreground font-semibold">
              {formatWholePercent(row.original.quotaUsedPercent)}
            </span>
          </div>
          <BudgetMeter percent={row.original.quotaUsedPercent} label={tCol("quota")} />
        </div>
      ),
    }),
    tenantHelper.display({
      id: "status",
      header: () => tCol("status"),
      cell: ({ row }) => {
        const status = quotaStatusLabel(row.original.quotaUsedPercent);
        return <QuotaBadge label={status.label} tone={status.tone} />;
      },
    }),
  ]);

const QUOTA_TONE_CLASS = {
  success: "bg-success-soft text-accent-foreground",
  warning: "bg-warning-soft text-warning",
  danger: "bg-destructive/10 text-destructive",
} as const;

const QuotaBadge = ({ label, tone }: { label: string; tone: keyof typeof QUOTA_TONE_CLASS }) => (
  <span
    className={cn(
      "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap",
      QUOTA_TONE_CLASS[tone],
    )}
  >
    {label}
  </span>
);

/* ---------------------------- Nhà cung cấp/model ---------------------------- */

const modelHelper = createColumnHelper<SharedTableFeatures, AiModelUsageRow>();

type ModelColumnKey =
  "provider" | "model" | "products" | "usage" | "cost" | "share" | "successRate";

export const buildModelUsageColumns = ({
  tCol,
  usageLabel,
}: {
  tCol: (key: ModelColumnKey) => string;
  usageLabel: (row: AiModelUsageRow) => string;
}) =>
  modelHelper.columns([
    modelHelper.accessor("provider", {
      header: () => tCol("provider"),
      cell: ({ getValue }) => <span className="text-foreground font-semibold">{getValue()}</span>,
    }),
    modelHelper.accessor("model", { header: () => tCol("model") }),
    modelHelper.accessor("products", {
      header: () => tCol("products"),
      cell: ({ getValue }) => (
        <div className="flex max-w-72 min-w-48 flex-wrap gap-1.5 whitespace-normal">
          {getValue().map((name) => (
            <span
              key={name}
              className="bg-muted text-foreground rounded-lg px-2 py-0.5 text-xs font-medium"
            >
              {name}
            </span>
          ))}
        </div>
      ),
    }),
    modelHelper.display({
      id: "usage",
      header: () => tCol("usage"),
      cell: ({ row }) => <span className="whitespace-nowrap">{usageLabel(row.original)}</span>,
    }),
    modelHelper.accessor("cost", {
      header: () => tCol("cost"),
      cell: ({ getValue }) => (
        <span className="text-foreground font-semibold">{formatUsd(getValue())}</span>
      ),
    }),
    modelHelper.accessor("sharePercent", {
      header: () => tCol("share"),
      cell: ({ getValue }) => (
        <div className="flex w-40 items-center gap-2.5">
          <span className="bg-muted h-2 flex-1 overflow-hidden rounded-full">
            <span
              className="bg-chart-1 block h-full rounded-full"
              style={{ width: `${getValue()}%` }}
            />
          </span>
          <span className="text-muted-foreground w-11 text-right text-xs">
            {formatWholePercent(getValue())}
          </span>
        </div>
      ),
    }),
    modelHelper.accessor("successRate", {
      header: () => tCol("successRate"),
      cell: ({ getValue }) => formatPercent(getValue()),
    }),
  ]);

/* ---------------------------- Ngân sách theo sản phẩm ---------------------------- */

const budgetHelper = createColumnHelper<SharedTableFeatures, AiProductUsageRow>();

type BudgetColumnKey =
  "product" | "monthlyBudget" | "used" | "usage" | "forecast" | "status" | "overBudgetAction";

export const buildProductBudgetColumns = ({
  tCol,
  actionLabel,
  canEdit,
  editLabel,
  setBudgetLabel,
  onEdit,
}: {
  tCol: (key: BudgetColumnKey) => string;
  actionLabel: (action: AiOverBudgetAction) => string;
  canEdit: boolean;
  editLabel: string;
  setBudgetLabel: string;
  onEdit: (row: AiProductUsageRow) => void;
}) =>
  budgetHelper.columns([
    budgetHelper.accessor("name", {
      header: () => tCol("product"),
      cell: ({ getValue }) => <span className="text-foreground font-semibold">{getValue()}</span>,
    }),
    budgetHelper.accessor("monthlyBudget", {
      header: () => tCol("monthlyBudget"),
      cell: ({ getValue }) => {
        const value = getValue();
        return value === null ? <Dash /> : formatUsd(value);
      },
    }),
    budgetHelper.accessor("monthToDateCost", {
      header: () => tCol("used"),
      cell: ({ getValue }) => (
        <span className="text-foreground font-semibold">{formatUsd(getValue())}</span>
      ),
    }),
    budgetHelper.display({
      id: "usage",
      header: () => tCol("usage"),
      cell: ({ row }) =>
        row.original.budgetUsedPercent === null ? (
          <Dash />
        ) : (
          <div className="flex w-44 items-center gap-2.5">
            <BudgetMeter percent={row.original.budgetUsedPercent} label={tCol("usage")} />
            <span className="text-foreground w-11 text-right text-xs font-semibold">
              {formatWholePercent(row.original.budgetUsedPercent)}
            </span>
          </div>
        ),
    }),
    budgetHelper.accessor("forecastMonthCost", {
      header: () => tCol("forecast"),
      cell: ({ row }) => {
        const { forecastMonthCost, monthlyBudget, budgetStatus } = row.original;
        if (budgetStatus === "unused") return <Dash />;
        const isOver = monthlyBudget !== null && forecastMonthCost > monthlyBudget;
        return (
          <span className={cn("font-semibold", isOver ? "text-destructive" : "text-foreground")}>
            {formatUsd(forecastMonthCost)}
          </span>
        );
      },
    }),
    budgetHelper.accessor("budgetStatus", {
      header: () => tCol("status"),
      cell: ({ getValue }) => <BudgetStatusBadge status={getValue()} />,
    }),
    budgetHelper.accessor("overBudgetAction", {
      header: () => tCol("overBudgetAction"),
      cell: ({ row }) =>
        row.original.monthlyBudget === null ? (
          <Dash />
        ) : (
          <span className="whitespace-nowrap">{actionLabel(row.original.overBudgetAction)}</span>
        ),
    }),
    budgetHelper.display({
      id: "actions",
      header: () => "",
      cell: ({ row }) =>
        canEdit && (
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Pencil className="size-3.5" />}
            onClick={() => onEdit(row.original)}
          >
            {row.original.monthlyBudget === null ? setBudgetLabel : editLabel}
          </AppButton>
        ),
    }),
  ]);

/* ---------------------------- Hạn mức theo gói license ---------------------------- */

const planHelper = createColumnHelper<SharedTableFeatures, AiPlanQuota>();

type PlanColumnKey = "plan" | "quota" | "tenants" | "overQuota" | "action";

export const buildPlanQuotaColumns = ({
  tCol,
  planLabel,
  quotaLabel,
  actionLabel,
  overQuotaLabel,
}: {
  tCol: (key: PlanColumnKey) => string;
  planLabel: (plan: AiPlanQuota["plan"]) => string;
  quotaLabel: (row: AiPlanQuota) => string;
  actionLabel: (action: AiPlanQuota["action"]) => string;
  overQuotaLabel: (count: number) => string;
}) =>
  planHelper.columns([
    planHelper.accessor("plan", {
      header: () => tCol("plan"),
      cell: ({ getValue }) => (
        <span className="text-foreground font-semibold">{planLabel(getValue())}</span>
      ),
    }),
    planHelper.display({
      id: "quota",
      header: () => tCol("quota"),
      cell: ({ row }) => <span className="whitespace-nowrap">{quotaLabel(row.original)}</span>,
    }),
    planHelper.accessor("tenantCount", {
      header: () => tCol("tenants"),
      cell: ({ getValue }) => formatNumber(getValue()),
    }),
    planHelper.accessor("overQuotaCount", {
      header: () => tCol("overQuota"),
      cell: ({ getValue }) =>
        getValue() > 0 ? (
          <QuotaBadge label={overQuotaLabel(getValue())} tone="danger" />
        ) : (
          <span className="text-muted-foreground text-xs">0</span>
        ),
    }),
    planHelper.accessor("action", {
      header: () => tCol("action"),
      cell: ({ getValue }) => <span className="whitespace-nowrap">{actionLabel(getValue())}</span>,
    }),
  ]);
