"use client";

import { Building2, FileSpreadsheet, Landmark, Scale } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard, StatusBadge, type StatusTone } from "@/shared/components";
import { formatBillionVnd, formatDecimal, formatSignedPercent } from "@/shared/utils/format.utils";
import type { AccountingBctcSnapshot, BctcStatus } from "../../types/executive.type";

interface AccountingBctcCardProps {
  data: AccountingBctcSnapshot;
  className?: string;
}

const STATUS_TONE: Record<BctcStatus, StatusTone> = {
  closed: "success",
  reconciling: "warning",
  open: "info",
};

/** Tóm tắt Báo cáo tài chính (BCTC) theo kỳ — nối từ tab Kế toán trong Nhập số liệu. */
export const AccountingBctcCard = ({ data, className }: AccountingBctcCardProps) => {
  const t = useTranslations("overview.executive.accounting.bctc");
  const hasEquityGrowth = data.equityGrowthPercent !== null;
  const equityGood = (data.equityGrowthPercent ?? 0) >= 0;

  return (
    <SectionCard
      mock={data.dataStatus !== "actual"}
      titleIcon={FileSpreadsheet}
      title={t("title")}
      headerRight={
        data.status !== null ? (
          <StatusBadge tone={STATUS_TONE[data.status]} dot>
            {t(`status.${data.status}`)}
          </StatusBadge>
        ) : undefined
      }
      className={className}
    >
      <ul className="divide-border divide-y">
        <li className="flex items-center justify-between gap-3 pb-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Building2 aria-hidden className="text-primary size-4 shrink-0" />
            <div className="min-w-0">
              <p className="text-foreground text-sm font-medium">{t("totalAssets")}</p>
              <p className="text-muted-foreground text-xs tabular-nums">
                {data.currentAssetsBillion !== null
                  ? t("currentAssetsHint", { value: formatBillionVnd(data.currentAssetsBillion) })
                  : "—"}
              </p>
            </div>
          </div>
          <span className="text-foreground shrink-0 text-lg font-bold tracking-tight tabular-nums">
            {data.totalAssetsBillion !== null ? formatBillionVnd(data.totalAssetsBillion) : "—"}
          </span>
        </li>

        <li className="flex items-center justify-between gap-3 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Scale aria-hidden className="text-warning size-4 shrink-0" />
            <div className="min-w-0">
              <p className="text-foreground text-sm font-medium">{t("totalLiabilities")}</p>
              <p className="text-muted-foreground text-xs tabular-nums">
                {data.debtToAssetPercent !== null
                  ? t("debtRatioHint", { value: formatDecimal(data.debtToAssetPercent) })
                  : "—"}
              </p>
            </div>
          </div>
          <span className="text-foreground shrink-0 text-lg font-bold tracking-tight tabular-nums">
            {data.totalLiabilitiesBillion !== null
              ? formatBillionVnd(data.totalLiabilitiesBillion)
              : "—"}
          </span>
        </li>

        <li className="flex items-center justify-between gap-3 pt-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <Landmark aria-hidden className="text-success size-4 shrink-0" />
            <div className="min-w-0">
              <p className="text-foreground text-sm font-medium">{t("equity")}</p>
              {hasEquityGrowth && (
                <p
                  className={
                    equityGood
                      ? "text-success text-xs font-bold tabular-nums"
                      : "text-destructive text-xs font-bold tabular-nums"
                  }
                >
                  {formatSignedPercent(data.equityGrowthPercent)}
                </p>
              )}
            </div>
          </div>
          <span className="text-foreground shrink-0 text-lg font-bold tracking-tight tabular-nums">
            {data.equityBillion !== null ? formatBillionVnd(data.equityBillion) : "—"}
          </span>
        </li>
      </ul>

      <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs">
        <span className="text-muted-foreground tabular-nums">
          {data.updatedAt !== null
            ? t("period", { period: data.periodLabel, date: data.updatedAt })
            : data.periodLabel}
        </span>
        <span className="text-foreground font-semibold tabular-nums">
          {data.currentRatio !== null
            ? t("currentRatio", { value: formatDecimal(data.currentRatio) })
            : "—"}
        </span>
      </div>
    </SectionCard>
  );
};
