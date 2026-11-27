"use client";

import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppTooltip, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type {
  ProductAiModelBreakdownItem,
  ProductIndustryBreakdownItem,
  ProductTopAiTaskItem,
} from "../../types/product-analytics.type";
import { formatAiMoney } from "../../utils/product-ai.format";
import { formatCompactTokens, getChartColor } from "../../utils/product-analytics.utils";

interface ProductBreakdownGridProps {
  industryBreakdown: readonly ProductIndustryBreakdownItem[];
  aiModelBreakdown: readonly ProductAiModelBreakdownItem[];
  topAiTasks: readonly ProductTopAiTaskItem[];
  canReadDetail: boolean;
  onOpenProductAi: (productId: number) => void;
}

const DonutChart = ({
  items,
  centerLabel,
}: {
  items: readonly ProductAiModelBreakdownItem[];
  centerLabel: string;
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const segments = items.reduce<{ key: string; dash: number; offset: number; color: string }[]>(
    (acc, item, index) => {
      const prevDash = acc.reduce((sum, seg) => sum + seg.dash, 0);
      const ratio = Math.max(0, Math.min(100, item.tokenSharePercent)) / 100;
      const dash = ratio * circumference;
      acc.push({
        key: `${item.provider}-${item.modelName}`,
        dash,
        offset: -prevDash,
        color: getChartColor(index),
      });
      return acc;
    },
    [],
  );

  return (
    <svg viewBox="0 0 120 120" className="size-28 shrink-0">
      <circle cx="60" cy="60" r={radius} fill="none" stroke="var(--muted)" strokeWidth="14" />
      <g transform="rotate(-90 60 60)">
        {segments
          .filter((seg) => seg.dash > 0.5)
          .map((seg) => (
            <circle
              key={seg.key}
              cx="60"
              cy="60"
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth="14"
              strokeDasharray={`${seg.dash} ${circumference}`}
              strokeDashoffset={seg.offset}
            />
          ))}
      </g>
      <text
        x="60"
        y="57"
        textAnchor="middle"
        className="fill-foreground text-base font-bold tabular-nums"
      >
        {items.length}
      </text>
      <text x="60" y="72" textAnchor="middle" className="fill-muted-foreground text-xs">
        {centerLabel}
      </text>
    </svg>
  );
};

export const ProductBreakdownGrid = ({
  industryBreakdown,
  aiModelBreakdown,
  topAiTasks,
  canReadDetail,
  onOpenProductAi,
}: ProductBreakdownGridProps) => {
  const t = useTranslations("products.analytics.breakdowns");

  const maxIndustryProducts = Math.max(1, ...industryBreakdown.map((item) => item.productCount));
  const maxTaskTokens = Math.max(1, ...topAiTasks.map((item) => item.totalTokens));

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <section className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
          {t("industryTitle")}
        </h3>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("industrySubtitle")}</p>

        {industryBreakdown.length === 0 ? (
          <p className="text-muted-foreground mt-4 text-sm">{t("empty")}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {industryBreakdown.map((item, index) => {
              const width = Math.max(6, (item.productCount / maxIndustryProducts) * 100);
              return (
                <AppTooltip
                  key={item.industryId}
                  content={
                    <div className="space-y-1 tabular-nums">
                      <p className="font-semibold">
                        {item.industryName} ({item.industryCode})
                      </p>
                      <p className="text-muted-foreground">
                        {t("industryCount", {
                          count: item.productCount,
                          ai: item.aiEnabledProductCount,
                        })}
                      </p>
                      <p>{formatVndCurrency(item.contractRevenue)}</p>
                      <p className="text-muted-foreground">
                        {formatNumber(item.totalAiTokens)} tokens ·{" "}
                        {formatAiMoney(item.aiCostUsd, "USD")}
                      </p>
                    </div>
                  }
                >
                  <li className="hover:bg-accent/40 space-y-1.5 rounded-xl px-2.5 py-2 transition-colors">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-foreground font-semibold">{item.industryName}</span>
                      <span className="text-muted-foreground shrink-0 tabular-nums">
                        {t("industryCount", {
                          count: item.productCount,
                          ai: item.aiEnabledProductCount,
                        })}
                      </span>
                    </div>
                    <div className="bg-muted h-2 w-full overflow-hidden rounded-full">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${width}%`, backgroundColor: getChartColor(index) }}
                      />
                    </div>
                    <div className="text-muted-foreground flex items-center justify-between gap-2 text-xs tabular-nums">
                      <span>{formatVndCurrency(item.contractRevenue)}</span>
                      <span>
                        {formatCompactTokens(item.totalAiTokens)} ·{" "}
                        {formatAiMoney(item.aiCostUsd, "USD")}
                      </span>
                    </div>
                  </li>
                </AppTooltip>
              );
            })}
          </ul>
        )}
      </section>

      <section className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
          {t("modelTitle")}
        </h3>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("modelSubtitle")}</p>

        {aiModelBreakdown.length === 0 ? (
          <p className="text-muted-foreground mt-4 text-sm">{t("empty")}</p>
        ) : (
          <div className="mt-4 space-y-4">
            <div className="flex items-center gap-4">
              <DonutChart items={aiModelBreakdown} centerLabel={t("modelUnit")} />
              <div className="min-w-0 flex-1 space-y-2">
                {aiModelBreakdown.slice(0, 4).map((item, index) => (
                  <div
                    key={`${item.provider}-${item.modelName}`}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: getChartColor(index) }}
                      />
                      <TruncatedText
                        text={item.modelName}
                        lines={1}
                        className="text-foreground font-mono text-xs font-medium"
                      />
                    </div>
                    <span className="text-foreground shrink-0 font-semibold tabular-nums">
                      {formatDecimal(item.tokenSharePercent)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <ul className="divide-border divide-y">
              {aiModelBreakdown.map((item) => (
                <AppTooltip
                  key={`${item.provider}-${item.modelName}`}
                  content={
                    <div className="space-y-1 tabular-nums">
                      <p className="font-mono font-semibold">
                        {item.provider} · {item.modelName}
                      </p>
                      <p>
                        {formatNumber(item.totalTokens)} tokens (
                        {formatDecimal(item.tokenSharePercent)}%)
                      </p>
                      <p className="text-muted-foreground">
                        In {formatNumber(item.inputTokens)} · Cache{" "}
                        {formatNumber(item.cachedInputTokens)} · Out{" "}
                        {formatNumber(item.outputTokens)}
                      </p>
                      <p className="text-muted-foreground">
                        {t("taskCalls", { count: formatNumber(item.requestCount) })} ·{" "}
                        {formatAiMoney(item.costUsd, "USD")}
                      </p>
                      {item.productNames.length > 0 && (
                        <p className="text-muted-foreground">{item.productNames.join(", ")}</p>
                      )}
                    </div>
                  }
                >
                  <li className="hover:bg-accent/40 space-y-0.5 rounded-lg px-2 py-2 transition-colors">
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span className="text-foreground font-mono font-semibold">
                        {item.provider} · {item.modelName}
                      </span>
                      <span className="text-foreground shrink-0 font-semibold tabular-nums">
                        {formatAiMoney(item.costUsd, "USD")}
                      </span>
                    </div>
                    {item.productNames.length > 0 && (
                      <TruncatedText
                        text={item.productNames.join(", ")}
                        lines={1}
                        className="text-muted-foreground text-xs"
                      />
                    )}
                  </li>
                </AppTooltip>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
        <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
          {t("tasksTitle")}
        </h3>
        <p className="text-muted-foreground mt-0.5 text-xs">{t("tasksSubtitle")}</p>

        {topAiTasks.length === 0 ? (
          <p className="text-muted-foreground mt-4 text-sm">{t("empty")}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {topAiTasks.map((task, index) => {
              const width = Math.max(6, (task.totalTokens / maxTaskTokens) * 100);
              return (
                <AppTooltip
                  key={`${task.productId}-${task.productAiModelId}-${task.taskName}`}
                  content={
                    <div className="space-y-1 tabular-nums">
                      <p className="font-mono font-semibold">{task.taskName}</p>
                      <p className="text-muted-foreground">
                        {task.productName} ({task.productCode})
                      </p>
                      <p className="text-muted-foreground font-mono">
                        {task.aiModelDisplayName} · {task.provider}/{task.modelName}
                      </p>
                      <p>
                        {formatNumber(task.totalTokens)} tokens ·{" "}
                        {formatAiMoney(task.cost, task.currency)}
                      </p>
                      <p className="text-muted-foreground">
                        {t("taskCalls", { count: formatNumber(task.requestCount) })}
                        {task.errorCount > 0 &&
                          ` · ${t("taskErrors", { count: formatNumber(task.errorCount) })}`}
                      </p>
                    </div>
                  }
                >
                  <li
                    role={canReadDetail ? "button" : undefined}
                    tabIndex={canReadDetail ? 0 : undefined}
                    onClick={canReadDetail ? () => onOpenProductAi(task.productId) : undefined}
                    onKeyDown={
                      canReadDetail
                        ? (event) => {
                            if (event.key === "Enter" || event.key === " ") {
                              event.preventDefault();
                              onOpenProductAi(task.productId);
                            }
                          }
                        : undefined
                    }
                    className={cn(
                      "space-y-1.5 rounded-xl px-2.5 py-2 transition-colors",
                      canReadDetail && "hover:bg-accent/50 cursor-pointer",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span className="bg-brand-soft text-primary shrink-0 rounded-full px-2 py-0.5 font-mono text-xs font-semibold">
                          {task.productCode}
                        </span>
                        <TruncatedText
                          text={task.taskName}
                          lines={1}
                          className="text-foreground font-mono text-xs font-semibold"
                        />
                      </div>
                      {canReadDetail && (
                        <ArrowUpRight className="text-muted-foreground size-3.5 shrink-0" />
                      )}
                    </div>
                    <div className="bg-muted h-1.5 w-full overflow-hidden rounded-full">
                      <div
                        className="h-full rounded-full"
                        style={{ width: `${width}%`, backgroundColor: getChartColor(index) }}
                      />
                    </div>
                    <div className="text-muted-foreground flex items-center justify-between gap-2 text-xs tabular-nums">
                      <span>{t("taskCalls", { count: formatNumber(task.requestCount) })}</span>
                      <span>
                        {formatCompactTokens(task.totalTokens)} ·{" "}
                        {formatAiMoney(task.cost, task.currency)}
                      </span>
                    </div>
                  </li>
                </AppTooltip>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
};
