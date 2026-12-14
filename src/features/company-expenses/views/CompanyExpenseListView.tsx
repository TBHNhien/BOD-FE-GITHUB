"use client";

import { useCallback, useMemo, useState, type ReactNode } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChartColumnIncreasing, ChartPie, LayoutGrid, Save, Tags } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, parseAsStringLiteral, useQueryState, useQueryStates } from "nuqs";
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
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  TruncatedText,
  toast,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { ExpenseCategoryCatalogPanel } from "../components/ExpenseCategoryCatalogPanel";
import { ExpenseYearGrid } from "../components/ExpenseYearGrid";
import {
  ExpenseMonthlySkeleton,
  ExpenseSummarySkeleton,
  ExpenseYearGridSkeleton,
} from "../components/skeletons/CompanyExpenseSkeleton";
import {
  resolveExpenseCategoryColor,
  toAmountNumber,
  yearOptions,
} from "../constants/company-expense.constants";
import { companyExpenseCategoryQueries } from "../queries/company-expense-category.queries";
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
const TAB_VALUES = ["expenses", "categories"] as const;
type ExpensePageTab = (typeof TAB_VALUES)[number];

const searchParsers = {
  year: parseAsString.withDefault(String(currentYear)),
  categoryId: parseAsString.withDefault(""),
};

type CellPatch = Partial<Pick<ExpenseGridCell, "amount" | "notes">>;

/**
 * `renderTotals`: lưới Tổng doanh thu (feature data-entry), trang `app` ghép vào —
 * company-expenses không import data-entry để tránh vòng data-entry → dashboard → company-expenses.
 */
