"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Save, Sigma, Undo2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { dashboardKeys } from "@/features/dashboard";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ENV } from "@/shared/config/env";
import {
  AppButton,
  ErrorState,
  NumericInput,
  SectionCard,
  TableSkeleton,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { dataEntryKeys, dataEntryQueries } from "../queries/data-entry.queries";
import { saveRevenueCostTotals } from "../services/data-entry.service";
import { buildRevenueCostTotalsAutofill } from "../utils/data-entry.autofill";
import { costPartsOf, findMismatch, type TotalMismatch } from "../utils/total-mismatch.utils";
import { TotalMismatchNotice } from "./TotalMismatchNotice";

const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const ROWS = ["revenueTotal", "costTotal"] as const;
type RowKey = (typeof ROWS)[number];
type CellKey = `${RowKey}-${number}`;

const CELL = "border-border border";
const STICKY = "sticky left-0 z-20 w-44 min-w-44 bg-card shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";
const STICKY_HEAD =
  "sticky left-0 z-30 w-44 min-w-44 bg-muted shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";
const ROW_COLOR: Record<RowKey, string> = {
  revenueTotal: "var(--chart-1)",
  costTotal: "var(--chart-2)",
};

const toText = (value: number | null) => (value === null ? "" : String(value));
const toNumber = (text: string) => (text.trim() === "" ? null : Number(text));

/**
 * Lưới "Tổng doanh thu – Tổng chi phí" toàn công ty, 12 tháng (số phát sinh trong tháng, nhập tay).
 * Nằm trong tab Chi phí doanh nghiệp; nguồn của 1.1 Doanh Thu Và Chi Phí và Tổng Quan P&L.
 * `companyExpenseByMonth[0..11]`: Chi phí doanh nghiệp từng tháng — cộng với giá vốn để so lệch tổng chi phí.
 */
export const RevenueCostTotalsCard = ({
  year,
  companyExpenseByMonth,
}: {
  year: number;
  /** `null` khi chưa tải xong Chi phí doanh nghiệp → chưa so tổng chi phí. */
  companyExpenseByMonth: readonly (number | null)[] | null;
}) => {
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

  // So với số đang gõ (chưa lưu) để thấy lệch ngay.
  const mismatches = MONTHS.flatMap((month) => {
    const m = monthOf(month);
    return [
      findMismatch(
        "revenue",
        month,
        toNumber(valueOf("revenueTotal", month)),
        m?.revenueParts ?? null,
      ),
      companyExpenseByMonth
        ? findMismatch(
            "cost",
            month,
            toNumber(valueOf("costTotal", month)),
            costPartsOf(m?.cogsParts ?? null, companyExpenseByMonth[month - 1] ?? null),
          )
        : null,
    ].filter((x): x is TotalMismatch => x !== null);
  });

  const onSave = async () => {
    const months = dirtyMonths.map((month) => ({
      month,
      revenueTotal: toNumber(valueOf("revenueTotal", month)),
      costTotal: toNumber(valueOf("costTotal", month)),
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
    const sample = buildRevenueCostTotalsAutofill();
    setPatches(
      Object.fromEntries(
        sample.flatMap(({ revenue, cost }, i) => [
          [`revenueTotal-${i + 1}`, String(revenue)],
          [`costTotal-${i + 1}`, String(cost)],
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
      {query.isLoading && <TableSkeleton rows={2} />}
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
          <TotalMismatchNotice mismatches={mismatches} hint={t("mismatchHint")} />
        </div>
      )}
    </SectionCard>
  );
};
