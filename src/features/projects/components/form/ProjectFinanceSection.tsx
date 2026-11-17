"use client";

import { CircleDollarSign } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { DatePickerField, FormSection, MoneyField } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatSignedBillionVnd } from "@/shared/utils/format.utils";
import type { ProjectFormValues } from "../../schemas/project.schema";
import { computeProjectMetrics, getPnlToneClass } from "../../utils/project.metrics";
import type { ProjectFormMode } from "./project-form.types";

const PreviewItem = ({
  label,
  value,
  note,
  valueClassName,
}: {
  label: string;
  value: string;
  note?: string;
  valueClassName?: string;
}) => (
  <div className="space-y-0.5 py-2 sm:px-4 sm:first:pl-0">
    <dt className="text-muted-foreground text-xs font-medium">{label}</dt>
    <dd
      className={cn(
        "text-foreground text-lg leading-snug font-semibold tracking-tight tabular-nums",
        valueClassName,
      )}
    >
      {value}
    </dd>
    {Boolean(note) && <dd className="text-muted-foreground text-xs tabular-nums">{note}</dd>}
  </div>
);

const ProjectFinancePreview = ({ mode }: { mode: ProjectFormMode }) => {
  const tSummary = useTranslations("projects.financeSummary");
  const { control } = useFormContext<ProjectFormValues>();
  const [contractValue, costBudget, actualCost, progress, startDate, endDate] = useWatch({
    control,
    name: ["contractValue", "costBudget", "actualCost", "progress", "startDate", "endDate"],
  });

  const metrics = computeProjectMetrics({
    contractValue,
    costBudget,
    actualCost,
    progress,
    startDate,
    endDate,
    headcount: 0,
    manMonths: 0,
  });

  return (
    <dl className="border-border/70 divide-border/70 grid grid-cols-1 border-t pt-2 sm:grid-cols-3 sm:divide-x">
      <PreviewItem
        label={tSummary("timeline")}
        value={
          metrics.durationMonths > 0
            ? tSummary("timelineValue", { months: formatDecimal(metrics.durationMonths) })
            : "—"
        }
      />
      <PreviewItem
        label={tSummary("previewPnl")}
        value={formatSignedBillionVnd(metrics.plannedPnl)}
        note={tSummary("margin", { value: formatDecimal(metrics.plannedMarginPercent) })}
        valueClassName={getPnlToneClass(metrics.plannedPnl)}
      />
      {mode === "edit" && (
        <PreviewItem
          label={tSummary("previewCostUsed")}
          value={`${formatDecimal(metrics.costUsedPercent)}%`}
          valueClassName={cn(metrics.isCostOverrun && "text-warning")}
        />
      )}
    </dl>
  );
};

export const ProjectFinanceSection = ({ mode }: { mode: ProjectFormMode }) => {
  const tSections = useTranslations("projects.sections");
  const tFields = useTranslations("projects.fields");

  return (
    <FormSection
      title={tSections("financeTitle")}
      description={tSections("financeDescription")}
      icon={<CircleDollarSign className="size-5" />}
    >
      <div
        className={cn("grid grid-cols-1 gap-4 sm:grid-cols-2", mode === "edit" && "lg:grid-cols-3")}
      >
        <MoneyField<ProjectFormValues>
          name="contractValue"
          label={tFields("contractValue")}
          required
        />
        <MoneyField<ProjectFormValues> name="costBudget" label={tFields("costBudget")} required />
        {mode === "edit" && (
          <MoneyField<ProjectFormValues> name="actualCost" label={tFields("actualCost")} />
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <DatePickerField<ProjectFormValues>
          name="startDate"
          label={tFields("startDate")}
          required
        />
        <DatePickerField<ProjectFormValues> name="endDate" label={tFields("endDate")} required />
      </div>

      <ProjectFinancePreview mode={mode} />
    </FormSection>
  );
};
