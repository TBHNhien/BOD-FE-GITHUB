"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Save, Sigma, Undo2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { dashboardKeys } from "@/features/dashboard";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { ENV } from "@/shared/config/env";
import { AppButton, ErrorState, NumericInput, SectionCard } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { TotalsGridSkeleton } from "./skeletons/DataEntrySkeleton";
import { dataEntryKeys, dataEntryQueries } from "../queries/data-entry.queries";
import { saveRevenueCostTotals } from "../services/data-entry.service";
import {
  buildOpportunityTotalsAutofill,
  buildRevenueTotalsAutofill,
} from "../utils/data-entry.autofill";

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const ROWS = ["revenueTotal", "opportunityTotal"] as const;
type RowKey = (typeof ROWS)[number];
type CellKey = `${RowKey}-${number}`;

const CELL = "border-border border";
const STICKY = "sticky left-0 z-20 w-44 min-w-44 bg-card shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";
const STICKY_HEAD =
  "sticky left-0 z-30 w-44 min-w-44 bg-muted shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";
const ROW_COLOR: Record<RowKey, string> = {
  revenueTotal: CHART_PALETTE[0],
  opportunityTotal: CHART_PALETTE[4],
};

const toText = (value: number | null) => (value === null ? "" : String(value));
const toNumber = (text: string) => (text.trim() === "" ? null : Number(text));

/**
 * Lưới số tổng toàn công ty, 12 tháng (số phát sinh trong tháng, nhập tay): Tổng doanh thu và Tổng cơ hội.
 * Nằm trong tab Chi phí doanh nghiệp; nguồn doanh thu của 1.1 Doanh Thu Và Chi Phí và Tổng Quan P&L,
 * Tổng cơ hội hiện ở dòng riêng dưới Tổng Quan P&L.
 * Chi phí tổng không nhập ở đây: = giá vốn (tab Tài chính) + lưới Chi phí năm ngay bên dưới.
 */