export const CompanyExpenseListView = ({
  renderTotals,
}: {
  renderTotals?: (args: { year: number }) => ReactNode;
} = {}) => {
  const t = useTranslations("companyExpenses");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const [tab, setTab] = useQueryState(
    "tab",
    parseAsStringLiteral(TAB_VALUES).withDefault("expenses").withOptions({
      history: "replace",
      clearOnDefault: true,
    }),
  );
  const [params, setParams] = useQueryStates(searchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  const [patches, setPatches] = useState<Partial<Record<ExpenseGridCellKey, CellPatch>>>({});
  const [boundYear, setBoundYear] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  const year = params.year ? Number(params.year) : currentYear;
  const highlightCategoryId = params.categoryId ? Number(params.categoryId) : undefined;
  const canReadCategories = can("CompanyExpenseCategory.ReadAll");
  const activeTab: ExpensePageTab =
    tab === "categories" && canReadCategories ? "categories" : "expenses";

  if (boundYear !== year) {
    setBoundYear(year);
    setPatches({});
  }

  const filter = useMemo(() => ({ year }), [year]);
  const summary = useQuery({
    ...companyExpenseQueries.summary(filter),
    enabled: activeTab === "expenses",
  });
  const categoriesQuery = useQuery({
    ...companyExpenseCategoryQueries.list({ isActive: true }),
    enabled: canReadCategories && activeTab === "expenses",
  });
  const list = useQuery({
    ...companyExpenseQueries.yearMonths(year),
    enabled: activeTab === "expenses",
  });

  const grid = useMemo(
    () => buildYearGridCells(year, categoriesQuery.data ?? [], list.data ?? []),
    [categoriesQuery.data, list.data, year],
  );

  const cells = useMemo(() => {
    const merged = { ...grid.cells };
    for (const [key, patch] of Object.entries(patches) as [ExpenseGridCellKey, CellPatch][]) {
      if (!merged[key]) continue;
      merged[key] = { ...merged[key], ...patch };
    }
    return merged;
  }, [grid.cells, patches]);

  const dirtyKeys = useMemo(() => {
    const keys = new Set<ExpenseGridCellKey>();
    for (const key of Object.keys(cells) as ExpenseGridCellKey[]) {
      const baseline = grid.cells[key];
      if (!baseline) continue;
      if (isCellDirty(cells[key], baseline)) keys.add(key);
    }
    return keys;
  }, [cells, grid.cells]);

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
  const canReadTotals = can("MonthlyMetric.ReadAll");
  const categoryOptions = (categoriesQuery.data ?? []).map((c) => ({
    value: String(c.id),
    label: c.name,
  }));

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

  const gridLoading = list.isLoading || (canReadCategories && categoriesQuery.isLoading);
  const gridError = list.error ?? (canReadCategories ? categoriesQuery.error : null);

  return (
    <SettingsSectionPage
      subtitle={activeTab === "categories" ? t("categories.subtitle") : t("subtitle")}
      actions={activeTab === "expenses" ? saveAction : undefined}
    >
      <Tabs
        value={activeTab}
        onValueChange={(next) => void setTab(next as ExpensePageTab)}
        className="space-y-5"
      >
        <TabsList>
          <TabsTrigger value="expenses" className="gap-1.5 px-3">
            <LayoutGrid className="size-3.5" />
            {t("tabs.expenses")}
          </TabsTrigger>
          {canReadCategories && (
            <TabsTrigger value="categories" className="gap-1.5 px-3">
              <Tags className="size-3.5" />
              {t("tabs.categories")}
            </TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="expenses" className="space-y-5">
          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <SectionCard titleIcon={ChartPie} title={t("summaryTitle")}>
              {summary.isLoading && <ExpenseSummarySkeleton />}
              {!summary.isLoading &&
                (summary.data?.totals.totalAmount === null || byCategory.length === 0) && (
                  <p className="text-muted-foreground py-6 text-center text-sm">{t("noSummary")}</p>
                )}
              {!summary.isLoading &&
                summary.data?.totals.totalAmount !== null &&
                byCategory.length > 0 && (
                  <div className="flex flex-col items-center gap-4">
                    <DonutChart
                      size={160}
                      thickness={32}
                      showPercent
                      ariaLabel={t("summaryTitle")}
                      segments={byCategory.map((c) => ({
                        label: c.categoryName,
                        value: toAmountNumber(c.totals.totalAmount),
                        color: resolveExpenseCategoryColor(c.categoryId, c.categoryCode),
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
                        <li key={c.categoryId} className="flex items-center justify-between gap-2">
                          <span className="text-foreground inline-flex min-w-0 items-center gap-2">
                            <span
                              className="size-2.5 shrink-0 rounded-xs"
                              style={{
                                background: resolveExpenseCategoryColor(
                                  c.categoryId,
                                  c.categoryCode,
                                ),
                              }}
                            />
                            <TruncatedText text={c.categoryName} />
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
              {summary.isLoading && <ExpenseMonthlySkeleton />}
              {!summary.isLoading && monthly.length === 0 && (
                <p className="text-muted-foreground py-6 text-center text-sm">{t("noSummary")}</p>
              )}
              {!summary.isLoading && monthly.length > 0 && (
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
            {canReadCategories && (
              <FilterSelect
                value={params.categoryId}
                onChange={(categoryId) => void setParams({ categoryId })}
                options={categoryOptions}
                placeholder={t("filters.category")}
                allLabel={t("filters.allCategories")}
                className="w-52"
              />
            )}
            {canReadCategories && (
              <AppButton
                type="button"
                variant="outline"
                leftIcon={<Tags className="size-4" />}
                onClick={() => void setTab("categories")}
              >
                {t("manageCategories")}
              </AppButton>
            )}
          </div>

          {/* Tổng doanh thu toàn công ty (họp BOD 07/12/2026) — cùng năm với lưới chi phí bên dưới. */}
          {canReadTotals && renderTotals?.({ year })}

          {gridLoading ? (
            <ExpenseYearGridSkeleton />
          ) : gridError ? (
            <SectionCard titleIcon={LayoutGrid} title={t("gridTitle", { year })}>
              <p className="text-destructive py-6 text-center text-sm">{t("gridLoadError")}</p>
              <div className="flex justify-center gap-2">
                <AppButton
                  variant="outline"
                  onClick={() => {
                    void list.refetch();
                    if (canReadCategories) void categoriesQuery.refetch();
                  }}
                >
                  {t("retry")}
                </AppButton>
              </div>
            </SectionCard>
          ) : (
            <ExpenseYearGrid
              year={year}
              rows={grid.rows}
              cells={cells}
              dirtyKeys={dirtyKeys}
              highlightCategoryId={
                Number.isFinite(highlightCategoryId) ? highlightCategoryId : undefined
              }
              canEdit={canEdit}
              saving={saving}
              onChangeCell={onChangeCell}
              onSave={() => void onSave()}
              onDiscard={onDiscard}
            />
          )}
        </TabsContent>

        {canReadCategories && (
          <TabsContent value="categories">
            <ExpenseCategoryCatalogPanel />
          </TabsContent>
        )}
      </Tabs>
    </SettingsSectionPage>
  );
};
