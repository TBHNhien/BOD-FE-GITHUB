"use client";

import { ArrowDownRight, ArrowUpRight, Banknote, Landmark, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";
import type { AccountingFundsSnapshot } from "../../types/executive.type";

interface AccountingFundsCardProps {
  data: AccountingFundsSnapshot;
  className?: string;
}

/** Số dư quỹ tiền mặt & tài khoản ngân hàng — nối từ tab Kế toán trong Nhập số liệu. */
export const AccountingFundsCard = ({ data, className }: AccountingFundsCardProps) => {
  const t = useTranslations("overview.executive.accounting.funds");
  const tKpi = useTranslations("overview.executive.kpi");
  const hasGrowth = data.growthPercent !== null;
  const isGood = (data.growthPercent ?? 0) >= 0;
  const TrendIcon = isGood ? ArrowUpRight : ArrowDownRight;

  return (
    <SectionCard
      mock={data.dataStatus !== "actual"}
      titleIcon={Wallet}
      title={t("title")}
      className={className}
    >
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <p className="text-muted-foreground text-xs font-medium">{t("totalLabel")}</p>
          <p className="text-foreground mt-1 text-2xl leading-tight font-bold tracking-[-0.025em] tabular-nums">
            {data.totalBillion !== null ? formatBillionVnd(data.totalBillion) : "—"}
          </p>
        </div>
        {hasGrowth && (
          <p
            className={cn(
              "inline-flex items-center gap-1 text-xs font-bold tabular-nums",
              isGood ? "text-success" : "text-destructive",
            )}
          >
            <TrendIcon aria-hidden className="size-3.5 shrink-0" />
            {`${formatSignedPercent(data.growthPercent)} ${tKpi("vsPrevious")}`}
          </p>
        )}
      </div>

      <div className="mt-4 space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
              <Landmark aria-hidden className="text-primary size-3.5 shrink-0" />
              {t("bank")}
            </span>
            <span className="text-foreground font-semibold tabular-nums">
              {data.bankBillion !== null ? (
                <>
                  {formatBillionVnd(data.bankBillion)}{" "}
                  <span className="text-muted-foreground font-medium">
                    ({data.bankPercent ?? 0}%)
                  </span>
                </>
              ) : (
                "—"
              )}
            </span>
          </div>
          <ProgressBar value={data.bankPercent ?? 0} tone="success" ariaLabel={t("bankAria")} />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-foreground inline-flex items-center gap-1.5 font-medium">
              <Banknote aria-hidden className="text-chart-4 size-3.5 shrink-0" />
              {t("cash")}
            </span>
            <span className="text-foreground font-semibold tabular-nums">
              {data.cashBillion !== null ? (
                <>
                  {formatBillionVnd(data.cashBillion)}{" "}
                  <span className="text-muted-foreground font-medium">
                    ({data.cashPercent ?? 0}%)
                  </span>
                </>
              ) : (
                "—"
              )}
            </span>
          </div>
          <ProgressBar value={data.cashPercent ?? 0} tone="info" ariaLabel={t("cashAria")} />
        </div>
      </div>

      <div className="border-border mt-4 flex items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground">{t("runway")}</span>
        <span className="text-foreground font-semibold tabular-nums">
          {data.runwayMonths !== null
            ? t("runwayMonths", { value: formatDecimal(data.runwayMonths) })
            : "—"}
        </span>
      </div>
    </SectionCard>
  );
};
