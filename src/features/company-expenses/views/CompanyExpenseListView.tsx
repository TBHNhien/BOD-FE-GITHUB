"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChartColumnIncreasing, ChartPie, LayoutGrid, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ComboChart,
  DonutChart,
  FilterSelect,
  SectionCard,
  SettingsSectionPage,
  TableSkeleton,
  TruncatedText,
  toast,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { ExpenseYearGrid } from "../components/ExpenseYearGrid";
import {
  EXPENSE_CATEGORIES,
  EXPENSE_CATEGORY_COLORS,
  isExpenseCategory,
  toAmountNumber,
  yearOptions,
} from "../constants/company-expense.constants";
import { companyExpenseQueries, refreshCompanyExpenses } from "../queries/company-expense.queries";
import { createCompanyExpense, updateCompanyExpense } from "../services/company-expense.service";
import {
  buildYearGridCells,
  isCellDirty,
  otherNeedsNotes,
  toMonthUpsert,
  type ExpenseGridCell,
  type ExpenseGridCellKey,
} from "../utils/expense-year-grid.utils";

const currentYear = new Date().getFullYear();

const searchParsers = {
  year: parseAsString.withDefault(String(currentYear)),
  category: parseAsString.withDefault(""),
};

type CellPatch = Partial<Pick<ExpenseGridCell, "amount" | "notes">>;

