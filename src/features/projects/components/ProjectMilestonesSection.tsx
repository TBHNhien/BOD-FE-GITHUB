"use client";

import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, type Path } from "react-hook-form";
import { AppButton, DatePickerField, SectionCard, SelectField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { saveProjectMilestones } from "../services/project-dossier.service";
import {
  PROJECT_MILESTONE_KEY,
  PROJECT_MILESTONE_STATUS_KEY,
  PROJECT_MILESTONE_STATUSES,
  PROJECT_MILESTONE_TYPES,
  type ProjectMilestoneStatus,
  type ProjectMilestonesTimeline,
} from "../types/project-dossier.type";

/**
 * Trạng thái THỦ CÔNG (FE_PROJECT_MILESTONES_API v3): mỗi mốc tự chọn Trạng Thái, ngày không làm đổi trạng thái.
 * Form KHÔNG tự validate — BE kiểm và trả 400 → `FIELD_MAPPING` gắn lỗi vào đúng ô.
 * `status` giữ dạng chuỗi "1" | "2" | "3" cho SelectField, đổi sang số khi gửi.
 */
interface MilestoneFormValues {
  milestones: { status: string; plannedDate: string; actualDate: string }[];
}

const DEFAULT_STATUS = "1";

const EMPTY_VALUES: MilestoneFormValues = {
  milestones: PROJECT_MILESTONE_TYPES.map(() => ({
    status: DEFAULT_STATUS,
    plannedDate: "",
    actualDate: "",
  })),
};

/** Form luôn giữ 5 hàng theo thứ tự mã 1–5, kể cả khi BE trả thiếu hoặc lệch thứ tự. */
const toFormValues = (timeline: Partial<ProjectMilestonesTimeline>): MilestoneFormValues => ({
  milestones: PROJECT_MILESTONE_TYPES.map((type) => {
    const found = timeline.milestones?.find((m) => m.type === type);
    return {
      status: found?.status ? String(found.status) : DEFAULT_STATUS,
      plannedDate: found?.plannedDate ?? "",
      actualDate: found?.actualDate ?? "",
    };
  }),
});

const FIELD_MAPPING = PROJECT_MILESTONE_TYPES.reduce<Record<string, Path<MilestoneFormValues>>>(
  (map, _type, index) => ({
    ...map,
    [`Milestones[${index}].Status`]: `milestones.${index}.status`,
    [`Milestones[${index}].PlannedDate`]: `milestones.${index}.plannedDate`,
    [`Milestones[${index}].ActualDate`]: `milestones.${index}.actualDate`,
  }),
  {},
);

/**
 * Tiến Trình 5 mốc (tab Thông tin chung & Tài chính) — lưu riêng qua `PUT /projects/{id}/milestones`.
 * Luôn gửi đủ 5 mốc kèm `status` để trạng thái và ngày áp dụng cùng lúc (khuyến nghị của BE).
 * Revision lấy cùng lúc nạp form; 409 thì giữ bản nháp, tải lại để lấy revision mới rồi người dùng lưu lại.
 */
export const ProjectMilestonesSection = ({
  projectId,
  canUpdate,
}: {
  projectId: string;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.milestones");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const overviewQuery = useQuery(projectQueries.overview(projectId));
  const revisionRef = useRef<number | null>(null);
  const reloadAfterConflictRef = useRef(false);

  const form = useForm<MilestoneFormValues>({
    disabled: !canUpdate,
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    const overview = overviewQuery.data;
    if (!overview) return;
    // Chỉ nhận revision mới khi chưa sửa gì hoặc vừa bị 409 — để BE phát hiện thay đổi chen ngang.
    if (revisionRef.current === null || !form.formState.isDirty || reloadAfterConflictRef.current) {
      revisionRef.current = overview.projectRevision;
      reloadAfterConflictRef.current = false;
    }
    form.reset(toFormValues(overview), { keepDirtyValues: true });
  }, [form, overviewQuery.data]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: async (values) => {
      const res = await saveProjectMilestones(projectId, {
        expectedProjectRevision: revisionRef.current ?? overviewQuery.data?.projectRevision ?? 0,
        milestones: PROJECT_MILESTONE_TYPES.map((type, index) => {
          const row = values.milestones[index];
          return {
            type,
            plannedDate: row.plannedDate || null,
            actualDate: row.actualDate || null,
            status: Number(row.status) as ProjectMilestoneStatus,
          };
        }),
      });
      if (!res.result && res.statusCode === 409) {
        reloadAfterConflictRef.current = true;
        void queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) });
      }
      return res;
    },
    fieldMapping: FIELD_MAPPING,
    successMessage: t("saved"),
    onSuccess: (data) => {
      revisionRef.current = data.projectRevision;
      form.reset(toFormValues(data));
      // Revision dùng chung với form hồ sơ dự án → làm mới để nút "Lưu thay đổi" đầu trang không bị 409.
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) });
    },
  });

  const statusOptions = PROJECT_MILESTONE_STATUSES.map((status) => ({
    value: String(status),
    label: t(`states.${PROJECT_MILESTONE_STATUS_KEY[status]}`),
  }));

  return (
    <SectionCard title={t("title")} titleIcon={ListChecks}>
      <FormProvider {...form}>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (canUpdate) submitForm();
          }}
        >
          <div className="divide-border divide-y">
            {PROJECT_MILESTONE_TYPES.map((type, index) => (
              <div key={type} className="space-y-2 py-3 first:pt-0 last:pb-0">
                <p className="text-foreground text-sm font-semibold">
                  {t(`steps.${PROJECT_MILESTONE_KEY[type]}`)}
                </p>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <SelectField<MilestoneFormValues>
                    name={`milestones.${index}.status`}
                    label={t("status")}
                    options={statusOptions}
                  />
                  <DatePickerField<MilestoneFormValues>
                    name={`milestones.${index}.plannedDate`}
                    label={t("planned")}
                  />
                  <DatePickerField<MilestoneFormValues>
                    name={`milestones.${index}.actualDate`}
                    label={t("actual")}
                  />
                </div>
              </div>
            ))}
          </div>
          {canUpdate && (
            <AppButton type="submit" loading={isPending}>
              {tCommon("save")}
            </AppButton>
          )}
        </form>
      </FormProvider>
    </SectionCard>
  );
};
