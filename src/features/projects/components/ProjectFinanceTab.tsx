"use client";

import { useEffect, type ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  EmptyState,
  ErrorState,
  FormSection,
  LoadMoreButton,
  MoneyField,
  Skeleton,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate, formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatDecimal } from "@/shared/utils/format.utils";
import { vndStringToBillion } from "@/shared/utils/vnd-money";
import { flattenPages, projectKeys, projectQueries } from "../queries/project.queries";
import {
  FINANCE_FORM_DEFAULTS,
  financeSchema,
  toFinanceFormValues,
  toFinanceWrite,
  type FinanceFormValues,
} from "../schemas/project.schema";
import { createProjectFinance } from "../services/project.service";
import type { ProjectDetail, ProjectFinanceSnapshot } from "../types/project.type";
import { EM_DASH, getPnlToneClass, readProjectFigures } from "../utils/project.metrics";
import {
  computeForecastPnlPreview,
  DEFAULT_CURRENCY,
  formatPercentTwoDecimals,
  formatProjectMoney,
} from "../utils/project.money";

const FinanceStatCard = ({
  label,
  value,
  notes,
  valueClassName,
  isHero = false,
}: {
  label: string;
  value: string;
  notes: ReactNode[];
  valueClassName?: string;
  isHero?: boolean;
}) => (
  <div
    className={cn(
      "border-border bg-card rounded-2xl border p-5 shadow-2xs",
      isHero && "border-primary/30 bg-accent/40",
    )}
  >
    <p className="text-muted-foreground text-xs font-medium">{label}</p>
    <p
      className={cn(
        "text-foreground mt-1 text-2xl font-semibold tracking-tight tabular-nums",
        valueClassName,
      )}
    >
      {value}
    </p>
    <div className="mt-2 space-y-1">
      {notes.map((note, index) => (
        <div key={index} className="text-muted-foreground text-xs tabular-nums">
          {note}
        </div>
      ))}
    </div>
  </div>
);

const toneOfRaw = (raw: string | null): string => getPnlToneClass(vndStringToBillion(raw));

const toneOfForecast = (raw: string | number | null): string => {
  if (raw === null) return "text-muted-foreground";
  const num = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(num) || num === 0) return "text-muted-foreground";
  return num < 0 ? "text-destructive" : "text-success";
};

const formatForecastText = (
  raw: string | number | null,
  currency: string,
  t: ReturnType<typeof useTranslations<"projects.financeSummary">>,
): string => {
  if (raw === null) return t("noForecast");
  const num = typeof raw === "number" ? raw : Number(raw);
  if (!Number.isFinite(num)) return t("noForecast");
  if (num === 0) return t("breakEven");
  return formatProjectMoney(num, currency, { signed: true }) ?? t("noForecast");
};

