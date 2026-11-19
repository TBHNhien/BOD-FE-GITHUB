"use client";

import type { ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { AppButton, EmptyState, FormSection, MoneyField, TextareaField } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { vndStringToBillion } from "@/shared/utils/vnd-money";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  FINANCE_FORM_DEFAULTS,
  financeSchema,
  toFinanceWrite,
  type FinanceFormValues,
} from "../schemas/project.schema";
import { createProjectFinance } from "../services/project.service";
import type { ProjectDetail } from "../types/project.type";
import { EM_DASH, getPnlToneClass, readProjectFigures } from "../utils/project.metrics";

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

export const ProjectFinanceTab = ({
  project,
  canUpdate,
}: {
  project: ProjectDetail;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.financeSummary");
  const tProjects = useTranslations("projects");
  const queryClient = useQueryClient();
  const figures = readProjectFigures(project);
  const history = useQuery(projectQueries.finances(String(project.id)));
  const latest = useQuery(projectQueries.financeLatest(String(project.id)));

  const form = useForm<FinanceFormValues>({
    resolver: zodResolver(financeSchema),
    defaultValues: FINANCE_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createProjectFinance(project.id, toFinanceWrite(values)),
    successMessage: tProjects("financeSaved"),
    onSuccess: async () => {
      form.reset(FINANCE_FORM_DEFAULTS);
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const revenue =
    figures.revenueBillion === null ? EM_DASH : formatBillionVnd(figures.revenueBillion);
  const budget = figures.budgetBillion === null ? EM_DASH : formatBillionVnd(figures.budgetBillion);
  const actual = figures.actualBillion === null ? EM_DASH : formatBillionVnd(figures.actualBillion);
  const planned =
    figures.plannedPnlBillion === null
      ? EM_DASH
      : formatSignedBillionVnd(figures.plannedPnlBillion);
  const forecast =
    figures.forecastPnlBillion === null
      ? EM_DASH
      : formatSignedBillionVnd(figures.forecastPnlBillion);
  const notesPreview = latest.data?.notes;

  return (
    <div className="space-y-4">
      {project.latestFinance === null ? (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <FinanceStatCard
            label={t("revenue")}
            value={revenue}
            notes={[t("revenueNote"), notesPreview ? notesPreview : t("currencyNote")]}
          />
          <FinanceStatCard
            label={t("cost")}
            value={budget}
            notes={[
              t("costActualNote", {
                value: actual,
                percent:
                  figures.budgetUsagePercent === null
                    ? EM_DASH
                    : formatDecimal(figures.budgetUsagePercent),
              }),
              figures.costPerManMonthMillion === null
                ? EM_DASH
                : t("costPerManMonth", { value: formatDecimal(figures.costPerManMonthMillion) }),
            ]}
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
            label={t("pnl")}
            value={planned}
            valueClassName={getPnlToneClass(figures.plannedPnlBillion)}
            notes={[
              t("margin", {
                value:
                  figures.marginPercent === null ? EM_DASH : formatDecimal(figures.marginPercent),
              }),
              t("pnlForecast", { value: forecast }),
            ]}
          />
        </div>
      )}

      <section className="border-border bg-card rounded-2xl border px-5 py-4 shadow-2xs">
        <h3 className="text-foreground text-base font-semibold">{t("historyTitle")}</h3>
        <div className="divide-border mt-3 divide-y">
          {(history.data?.items ?? []).map((item) => {
            const itemRevenue = vndStringToBillion(item.contractRevenue);
            const itemPnl = vndStringToBillion(item.plannedPnL);
            return (
              <div
                key={item.id}
                className="flex flex-wrap items-baseline justify-between gap-3 py-3"
              >
                <div>
                  <p className="text-foreground text-sm font-semibold tabular-nums">
                    {itemRevenue === null ? EM_DASH : formatBillionVnd(itemRevenue)}
                  </p>
                  <p className="text-muted-foreground text-xs tabular-nums">
                    {formatDisplayDate(item.recordedAt)}
                  </p>
                </div>
                <p className={cn("text-sm font-semibold tabular-nums", getPnlToneClass(itemPnl))}>
                  {itemPnl === null ? EM_DASH : formatSignedBillionVnd(itemPnl)}
                </p>
              </div>
            );
          })}
          {(history.data?.items.length ?? 0) === 0 && (
            <p className="text-muted-foreground py-3 text-sm">{t("emptyDescription")}</p>
          )}
        </div>
      </section>

      {canUpdate && (
        <FormProvider {...form}>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              submitForm();
            }}
          >
            <FormSection title={t("saveTitle")} description={t("saveDescription")}>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <MoneyField<FinanceFormValues>
                  name="contractRevenue"
                  label={t("revenue")}
                  required
                />
                <MoneyField<FinanceFormValues> name="budgetCost" label={t("cost")} required />
                <MoneyField<FinanceFormValues>
                  name="actualCostCumulative"
                  label={t("actual")}
                  required
                />
                <MoneyField<FinanceFormValues>
                  name="forecastPnL"
                  label={t("forecast")}
                  min={-9999}
                />
              </div>
              <TextareaField<FinanceFormValues> name="notes" label={t("notes")} rows={3} />
              <AppButton type="submit" loading={isPending}>
                {t("save")}
              </AppButton>
            </FormSection>
          </form>
        </FormProvider>
      )}
    </div>
  );
};
