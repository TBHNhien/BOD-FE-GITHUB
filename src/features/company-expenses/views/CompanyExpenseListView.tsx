"use client";

import { useCallback, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChartPie, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataListView,
  DataPagination,
  DonutChart,
  FilterSelect,
  RowActionsMenu,
  SectionCard,
  SettingsSectionPage,
  TableSkeleton,
  TruncatedText,
  useConfirm,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { CompanyExpenseFormDrawer } from "../components/CompanyExpenseFormDrawer";
import {
  EXPENSE_CATEGORIES,
  EXPENSE_CATEGORY_COLORS,
  isExpenseCategory,
  toAmountNumber,
  yearOptions,
} from "../constants/company-expense.constants";
import { companyExpenseQueries, refreshCompanyExpenses } from "../queries/company-expense.queries";
import { deleteCompanyExpense } from "../services/company-expense.service";
import type { CompanyExpenseRecord } from "../types/company-expense.type";

const currentYear = new Date().getFullYear();

const searchParsers = {
  year: parseAsString.withDefault(String(currentYear)),
  category: parseAsString.withDefault(""),
  page: parseAsInteger.withDefault(1),
  pageSize: parseAsInteger.withDefault(10),
};

/** Nhập các khoản chi phí doanh nghiệp (6.3) — nguồn của "Cơ cấu chi phí" ở Tổng quan điều hành. */
export const CompanyExpenseListView = () => {
  const t = useTranslations("companyExpenses");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const [params, setParams] = useQueryStates(searchParsers, {
    history: "replace",
    clearOnDefault: true,
  });
  const [drawer, setDrawer] = useState<{ open: boolean; record: CompanyExpenseRecord | null }>({
    open: false,
    record: null,
  });

  const filter = useMemo(
    () => ({
      year: params.year ? Number(params.year) : undefined,
      category: isExpenseCategory(params.category) ? params.category : undefined,
    }),
    [params.year, params.category],
  );
  const list = useQuery(
    companyExpenseQueries.list({ ...filter, page: params.page, pageSize: params.pageSize }),
  );
  const summary = useQuery(companyExpenseQueries.summary(filter));

  const canUpdate = can("CompanyExpense.Update");
  const canDelete = can("CompanyExpense.Delete");
  const items = list.data?.items ?? [];

  const periodLabel = useCallback(
    (record: CompanyExpenseRecord) => {
      const [year, month] = record.periodStart.split("-");
      return record.periodType === "MONTH"
        ? t("periodLabel.MONTH", { month: Number(month), year })
        : t("periodLabel.YEAR", { year });
    },
    [t],
  );

  const amountLabel = (record: CompanyExpenseRecord) =>
    record.amount === null ? t("notEntered") : formatVndCurrency(toAmountNumber(record.amount));

  const requestDelete = (record: CompanyExpenseRecord) =>
    confirmDestructive({
      title: t("deleteTitle", {
        category: t(`category.${record.category}`),
        period: periodLabel(record),
      }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteCompanyExpense(record.id);
        if (handleApiResponse(res, { successMessage: t("deletedSuccess") })) {
          await refreshCompanyExpenses(queryClient);
          // Hết dòng ở trang cuối → lùi về trang hợp lệ gần nhất.
          if (items.length === 1 && params.page > 1) void setParams({ page: params.page - 1 });
        }
      },
    });

  const createButton = (
    <Can policy="CompanyExpense.Create">
      <AppButton
        leftIcon={<Plus className="size-4" />}
        onClick={() => setDrawer({ open: true, record: null })}
      >
        {t("createButton")}
      </AppButton>
    </Can>
  );

  const byCategory = summary.data?.byCategory ?? [];
  const total = toAmountNumber(summary.data?.totals.totalAmount);

  return (
    <SettingsSectionPage subtitle={t("subtitle")} actions={createButton}>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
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

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <FilterSelect
              value={params.year}
              onChange={(year) => void setParams({ year, page: 1 })}
              options={yearOptions().map((y) => ({
                value: y,
                label: t("yearOption", { year: y }),
              }))}
              placeholder={t("filters.year")}
              allLabel={t("filters.allYears")}
              className="w-40"
            />
            <FilterSelect
              value={params.category}
              onChange={(category) => void setParams({ category, page: 1 })}
              options={EXPENSE_CATEGORIES.map((c) => ({ value: c, label: t(`category.${c}`) }))}
              placeholder={t("filters.category")}
              allLabel={t("filters.allCategories")}
              className="w-52"
            />
          </div>
          <DataListView
            loading={list.isLoading}
            error={list.error}
            isEmpty={items.length === 0}
            onRetry={() => void list.refetch()}
            loadingFallback={<TableSkeleton rows={6} />}
            emptyAction={createButton}
            pagination={
              <DataPagination
                page={params.page}
                pageSize={params.pageSize}
                total={list.data?.total ?? 0}
                onPageChange={(page) => void setParams({ page })}
                onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
              />
            }
          >
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
              {items.map((record) => (
                <div
                  key={record.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setDrawer({ open: true, record })}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setDrawer({ open: true, record });
                    }
                  }}
                  className="border-border bg-card hover:border-primary/35 focus-visible:border-primary flex h-full cursor-pointer flex-col gap-3 rounded-2xl border p-5 shadow-2xs transition-colors outline-none"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-foreground inline-flex items-center gap-2 text-base leading-snug font-bold">
                        <span
                          className="size-2.5 shrink-0 rounded-xs"
                          style={{ background: EXPENSE_CATEGORY_COLORS[record.category] }}
                        />
                        {t(`category.${record.category}`)}
                      </h3>
                      <p className="text-muted-foreground text-xs">{periodLabel(record)}</p>
                    </div>
                    <div onClick={(e) => e.stopPropagation()}>
                      <RowActionsMenu
                        readOnly={!canUpdate}
                        onEdit={() => setDrawer({ open: true, record })}
                        onDelete={canDelete ? () => requestDelete(record) : undefined}
                      />
                    </div>
                  </div>
                  <p
                    className={
                      record.amount === null
                        ? "text-muted-foreground text-lg font-semibold"
                        : "text-foreground text-2xl font-bold tracking-[-0.025em] tabular-nums"
                    }
                  >
                    {amountLabel(record)}
                  </p>
                  {Boolean(record.notes) && (
                    <TruncatedText
                      text={record.notes!}
                      lines={2}
                      className="text-muted-foreground border-border mt-auto border-t pt-3 text-xs"
                    />
                  )}
                </div>
              ))}
            </div>
          </DataListView>
        </div>
      </div>

      <CompanyExpenseFormDrawer
        open={drawer.open}
        onOpenChange={(open) => setDrawer((prev) => ({ ...prev, open }))}
        record={drawer.record}
      />
    </SettingsSectionPage>
  );
};