export const RevenueCostTotalsCard = ({ year }: { year: number }) => {
  const t = useTranslations("revenueCostTotals");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const canEdit = can("MonthlyMetric.Update");
  const [patches, setPatches] = useState<Partial<Record<CellKey, string>>>({});
  const [boundYear, setBoundYear] = useState(year);
  const [saving, setSaving] = useState(false);

  if (boundYear !== year) {
    setBoundYear(year);
    setPatches({});
  }

  const query = useQuery(dataEntryQueries.revenueCostTotals(year));
  const monthOf = (month: number) => query.data?.months.find((m) => m.month === month);
  const baseline = (row: RowKey, month: number) => toText(monthOf(month)?.[row] ?? null);
  const valueOf = (row: RowKey, month: number) =>
    patches[`${row}-${month}`] ?? baseline(row, month);

  const dirtyMonths = MONTHS.filter((month) =>
    ROWS.some((row) => valueOf(row, month) !== baseline(row, month)),
  );

  const onSave = async () => {
    const months = dirtyMonths.map((month) => ({
      month,
      revenueTotal: toNumber(valueOf("revenueTotal", month)),
      opportunityTotal: toNumber(valueOf("opportunityTotal", month)),
    }));
    setSaving(true);
    try {
      const res = await saveRevenueCostTotals({ year, months });
      if (handleApiResponse(res, { successMessage: t("saved", { year }) })) {
        setPatches({});
        // 1.1 (biểu đồ + P&L) và tab Tài chính (dòng nhắc lệch) đọc cùng số → làm mới cả hai.
        await queryClient.invalidateQueries({ queryKey: dataEntryKeys.all });
        await queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      }
    } finally {
      setSaving(false);
    }
  };

  // Điền mẫu cả 12 tháng vào ô (chưa lưu) — chỉ hiện ở môi trường local.
  const onAutofill = () => {
    const opportunities = buildOpportunityTotalsAutofill();
    setPatches(
      Object.fromEntries(
        buildRevenueTotalsAutofill().flatMap((revenue, i) => [
          [`revenueTotal-${i + 1}`, String(revenue)],
          [`opportunityTotal-${i + 1}`, String(opportunities[i])],
        ]),
      ),
    );
  };

  const rowTotal = (row: RowKey) =>
    MONTHS.reduce((sum, month) => sum + (toNumber(valueOf(row, month)) ?? 0), 0);

  return (
    <SectionCard
      titleIcon={Sigma}
      title={t("title", { year })}
      headerRight={
        canEdit && (
          <div className="flex flex-wrap items-center gap-2">
            {ENV.IS_LOCAL && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                leftIcon={<Zap className="text-warning size-3.5" />}
                disabled={saving || !query.isSuccess}
                onClick={onAutofill}
              >
                {tCommon("autofill")}
              </AppButton>
            )}
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              leftIcon={<Undo2 className="size-3.5" />}
              disabled={saving || dirtyMonths.length === 0}
              onClick={() => setPatches({})}
            >
              {t("discard")}
            </AppButton>
            <AppButton
              type="button"
              size="sm"
              leftIcon={<Save className="size-3.5" />}
              disabled={saving || dirtyMonths.length === 0}
              loading={saving}
              onClick={() => void onSave()}
            >
              {dirtyMonths.length > 0 ? t("save", { count: dirtyMonths.length }) : t("saveIdle")}
            </AppButton>
          </div>
        )
      }
    >
      {query.isLoading && <TotalsGridSkeleton />}
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      {query.isSuccess && (
        <div className="space-y-3">
          <div className="border-border overflow-x-auto rounded-xl border">
            <table className="w-max min-w-full border-separate border-spacing-0 text-xs">
              <thead>
                <tr className="bg-muted">
                  <th
                    scope="col"
                    className={cn(
                      CELL,
                      STICKY_HEAD,
                      "text-muted-foreground px-3 py-2 text-left font-bold",
                    )}
                  >
                    {t("itemColumn")}
                  </th>
                  {MONTHS.map((month) => (
                    <th
                      key={month}
                      scope="col"
                      className={cn(
                        CELL,
                        "bg-muted min-w-36 px-2 py-2 text-center font-bold whitespace-nowrap",
                      )}
                    >
                      {t("monthHeader", { month })}
                      <span className="text-muted-foreground ml-1 font-medium tabular-nums">
                        /{year}
                      </span>
                    </th>
                  ))}
                  <th
                    scope="col"
                    className={cn(
                      CELL,
                      "bg-muted text-muted-foreground min-w-32 px-3 py-2 text-right font-bold",
                    )}
                  >
                    {t("total")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map((row) => (
                  <tr key={row}>
                    <th
                      scope="row"
                      className={cn(
                        CELL,
                        STICKY,
                        "text-foreground px-3 py-1 text-left font-semibold",
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <span
                          aria-hidden
                          className="size-2 shrink-0 rounded-xs"
                          style={{ background: ROW_COLOR[row] }}
                        />
                        {t(`rows.${row}`)}
                      </span>
                    </th>
                    {MONTHS.map((month) => {
                      const key: CellKey = `${row}-${month}`;
                      const dirty = valueOf(row, month) !== baseline(row, month);
                      return (
                        <td key={key} className={cn(CELL, "bg-card min-w-36 p-0")}>
                          <NumericInput
                            value={valueOf(row, month)}
                            onValueChange={(amount) =>
                              setPatches((current) => ({ ...current, [key]: amount }))
                            }
                            disabled={!canEdit || saving}
                            maxFractionDigits={0}
                            maxIntegerDigits={17}
                            aria-label={`${t(`rows.${row}`)} — ${t("monthHeader", { month })}/${year}`}
                            className={cn(
                              "h-9 w-36 rounded-none border-0 bg-transparent px-2.5 text-xs shadow-none focus-visible:ring-1 focus-visible:ring-inset",
                              dirty && "bg-primary/5",
                            )}
                          />
                        </td>
                      );
                    })}
                    <td
                      className={cn(
                        CELL,
                        "bg-muted/20 min-w-32 px-3 py-1 text-right font-semibold tabular-nums",
                      )}
                    >
                      {rowTotal(row) > 0 ? formatVndCurrency(rowTotal(row)) : "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </SectionCard>
  );
};
