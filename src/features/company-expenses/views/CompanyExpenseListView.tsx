"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ChartColumnIncreasing, ChartPie, Clock, PenLine, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { handleApiResponse } from "@/shared/api/handle-api";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ComboChart,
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
import { ExpenseRowEditor } from "../components/ExpenseRowEditor";
import {
  EXPENSE_CATEGORIES,
  EXPENSE_CATEGORY_COLORS,
  isExpenseCategory,
  MONTHS,
  toAmountNumber,
  yearOptions,
} from "../constants/company-expense.constants";
import { companyExpenseQueries, refreshCompanyExpenses } from "../queries/company-expense.queries";
import { deleteCompanyExpense } from "../services/company-expense.service";
import type { CompanyExpenseRecord } from "../types/company-expense.type";

const currentYear = new Date().getFullYear();

/** BE trả UTC; hiển thị theo giờ máy người dùng (dd/mm/yyyy hh:mm). */
const formatStamp = (iso: string | null): string => {
  if (!iso) return "—";
  const date = new Date(/(Z|[+-]\d\d:?\d\d)$/.test(iso) ? iso : `${iso}Z`);
  return Number.isNaN(date.getTime())
    ? iso
    : date.toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });
};

const searchParsers = {
  year: parseAsString.withDefault(String(currentYear)),
  category: parseAsString.withDefault(""),
  /** Rỗng = cả năm; chỉ có tác dụng khi đã chọn năm. */
  month: parseAsString.withDefault(""),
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
  // Nhập ngay trên danh sách: dòng đang sửa + các dòng mới (nháp) chưa lưu.
  const [editingId, setEditingId] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<number[]>([]);
  const draftSeq = useRef(0);

  const filter = useMemo(
    () => ({
      year: params.year ? Number(params.year) : undefined,
      month: params.year && params.month ? Number(params.month) : undefined,
      category: isExpenseCategory(params.category) ? params.category : undefined,
    }),
    [params.year, params.month, params.category],
  );
  // Xu hướng theo tháng không chịu bộ lọc tháng (luôn đủ 12 tháng của năm đang xem).
  const trendFilter = useMemo(
    () => ({ year: filter.year, category: filter.category }),
    [filter.year, filter.category],
  );
  const trend = useQuery({
    ...companyExpenseQueries.summary(trendFilter),
    enabled: Boolean(filter.year),
  });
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
        onClick={() => setDrafts((current) => [...current, ++draftSeq.current])}
      >
        {t("createButton")}
      </AppButton>
    </Can>
  );

  const byCategory = summary.data?.byCategory ?? [];
  const total = toAmountNumber(summary.data?.totals.totalAmount);
  const monthly = trend.data?.monthlyTrend ?? [];

  return (
    <SettingsSectionPage subtitle={t("subtitle")} actions={createButton}>
      <div className="grid grid-cols-1 gap-5 2xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 2xl:grid-cols-1 2xl:content-start">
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

          {monthly.length > 0 && (
            <SectionCard stretch titleIcon={ChartColumnIncreasing} title={t("monthlyTitle")}>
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
            </SectionCard>
          )}
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <FilterSelect
              value={params.year}
              onChange={(year) => void setParams({ year, month: "", page: 1 })}
              options={yearOptions().map((y) => ({
                value: y,
                label: t("yearOption", { year: y }),
              }))}
              placeholder={t("filters.year")}
              allLabel={t("filters.allYears")}
              className="w-40"
            />
            {Boolean(params.year) && (
              <FilterSelect
                value={params.month}
                onChange={(month) => void setParams({ month, page: 1 })}
                options={MONTHS.map((m) => ({ value: m, label: t("monthOption", { month: m }) }))}
                placeholder={t("filters.month")}
                allLabel={t("filters.allMonths")}
                className="w-40"
              />
            )}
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
            isEmpty={items.length === 0 && drafts.length === 0}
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
            <ul className="border-border bg-card divide-border divide-y rounded-2xl border shadow-2xs">
              <li
                aria-hidden
                className="text-muted-foreground bg-muted/40 hidden items-center gap-x-4 rounded-t-2xl px-4 py-2.5 text-xs font-bold md:grid md:grid-cols-[minmax(0,1.2fr)_8rem_minmax(0,1.4fr)_13rem_2.25rem]"
              >
                <span>{t("columns.category")}</span>
                <span className="text-right">{t("columns.amount")}</span>
                <span>{t("columns.notes")}</span>
                <span>{t("columns.history")}</span>
                <span />
              </li>
              {items.map((record) =>
                editingId === record.id ? (
                  <li key={record.id}>
                    <ExpenseRowEditor record={record} onClose={() => setEditingId(null)} />
                  </li>
                ) : (
                  <li
                    key={record.id}
                    onDoubleClick={canUpdate ? () => setEditingId(record.id) : undefined}
                    className="hover:bg-muted/40 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-2 px-4 py-3 transition-colors md:grid-cols-[minmax(0,1.2fr)_8rem_minmax(0,1.4fr)_13rem_2.25rem] md:items-center"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-foreground inline-flex items-center gap-2 text-sm font-bold">
                        <span
                          className="size-2.5 shrink-0 rounded-xs"
                          style={{ background: EXPENSE_CATEGORY_COLORS[record.category] }}
                        />
                        {t(`category.${record.category}`)}
                      </p>
                      <p className="text-muted-foreground text-xs">{periodLabel(record)}</p>
                    </div>
                    <p
                      className={
                        record.amount === null
                          ? "text-muted-foreground text-sm font-semibold md:text-right"
                          : "text-foreground text-sm font-bold tabular-nums md:text-right"
                      }
                    >
                      {amountLabel(record)}
                    </p>
                    <div className="order-last col-span-2 min-w-0 md:order-none md:col-span-1">
                      {Boolean(record.notes) && (
                        <TruncatedText
                          text={record.notes!}
                          lines={1}
                          className="text-muted-foreground text-xs"
                        />
                      )}
                    </div>
                    <ul className="text-muted-foreground order-last col-span-2 space-y-0.5 text-xs tabular-nums md:order-none md:col-span-1">
                      <li className="inline-flex items-center gap-1.5">
                        <Clock aria-hidden className="size-3.5 shrink-0" />
                        {t("history.created", { time: formatStamp(record.createdAt) })}
                      </li>
                      {Boolean(record.lastModifiedAt) &&
                        record.lastModifiedAt !== record.createdAt && (
                          <li className="flex items-center gap-1.5">
                            <PenLine aria-hidden className="size-3.5 shrink-0" />
                            {t("history.modified", { time: formatStamp(record.lastModifiedAt) })}
                          </li>
                        )}
                    </ul>
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="col-start-2 row-start-1 md:col-start-auto md:row-start-auto"
                    >
                      {(canUpdate || canDelete) && (
                        <RowActionsMenu
                          onEdit={canUpdate ? () => setEditingId(record.id) : undefined}
                          onDelete={canDelete ? () => requestDelete(record) : undefined}
                        />
                      )}
                    </div>
                  </li>
                ),
              )}
              {drafts.map((key) => (
                <li key={`draft-${key}`}>
                  <ExpenseRowEditor
                    record={null}
                    onClose={() => setDrafts((current) => current.filter((item) => item !== key))}
                  />
                </li>
              ))}
            </ul>
          </DataListView>
        </div>
      </div>
    </SettingsSectionPage>
  );
};