/** Nhập chi phí doanh nghiệp theo lưới 5 nhóm × 12 tháng — nguồn “Cơ cấu chi phí” Tổng quan. */
export const CompanyExpenseListView = () => {
  const t = useTranslations("companyExpenses");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const [params, setParams] = useQueryStates(searchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  const [patches, setPatches] = useState<Partial<Record<ExpenseGridCellKey, CellPatch>>>({});
  const [boundYear, setBoundYear] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const year = params.year ? Number(params.year) : currentYear;
  const highlightCategory = isExpenseCategory(params.category) ? params.category : undefined;

  if (boundYear !== year) {
    setBoundYear(year);
    setPatches({});
  }

  const filter = useMemo(() => ({ year }), [year]);
  const summary = useQuery(companyExpenseQueries.summary(filter));
  const list = useQuery(
    companyExpenseQueries.list({
      year,
      periodType: "MONTH",
      page: 1,
      pageSize: 100,
    }),
  );

  const baselineCells = useMemo(
    () => buildYearGridCells(year, list.data?.items ?? []),
    [list.data?.items, year],
  );

  const cells = useMemo(() => {
    const merged = { ...baselineCells };
    for (const [key, patch] of Object.entries(patches) as [ExpenseGridCellKey, CellPatch][]) {
      merged[key] = { ...merged[key], ...patch };
    }
    return merged;
  }, [baselineCells, patches]);

  const dirtyKeys = useMemo(() => {
    const keys = new Set<ExpenseGridCellKey>();
    for (const key of Object.keys(cells) as ExpenseGridCellKey[]) {
      if (isCellDirty(cells[key], baselineCells[key])) keys.add(key);
    }
    return keys;
  }, [baselineCells, cells]);

  const canCreate = can("CompanyExpense.Create");
  const canUpdate = can("CompanyExpense.Update");
  const canEdit = canCreate || canUpdate;

  const onChangeCell = useCallback((key: ExpenseGridCellKey, patch: CellPatch) => {
    setPatches((current) => ({
      ...current,
      [key]: { ...current[key], ...patch },
    }));
  }, []);

  const onDiscard = useCallback(() => setPatches({}), []);

  const onSave = useCallback(async () => {
    const dirty = [...dirtyKeys].map((key) => cells[key]);
    if (dirty.some(otherNeedsNotes)) {
      toast.error(t("otherNotesRequired"));
      return;
    }

    const toCreate = dirty.filter((cell) => cell.recordId === null && cell.amount !== "");
    const toUpdate = dirty.filter((cell) => cell.recordId !== null);
    if (!canCreate && toCreate.length > 0) {
      toast.error(t("noCreatePermission"));
      return;
    }
    if (!canUpdate && toUpdate.length > 0) {
      toast.error(t("noUpdatePermission"));
      return;
    }

    setSaving(true);
    let failed = 0;
    try {
      for (const cell of dirty) {
        if (cell.recordId === null && cell.amount === "") continue;
        const payload = toMonthUpsert(year, cell);
        const res = cell.recordId
          ? await updateCompanyExpense(cell.recordId, payload)
          : await createCompanyExpense(payload);
        if (!handleApiResponse(res, { showSuccess: false })) failed += 1;
      }
      if (failed === 0) {
        toast.success(t("batchSavedSuccess", { count: dirty.length }));
      } else {
        toast.error(t("batchSavedPartial", { failed, total: dirty.length }));
      }
      setPatches({});
      await refreshCompanyExpenses(queryClient);
    } finally {
      setSaving(false);
    }
  }, [canCreate, canUpdate, cells, dirtyKeys, queryClient, t, year]);

  const byCategory = summary.data?.byCategory ?? [];
  const total = toAmountNumber(summary.data?.totals.totalAmount);
  const monthly = summary.data?.monthlyTrend ?? [];

  const saveAction = (
    <Can anyOf={["CompanyExpense.Create", "CompanyExpense.Update"]}>
      <AppButton
        leftIcon={<Save className="size-4" />}
        disabled={saving || dirtyKeys.size === 0}
        loading={saving}
        onClick={() => void onSave()}
      >
        {dirtyKeys.size > 0 ? t("saveChanges", { count: dirtyKeys.size }) : t("saveChangesIdle")}
      </AppButton>
    </Can>
  );

  return (
    <SettingsSectionPage subtitle={t("subtitle")} actions={saveAction}>
      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          <SectionCard titleIcon={ChartPie} title={t("summaryTitle")}>
            {summary.data?.totals.totalAmount === null || byCategory.length === 0 ? (
              <p className="text-muted-foreground py-6 text-center text-sm">{t("noSummary")}</p>
            ) : (
              <div className="flex flex-col items-center gap-4">
                <DonutChart
                  size={160}
                  thickness={32}
                  showPercent
                  ariaLabel={t("summaryTitle")}
                  segments={byCategory.map((c) => ({
                    label: t(`category.${c.category}`),
                    value: toAmountNumber(c.totals.totalAmount),
                    color: EXPENSE_CATEGORY_COLORS[c.category],
                  }))}
                  center={
                    <>
                      <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
                        {formatVndCurrency(total)}
                      </span>
                      <span className="text-muted-foreground text-xs">{t("totalLabel")}</span>
                    </>
                  }
                />
                <ul className="w-full space-y-2 text-xs">
                  {byCategory.map((c) => (
                    <li key={c.category} className="flex items-center justify-between gap-2">
                      <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                        <span
                          className="size-2.5 shrink-0 rounded-xs"
                          style={{ background: EXPENSE_CATEGORY_COLORS[c.category] }}
                        />
                        <TruncatedText text={t(`category.${c.category}`)} />
                      </span>
                      <span className="text-foreground font-semibold tabular-nums">
                        {formatVndCurrency(toAmountNumber(c.totals.totalAmount))}
                        {c.sharePercent !== null && ` (${c.sharePercent}%)`}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </SectionCard>

          <SectionCard stretch titleIcon={ChartColumnIncreasing} title={t("monthlyTitle")}>
            {monthly.length === 0 ? (
              <p className="text-muted-foreground py-6 text-center text-sm">{t("noSummary")}</p>
            ) : (
              <ComboChart
                xAxis="month"
                yAxis="millionVnd"
                ariaLabel={t("monthlyTitle")}
                labels={monthly.map((point) => `T${Number(point.periodStart.split("-")[1])}`)}
                height={220}
                bars={[
                  {
                    label: t("totalLabel"),
                    color: "var(--chart-1)",
                    values: monthly.map(
                      (point) => toAmountNumber(point.totals.totalAmount) / 1_000_000,
                    ),
                  },
                ]}
                formatTick={(value) => String(Math.round(value))}
              />
            )}
          </SectionCard>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <FilterSelect
            value={params.year || String(currentYear)}
            onChange={(nextYear) => void setParams({ year: nextYear || String(currentYear) })}
            options={yearOptions().map((y) => ({
              value: y,
              label: t("yearOption", { year: y }),
            }))}
            placeholder={t("filters.year")}
            showAllOption={false}
            className="w-40"
          />
          <FilterSelect
            value={params.category}
            onChange={(category) => void setParams({ category })}
            options={EXPENSE_CATEGORIES.map((c) => ({ value: c, label: t(`category.${c}`) }))}
            placeholder={t("filters.category")}
            allLabel={t("filters.allCategories")}
            className="w-52"
          />
        </div>

        {list.isLoading ? (
          <TableSkeleton rows={6} />
        ) : list.error ? (
          <SectionCard titleIcon={LayoutGrid} title={t("gridTitle", { year })}>
            <p className="text-destructive py-6 text-center text-sm">{t("gridLoadError")}</p>
            <div className="flex justify-center">
              <AppButton variant="outline" onClick={() => void list.refetch()}>
                {t("retry")}
              </AppButton>
            </div>
          </SectionCard>
        ) : (
          <ExpenseYearGrid
            year={year}
            cells={cells}
            dirtyKeys={dirtyKeys}
            highlightCategory={highlightCategory}
            canEdit={canEdit}
            saving={saving}
            onChangeCell={onChangeCell}
            onSave={() => void onSave()}
            onDiscard={onDiscard}
          />
        )}
      </div>
    </SettingsSectionPage>
  );
};
