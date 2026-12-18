"use client";

import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch, type Path } from "react-hook-form";
import { DatePickerField, SectionCard, SelectField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { cn } from "@/shared/utils/cn";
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
import {
  MILESTONE_CARD_CLASS,
  MilestoneIcon,
  MilestoneMarkerRow,
  type MilestoneState,
} from "./MilestoneLook";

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
  onBindSubmit,
}: {
  projectId: string;
  canUpdate: boolean;
  /** Nút "Lưu thay đổi" đầu trang gọi hàm này để lưu Tiến Trình (chỉ khi có sửa) trước hồ sơ dự án. */
  onBindSubmit?: (submit: (() => Promise<boolean>) | null) => void;
}) => {
  const t = useTranslations("projects.milestones");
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

  const { submitForm, submitFormAsync } = useFormAction({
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

  // Không sửa gì thì không gửi PUT (tránh tăng revision vô ích).
  const { isDirty } = form.formState;
  useEffect(() => {
    if (!onBindSubmit) return;
    onBindSubmit(() => (isDirty ? submitFormAsync() : Promise.resolve(true)));
    return () => onBindSubmit(null);
  }, [onBindSubmit, submitFormAsync, isDirty]);

  const watched = useWatch({ control: form.control, name: "milestones" });
  // Màu vòng số / đường nối / viền thẻ đổi ngay theo Trạng Thái đang chọn (chưa cần lưu).
  const states: MilestoneState[] = PROJECT_MILESTONE_TYPES.map(
    (_type, index) =>
      PROJECT_MILESTONE_STATUS_KEY[Number(watched?.[index]?.status) as ProjectMilestoneStatus] ??
      "pending",
  );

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
          {/* Cùng giao diện thẻ với Tiến Trình ở trang 2.2 Chi Tiết Dự Án, thêm ô nhập; hẹp thì cuộn ngang. */}
          <div className="-mx-1 overflow-x-auto px-1 pb-1">
            <ol aria-label={t("title")} className="flex min-w-max items-stretch">
              {PROJECT_MILESTONE_TYPES.map((type, index) => {
                const key = PROJECT_MILESTONE_KEY[type];
                const state = states[index];
                return (
                  <li key={type} className="flex w-60 shrink-0 grow flex-col gap-3">
                    <MilestoneMarkerRow
                      index={index}
                      state={state}
                      nextState={states.at(index + 1)}
                    />
                    <div
                      className={cn(
                        "bg-card mx-1.5 flex flex-1 flex-col items-center gap-3 rounded-2xl border px-3 py-4 shadow-2xs",
                        MILESTONE_CARD_CLASS[state],
                      )}
                    >
                      <MilestoneIcon milestoneKey={key} />
                      <p className="text-foreground text-center text-base leading-snug font-semibold">
                        {t(`steps.${key}`)}
                      </p>
                      <div className="w-full space-y-3 text-left">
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
                  </li>
                );
              })}
            </ol>
          </div>
        </form>
      </FormProvider>
    </SectionCard>
  );
};
