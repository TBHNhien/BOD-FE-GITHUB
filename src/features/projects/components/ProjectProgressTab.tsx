"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  FormSection,
  InputField,
  SelectField,
  StatusBadge,
  TextareaField,
  TruncatedText,
} from "@/shared/components";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { SCHEDULE_TONE } from "../configs/project.columns";
import { PROJECT_SCHEDULE_LIST } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  PROGRESS_FORM_DEFAULTS,
  progressSchema,
  toProgressWrite,
  type ProgressFormValues,
} from "../schemas/project.schema";
import { createProgressReport } from "../services/project.service";
import { EM_DASH } from "../utils/project.metrics";

export const ProjectProgressTab = ({
  projectId,
  canUpdate,
}: {
  projectId: string;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.progressHistory");
  const tSchedule = useTranslations("projects.schedule");
  const tProjects = useTranslations("projects");
  const queryClient = useQueryClient();
  const history = useQuery(projectQueries.progress(projectId));

  const form = useForm<ProgressFormValues>({
    resolver: zodResolver(progressSchema),
    defaultValues: PROGRESS_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createProgressReport(projectId, toProgressWrite(values)),
    successMessage: tProjects("progressSaved"),
    onSuccess: async () => {
      form.reset(PROGRESS_FORM_DEFAULTS);
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const scheduleOptions = PROJECT_SCHEDULE_LIST.map((status) => ({
    value: status,
    label: tSchedule(status),
  }));

  return (
    <div className="space-y-4">
      <section className="border-border bg-card divide-border divide-y rounded-2xl border px-6 py-2 shadow-2xs">
        {(history.data?.items ?? []).map((item) => (
          <div key={item.id} className="space-y-2 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-foreground text-sm font-semibold tabular-nums">
                  {t("percent", { value: item.progressPercent })}
                </p>
                <p className="text-muted-foreground text-xs tabular-nums">
                  {formatDisplayDate(item.recordedAt)}
                  {" • "}
                  {item.updatedByName || EM_DASH}
                </p>
              </div>
              <StatusBadge tone={SCHEDULE_TONE[item.scheduleStatus]} className="whitespace-nowrap">
                {tSchedule(item.scheduleStatus)}
              </StatusBadge>
            </div>
            <TruncatedText text={item.summary} lines={3} className="text-foreground text-sm" />
            {item.blockers && (
              <TruncatedText
                text={item.blockers}
                lines={2}
                className="text-muted-foreground text-xs"
              />
            )}
          </div>
        ))}
        {(history.data?.items.length ?? 0) === 0 && (
          <p className="text-muted-foreground py-4 text-sm">{t("empty")}</p>
        )}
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
                <InputField<ProgressFormValues>
                  name="progressPercent"
                  type="number"
                  min={0}
                  max={100}
                  step="0.01"
                  label={t("percentLabel")}
                  required
                />
                <SelectField<ProgressFormValues>
                  name="scheduleStatus"
                  label={t("scheduleLabel")}
                  options={scheduleOptions}
                  required
                />
              </div>
              <TextareaField<ProgressFormValues>
                name="summary"
                label={t("summary")}
                rows={3}
                required
              />
              <TextareaField<ProgressFormValues> name="blockers" label={t("blockers")} rows={3} />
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
