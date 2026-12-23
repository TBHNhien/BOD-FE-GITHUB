"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Gauge, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import {
  AppButton,
  FormDrawer,
  InputField,
  SelectField,
  SliderField,
  TextareaField,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { PROJECT_SCHEDULE_LIST } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  progressSchema,
  toProgressFormValues,
  toProgressWrite,
  type ProgressFormValues,
} from "../schemas/project.schema";
import { createProgressReport } from "../services/project.service";
import type { ProjectDetail } from "../types/project.type";
import { buildProgressAutofillValues } from "../utils/project-dossier.autofill";

const FORM_ID = "project-progress-form";

const FIELD_MAP = {
  ProgressPercent: "progressPercent",
  PlannedProgressPercent: "plannedProgressPercent",
  ScheduleStatus: "scheduleStatus",
  Summary: "summary",
  Blockers: "blockers",
} as const;

/**
 * Báo cáo tiến độ dự án (`POST /api/projects/{id}/progress-reports`, quyền `Project.Update`).
 * Chỉ ghi % và trạng thái tiến độ, không đổi vòng đời dự án. Mỗi lần lưu là một báo cáo mới.
 */
export const ProjectProgressDrawer = ({
  open,
  onOpenChange,
  project,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: ProjectDetail;
}) => {
  const t = useTranslations("projects.progressHistory");
  const tSchedule = useTranslations("projects.schedule");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();

  const form = useForm<ProgressFormValues>({
    resolver: zodResolver(progressSchema),
    defaultValues: toProgressFormValues(project),
  });

  // Tiến độ kế hoạch hiện tại nằm ở overview (chi tiết dự án không có). Báo cáo mới mà để trống sẽ ghi null
  // và làm mất số kế hoạch đang hiện ở Chi tiết 360°, nên điền sẵn số hiện tại.
  const overview = useQuery({
    ...projectQueries.overview(String(project.id)),
    enabled: open,
  });
  const currentPlanned = overview.data?.project.plannedProgressPercent;
  const plannedText =
    currentPlanned === null || currentPlanned === undefined || currentPlanned === ""
      ? ""
      : String(Number(currentPlanned));

  // Mỗi lần mở: điền sẵn % và trạng thái hiện tại, tóm tắt/vướng mắc để trống cho báo cáo mới.
  useEffect(() => {
    if (open) form.reset({ ...toProgressFormValues(project), plannedProgressPercent: plannedText });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- chỉ đặt lại khi mở để làm mới nền không xoá ô đang nhập; số kế hoạch về sau điền bù bên dưới
  }, [open]);

  useEffect(() => {
    if (open && plannedText !== "") {
      form.setValue("plannedProgressPercent", plannedText, { shouldDirty: false });
    }
  }, [open, plannedText, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      createProgressReport(project.id, toProgressWrite(values, project.projectRevision ?? 0)),
    fieldMapping: FIELD_MAP,
    onSuccess: async () => {
      onOpenChange(false);
      await queryClient.invalidateQueries({ queryKey: projectKeys.all });
    },
  });

  const scheduleOptions = PROJECT_SCHEDULE_LIST.map((status) => ({
    value: status,
    label: tSchedule(status),
  }));

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("saveTitle")}
      description={t("saveDescription")}
      icon={<Gauge className="size-5" />}
      footer={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              variant="outline"
              size="lg"
              className="mr-auto"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => form.reset(buildProgressAutofillValues())}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            loading={isPending}
            leftIcon={<Save className="size-4" />}
          >
            {t("save")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={FORM_ID}
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            submitForm();
          }}
        >
          <SliderField<ProgressFormValues>
            name="progressPercent"
            tooltip={tTip("project.progressPercent")}
            label={t("percentLabel")}
            min={0}
            max={100}
            step={1}
            maxFractionDigits={2}
            unit="%"
            required
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField<ProgressFormValues>
              name="plannedProgressPercent"
              tooltip={tTip("project.plannedProgress")}
              label={t("plannedLabel")}
              inputMode="decimal"
              placeholder="0 – 100"
            />
            <SelectField<ProgressFormValues>
              name="scheduleStatus"
              tooltip={tTip("project.scheduleStatus")}
              label={t("scheduleLabel")}
              options={scheduleOptions}
              required
            />
          </div>
          <TextareaField<ProgressFormValues>
            name="summary"
            tooltip={tTip("project.progressSummary")}
            label={t("summary")}
            rows={3}
            placeholder={t("summaryPlaceholder")}
          />
          <TextareaField<ProgressFormValues>
            name="blockers"
            tooltip={tTip("project.progressBlockers")}
            label={t("blockers")}
            rows={3}
            placeholder={t("blockersPlaceholder")}
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
