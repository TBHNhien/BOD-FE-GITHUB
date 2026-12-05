"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useInfiniteQuery, useQuery, useQueryClient } from "@tanstack/react-query";
import { Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  ErrorState,
  FormSection,
  InputField,
  LoadMoreButton,
  SelectField,
  Skeleton,
  StatusBadge,
  TextareaField,
  TruncatedText,
} from "@/shared/components";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatDisplayDateTime } from "@/shared/utils/date.utils";
import { formatNumber } from "@/shared/utils/format.utils";
import { SCHEDULE_TONE } from "../configs/project.columns";
import { PROJECT_SCHEDULE_LIST } from "../constants/project.constants";
import { flattenPages, projectKeys, projectQueries } from "../queries/project.queries";
import {
  progressSchema,
  toProgressFormValues,
  toProgressWrite,
  type ProgressFormValues,
} from "../schemas/project.schema";
import { createProgressReport } from "../services/project.service";
import { buildProgressAutofillValues } from "../utils/project-dossier.autofill";
import type { ProjectDetail } from "../types/project.type";

const ProgressHistory = ({ projectId }: { projectId: string }) => {
  const t = useTranslations("projects.progressHistory");
  const tSchedule = useTranslations("projects.schedule");
  const history = useInfiniteQuery(projectQueries.progress(projectId));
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
        <p className="text-muted-foreground py-3 text-sm">{t("empty")}</p>
      )}
      {rows.length > 0 && (
        <ul className="divide-border mt-1 divide-y">
          {rows.map((item) => (
            <li key={item.id} className="space-y-2 py-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-foreground text-sm font-semibold tabular-nums">
                    {t("percent", { value: formatNumber(item.progressPercent) })}
                  </p>
                  <p className="text-muted-foreground text-xs tabular-nums">
                    {formatDisplayDateTime(item.recordedAt)}
                    {" · "}
                    {item.updatedByName || t("unknownAuthor")}
                  </p>
                </div>
                <StatusBadge
                  tone={SCHEDULE_TONE[item.scheduleStatus]}
                  className="whitespace-nowrap"
                >
                  {tSchedule(item.scheduleStatus)}
                </StatusBadge>
              </div>
              <div className="space-y-0.5">
                <p className="text-muted-foreground text-xs font-medium">{t("summary")}</p>
                <TruncatedText text={item.summary} lines={3} className="text-foreground text-sm" />
              </div>
              {Boolean(item.blockers) && (
                <div className="space-y-0.5">
                  <p className="text-muted-foreground text-xs font-medium">{t("blockers")}</p>
                  <TruncatedText
                    text={item.blockers!}
                    lines={2}
                    className="text-foreground text-sm"
                  />
                </div>
              )}
            </li>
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

const ProgressWriteForm = ({ project }: { project: ProjectDetail }) => {
  const t = useTranslations("projects.progressHistory");
  const tSchedule = useTranslations("projects.schedule");
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const { can } = usePermissions();
  const lookups = useQuery({ ...projectQueries.lookups(), enabled: can("Project.ReadAll") });

  const form = useForm<ProgressFormValues>({
    resolver: zodResolver(progressSchema),
    defaultValues: toProgressFormValues(project),
  });

  useEffect(() => {
    form.reset(toProgressFormValues(project), { keepDirtyValues: true });
  }, [form, project]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      createProgressReport(projectId, toProgressWrite(values, project.projectRevision ?? 0)),
    successMessage: tProjects("progressSaved"),
    onSuccess: async (report) => {
      form.reset(toProgressFormValues(report));
      await Promise.all([
        queryClient.resetQueries({ queryKey: projectKeys.progress(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
        queryClient.invalidateQueries({ queryKey: [...projectKeys.all, "counts"] }),
      ]);
    },
  });

  const scheduleOptions = (lookups.data?.scheduleStatuses ?? PROJECT_SCHEDULE_LIST).map(
    (status) => ({ value: status, label: tSchedule(status) }),
  );

  return (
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
              unit="%"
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
          <div className="flex flex-wrap items-center gap-3">
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => form.reset(buildProgressAutofillValues())}
            >
              {tCommon("autofill")}
            </AppButton>
            <AppButton type="submit" loading={isPending}>
              {t("save")}
            </AppButton>
          </div>
        </FormSection>
      </form>
    </FormProvider>
  );
};

export const ProjectProgressTab = ({
  project,
  canUpdate,
}: {
  project: ProjectDetail;
  canUpdate: boolean;
}) => (
  <div className="space-y-4">
    <ProgressHistory projectId={String(project.id)} />
    {canUpdate && <ProgressWriteForm project={project} />}
  </div>
);