const SnapshotFigure = ({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) => (
  <div className="min-w-0">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd className={cn("text-foreground text-sm font-semibold tabular-nums", className)}>{value}</dd>
  </div>
);

const SnapshotRow = ({ item }: { item: ProjectFinanceSnapshot }) => {
  const t = useTranslations("projects.financeSummary");
  const money = (raw: string | null, signed = false) =>
    formatProjectMoney(raw, item.currency, { signed }) ?? EM_DASH;

  return (
    <li className="space-y-3 py-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <p className="text-foreground text-sm font-semibold tabular-nums">
          {formatDisplayDateTime(item.recordedAt)}
        </p>
        <p className="text-muted-foreground text-xs">
          {t("recordedBy", { name: item.createdByName || t("unknownAuthor") })}
        </p>
      </div>
      <dl className="grid grid-cols-2 gap-x-5 gap-y-3 sm:grid-cols-4">
        <SnapshotFigure label={t("contractRevenue")} value={money(item.contractRevenue)} />
        <SnapshotFigure label={t("cost")} value={money(item.budgetCost)} />
        <SnapshotFigure label={t("actualShort")} value={money(item.actualCostCumulative)} />
        <SnapshotFigure
          label={t("usage")}
          value={
            item.budgetUsagePercent === null
              ? t("usageUnknown")
              : `${formatPercentTwoDecimals(item.budgetUsagePercent)}%`
          }
        />
        <SnapshotFigure
          label={t("plannedPnl")}
          value={money(item.plannedPnL, true)}
          className={toneOfRaw(item.plannedPnL)}
        />
        <SnapshotFigure
          label={t("forecastPnl")}
          value={formatForecastText(item.forecastPnL, item.currency, t)}
          className={toneOfForecast(item.forecastPnL)}
        />
        <SnapshotFigure label={t("currency")} value={item.currency} />
      </dl>
      <p className="text-muted-foreground text-xs">
        <span className="text-foreground font-medium">{t("notes")}: </span>
        {item.notes || EM_DASH}
      </p>
    </li>
  );
};

const FinanceHistory = ({ projectId }: { projectId: string }) => {
  const t = useTranslations("projects.financeSummary");
  const history = useInfiniteQuery(projectQueries.finances(projectId));
  const rows = flattenPages(history.data?.pages);

  return (
    <section className="border-border bg-card rounded-2xl border px-5 py-4 shadow-2xs">
      <h3 className="text-foreground text-base font-semibold">{t("historyTitle")}</h3>
      {history.isPending && <Skeleton className="mt-3 h-24 w-full rounded-xl" />}
      {history.isError && rows.length === 0 && (
        <div className="mt-3">
          <ErrorState error={history.error} onRetry={() => void history.refetch()} />
        </div>
      )}
      {history.isSuccess && rows.length === 0 && (
        <p className="text-muted-foreground py-3 text-sm">{t("historyEmpty")}</p>
      )}
      {rows.length > 0 && (
        <ul className="divide-border mt-1 divide-y">
          {rows.map((item) => (
            <SnapshotRow key={item.id} item={item} />
          ))}
        </ul>
      )}
      {rows.length > 0 && (
        <LoadMoreButton
          hasMore={history.hasNextPage}
          isLoading={history.isFetchingNextPage}
          isError={history.isFetchNextPageError}
          onLoadMore={() => void history.fetchNextPage()}
        />
      )}
    </section>
  );
};

const FinanceWriteForm = ({ projectId }: { projectId: string }) => {
  const t = useTranslations("projects.financeSummary");
  const tProjects = useTranslations("projects");
  const queryClient = useQueryClient();
  const latest = useQuery(projectQueries.financeLatest(projectId));

  const form = useForm<FinanceFormValues>({
    resolver: zodResolver(financeSchema),
    defaultValues: FINANCE_FORM_DEFAULTS,
  });

  const [watchedRevenue, watchedActual, watchedRemaining] = useWatch({
    control: form.control,
    name: ["contractRevenue", "actualCostCumulative", "estimatedRemainingCost"],
  });
  const forecastPreview = computeForecastPnlPreview(
    watchedRevenue ?? "",
    watchedActual ?? "",
    watchedRemaining ?? "",
  );

  useEffect(() => {
    if (latest.isSuccess) {
      form.reset(toFinanceFormValues(latest.data), { keepDirtyValues: true });
    }
  }, [form, latest.isSuccess, latest.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createProjectFinance(projectId, toFinanceWrite(values)),
    successMessage: tProjects("financeSaved"),
    onSuccess: async (snapshot) => {
      form.reset(toFinanceFormValues(snapshot));
      await Promise.all([
        queryClient.resetQueries({ queryKey: projectKeys.finances(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.financeLatest(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
      ]);
    },
  });

  return (
    <FormProvider {...form}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (latest.isSuccess) submitForm();
        }}
      >
        <FormSection title={t("saveTitle")} description={t("saveDescription")}>
          {latest.isPending && <Skeleton className="h-40 w-full rounded-xl" />}
          {latest.isError && (
            <ErrorState
              error={latest.error}
              title={t("latestError")}
              onRetry={() => void latest.refetch()}
            />
          )}
          {latest.isSuccess && (
            <>
              {latest.data === null && (
                <p className="text-muted-foreground text-xs">{t("noSnapshotHint")}</p>
              )}
              <p className="text-muted-foreground text-xs">{t("writeCurrencyNote")}</p>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <MoneyField<FinanceFormValues>
                  name="contractRevenue"
                  label={t("contractRevenue")}
                  currency={DEFAULT_CURRENCY}
                  required
                />
                <MoneyField<FinanceFormValues>
                  name="budgetCost"
                  label={t("cost")}
                  currency={DEFAULT_CURRENCY}
                  required
                />
                <MoneyField<FinanceFormValues>
                  name="actualCostCumulative"
                  label={t("actual")}
                  currency={DEFAULT_CURRENCY}
                  required
                />
                <MoneyField<FinanceFormValues>
                  name="estimatedRemainingCost"
                  label={t("estimatedRemainingCost")}
                  currency={DEFAULT_CURRENCY}
                  helperText={t("estimatedRemainingCostHint")}
                />
              </div>
              <div className="bg-muted/40 flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm">
                <span className="text-muted-foreground font-medium">{t("forecastPreview")}</span>
                <span className={cn("font-semibold tabular-nums", toneOfForecast(forecastPreview))}>
                  {formatForecastText(forecastPreview, DEFAULT_CURRENCY, t)}
                </span>
              </div>
              <TextareaField<FinanceFormValues> name="notes" label={t("notes")} rows={3} />
              <AppButton type="submit" loading={isPending}>
                {t("save")}
              </AppButton>
            </>
          )}
        </FormSection>
      </form>
    </FormProvider>
  );
};

export const ProjectFinanceTab = ({
  project,
  canUpdate,
}: {
  project: ProjectDetail;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.financeSummary");
  const projectId = String(project.id);
  const figures = readProjectFigures(project);
  const finance = project.latestFinance;
  const currency = finance?.currency ?? DEFAULT_CURRENCY;
  const money = (raw: string | null | undefined, signed = false) =>
    formatProjectMoney(raw, currency, { signed }) ?? EM_DASH;
  const isVnd = currency === DEFAULT_CURRENCY;

  return (
    <div className="space-y-4">
      {finance === null ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <FinanceStatCard
            label={t("contractRevenue")}
            value={money(finance.contractRevenue)}
            notes={[isVnd ? t("currencyNote") : t("currencyRaw", { currency })]}
          />
          <FinanceStatCard
            label={t("cost")}
            value={money(finance.budgetCost)}
            notes={[
              t("costActualNote", {
                value: money(finance.actualCostCumulative),
                percent:
                  finance.budgetUsagePercent === null
                    ? t("usageUnknown")
                    : `${formatPercentTwoDecimals(finance.budgetUsagePercent)}%`,
              }),
              Boolean(isVnd && figures.costPerManMonthMillion !== null) &&
                t("costPerManMonth", { value: formatDecimal(figures.costPerManMonthMillion) }),
            ].filter(Boolean)}
          />
          <FinanceStatCard
            label={t("timeline")}
            value={t("timelineValue", { months: formatDecimal(figures.durationMonths) })}
            notes={[
              t("timelineRange", {
                from: formatDisplayDate(project.startDate),
                to: formatDisplayDate(project.plannedAcceptanceDate || project.plannedEndDate),
              }),
              t("effortNote", {
                headcount: project.headcount,
                manMonths: formatDecimal(project.estimatedManMonths),
              }),
            ]}
          />
          <FinanceStatCard
            isHero
            label={t("plannedPnl")}
            value={money(finance.plannedPnL, true)}
            valueClassName={toneOfRaw(finance.plannedPnL)}
            notes={[
              t("margin", {
                value:
                  figures.marginPercent === null
                    ? t("marginUnknown")
                    : `${formatPercentTwoDecimals(figures.marginPercent)}%`,
              }),
            ]}
          />
          <FinanceStatCard
            isHero
            label={t("forecastPnl")}
            value={formatForecastText(finance.forecastPnL, currency, t)}
            valueClassName={toneOfForecast(finance.forecastPnL)}
            notes={[
              finance.estimatedRemainingCost !== null
                ? `${t("estimatedRemainingCost")}: ${money(finance.estimatedRemainingCost)}`
                : t("noForecast"),
            ]}
          />
        </div>
      )}

      <FinanceHistory projectId={projectId} />

      {canUpdate && <FinanceWriteForm projectId={projectId} />}
    </div>
  );
};
