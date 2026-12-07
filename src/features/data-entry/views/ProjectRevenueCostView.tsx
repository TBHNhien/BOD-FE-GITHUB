"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { LayoutGrid, Save, Undo2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, useQueryState } from "nuqs";
import { dashboardKeys } from "@/features/dashboard";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FilterSelect,
  NumericInput,
  SectionCard,
  SettingsSectionPage,
  TableSkeleton,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { dataEntryKeys, dataEntryQueries } from "../queries/data-entry.queries";
import { saveProjectRevenueCosts } from "../services/data-entry.service";
import type { ProjectRevenueCostMonth } from "../types/data-entry.type";

const currentYear = new Date().getFullYear();
const YEARS = [currentYear - 2, currentYear - 1, currentYear, currentYear + 1];
const MONTHS = Array.from({ length: 12 }, (_, i) => i + 1);
const ROWS = ["revenue", "cost"] as const;
type RowKey = (typeof ROWS)[number];
type CellKey = `${RowKey}-${number}`;

const CELL = "border-border border";
const STICKY = "sticky left-0 z-20 w-44 min-w-44 bg-card shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";
const STICKY_HEAD =
  "sticky left-0 z-30 w-44 min-w-44 bg-muted shadow-[4px_0_8px_-4px_rgba(0,0,0,0.18)]";

const toText = (value: number | null) => (value === null ? "" : String(value));
const toNumber = (text: string) => (text.trim() === "" ? null : Number(text));

/**
 * Danh mục & từ điển → Doanh thu – Chi phí dự án: lưới 2 hàng × 12 tháng, số phát sinh trong tháng.
 * Nguồn của biểu đồ "Doanh Thu Và Chi Phí" ở 1.1 Điều Hành.
 */
export const ProjectRevenueCostView = () => {
  const t = useTranslations("projectRevenueCosts");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const canEdit = can("MonthlyMetric.Update");
  const [year, setYear] = useQueryState(
    "year",
    parseAsInteger
      .withDefault(currentYear)
      .withOptions({ history: "replace", clearOnDefault: true }),
  );
  const [patches, setPatches] = useState<Partial<Record<CellKey, string>>>({});
  const [boundYear, setBoundYear] = useState(year);
  const [saving, setSaving] = useState(false);

  if (boundYear !== year) {
    setBoundYear(year);
    setPatches({});
  }

  const query = useQuery(dataEntryQueries.projectRevenueCosts(year));
  const baseline = (row: RowKey, month: number) =>
    toText(query.data?.months.find((m) => m.month === month)?.[row] ?? null);
  const valueOf = (row: RowKey, month: number) =>
    patches[`${row}-${month}`] ?? baseline(row, month);

  const dirtyMonths = MONTHS.filter((month) =>
    ROWS.some((row) => valueOf(row, month) !== baseline(row, month)),
  );

  const onSave = async () => {
    const months: ProjectRevenueCostMonth[] = dirtyMonths.map((month) => ({
      month,
      revenue: toNumber(valueOf("revenue", month)),
      cost: toNumber(valueOf("cost", month)),
    }));
    setSaving(true);
    try {
      const res = await saveProjectRevenueCosts({ year, months });
      if (handleApiResponse(res, { successMessage: t("saved", { year }) })) {
        setPatches({});
        // Biểu đồ 1.1 và tab Tài chính đọc cùng số → làm mới cả hai.
        await queryClient.invalidateQueries({ queryKey: dataEntryKeys.all });
        await queryClient.invalidateQueries({ queryKey: dashboardKeys.all });
      }
    } finally {
      setSaving(false);
    }
  };

  const saveAction = (
    <Can policy="MonthlyMetric.Update">
      <AppButton
        leftIcon={<Save className="size-4" />}
        disabled={saving || dirtyMonths.length === 0}
        loading={saving}
        onClick={() => void onSave()}
      >
        {dirtyMonths.length > 0 ? t("save", { count: dirtyMonths.length }) : t("saveIdle")}
      </AppButton>
    </Can>
  );

  const rowTotal = (row: RowKey) =>
    MONTHS.reduce((sum, month) => sum + (toNumber(valueOf(row, month)) ?? 0), 0);

  return (
    <SettingsSectionPage actions={saveAction}>
      <div className="space-y-5">
        <FilterSelect
          value={String(year)}
          onChange={(next) => void setYear(next ? Number(next) : currentYear)}
          options={YEARS.map((y) => ({ value: String(y), label: t("yearOption", { year: y }) }))}
          placeholder={t("yearPlaceholder")}
          showAllOption={false}
          className="w-40"
        />

        <SectionCard titleIcon={LayoutGrid} title={t("gridTitle", { year })}>
          {query.isLoading && <TableSkeleton rows={2} />}
          {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
          {query.isSuccess && (
            <div className="space-y-3">
              {canEdit && (
                <div className="flex justify-end">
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
                </div>
              )}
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
                              style={{
                                background: row === "revenue" ? "var(--chart-1)" : "var(--chart-2)",
                              }}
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
      </div>
    </SettingsSectionPage>
  );
};
