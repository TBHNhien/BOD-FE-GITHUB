"use client";

import { useEffect, useRef } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ListChecks } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch, type Path } from "react-hook-form";
import { DatePickerField, SelectField, Skeleton } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { cn } from "@/shared/utils/cn";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { savePhaseMilestones } from "../services/project-dossier.service";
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
import type { ProjectDetail } from "../types/project.type";

export interface PhaseMilestonesBinding {
  isDirty: boolean;
  /** Lưu Tiến Trình nếu có sửa; `false` khi lưu lỗi. */
  submit: () => Promise<boolean>;
}

/**
 * Trạng thái THỦ CÔNG: mỗi mốc tự chọn Trạng Thái, ngày không làm đổi trạng thái.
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
 * Tiến Trình 5 mốc của MỘT giai đoạn (FE_PROJECT_PHASE_MILESTONES_CONTRACT.md) — nằm trong thẻ giai đoạn ở tab
 * Hợp đồng & Giai đoạn. Form riêng (không lồng vào form giai đoạn) nhưng lưu bằng nút "Lưu giai đoạn" cuối thẻ:
 * thẻ giai đoạn gọi `onBindSubmit` để lưu giai đoạn trước rồi tới Tiến Trình (chỉ khi có sửa).
 * GET / PUT `/projects/{id}/phases/{phaseId}/milestones`. Gửi đủ 5 mốc kèm 2 ngày (giữ chỉ số `Milestones[i]` ↔ mốc
 * i+1 cho FIELD_MAPPING); `status` CHỈ gửi ở mốc người dùng đổi trạng thái (còn lại `null`) để BE chạy đúng quy tắc
 * tự hoàn thành / tự reset. Revision là của cả dự án: lấy số mới nhất giữa Tiến Trình và hồ sơ dự án
 * (lưu giai đoạn / hợp đồng cũng tăng revision) để không 409 oan.
 */
export const ProjectPhaseMilestones = ({
  projectId,
  phaseId,
  projectRevision,
  canUpdate,
  onBindSubmit,
}: {
  projectId: string;
  phaseId: number;
  projectRevision: number;
  canUpdate: boolean;
  /** Thẻ giai đoạn nhận hàm lưu Tiến Trình để nút "Lưu giai đoạn" lưu luôn phần này. */
  onBindSubmit?: (binding: PhaseMilestonesBinding | null) => void;
}) => {
  const t = useTranslations("projects.milestones");
  const queryClient = useQueryClient();
  const query = useQuery(projectQueries.phaseMilestones(projectId, phaseId));
  const timeline = query.data?.phaseId === phaseId ? query.data : undefined;
  const revisionRef = useRef<number | null>(null);
  const reloadAfterConflictRef = useRef(false);

  const form = useForm<MilestoneFormValues>({
    disabled: !canUpdate || !timeline,
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    if (!timeline) return;
    // Giữ ô đang sửa; chỉ nhận revision mới khi chưa sửa gì hoặc vừa bị 409 — để BE phát hiện thay đổi chen ngang.
    if (revisionRef.current === null || !form.formState.isDirty || reloadAfterConflictRef.current) {
      revisionRef.current = timeline.projectRevision;
      reloadAfterConflictRef.current = false;
    }
    form.reset(toFormValues(timeline), { keepDirtyValues: true });
  }, [form, timeline]);

  const { submitForm, submitFormAsync } = useFormAction({
    form,
    action: async (values) => {
      const dirtyRows = form.formState.dirtyFields.milestones;
      const res = await savePhaseMilestones(projectId, phaseId, {
        // Lưu giai đoạn ngay trước đó đã tăng revision: đọc số mới nhất của hồ sơ dự án trong cache.
        expectedProjectRevision: Math.max(
          revisionRef.current ?? 0,
          projectRevision,
          queryClient.getQueryData<ProjectDetail>(projectKeys.detail(projectId))?.projectRevision ??
            0,
        ),
        milestones: PROJECT_MILESTONE_TYPES.map((type, index) => {
          const row = values.milestones[index];
          return {
            type,
            plannedDate: row.plannedDate || null,
            actualDate: row.actualDate || null,
            status: dirtyRows?.[index]?.status
              ? (Number(row.status) as ProjectMilestoneStatus)
              : null,
          };
        }),
      });
      if (!res.result && res.statusCode === 409) {
        // Revision cũ: giữ bản nháp, tải lại Tiến Trình của giai đoạn để lấy revision mới.
        reloadAfterConflictRef.current = true;
        void queryClient.invalidateQueries({
          queryKey: projectKeys.phaseMilestones(projectId, phaseId),
        });
      }
      if (!res.result && res.statusCode === 404) {
        // Giai đoạn không còn hợp lệ (vừa bị xoá ở nơi khác): tải lại danh sách giai đoạn.
        void queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) });
        void queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) });
      }
      return res;
    },
    fieldMapping: FIELD_MAPPING,
    successMessage: t("saved"),
    onSuccess: (data) => {
      revisionRef.current = data.projectRevision;
      form.reset(toFormValues(data));
      queryClient.setQueryData(projectKeys.phaseMilestones(projectId, data.phaseId), data);
      // Revision dùng chung với hồ sơ dự án / giai đoạn / hợp đồng → làm mới để các form khác không bị 409.
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) });
    },
  });

  const { isDirty } = form.formState;
  useEffect(() => {
    if (!onBindSubmit) return;
    onBindSubmit({
      isDirty,
      submit: () => (isDirty ? submitFormAsync() : Promise.resolve(true)),
    });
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
    <section className="border-border space-y-4 border-t pt-4">
      <div className="flex items-center gap-2">
        <ListChecks className="text-primary size-4 shrink-0" aria-hidden />
        <h4 className="text-foreground text-sm font-semibold">{t("title")}</h4>
      </div>
      {query.isError ? (
        <p className="text-destructive text-xs font-medium">{t("loadError")}</p>
      ) : (
        <FormProvider {...form}>
          <form
            className="space-y-4"
            onSubmit={(event) => {
              event.preventDefault();
              if (canUpdate) submitForm();
            }}
          >
            {!timeline && <Skeleton className="h-96 w-full rounded-2xl" />}
            {/* Cùng giao diện thẻ với Tiến Trình ở trang 2.2 Chi Tiết Dự Án, thêm ô nhập; hẹp thì cuộn ngang. */}
            <div className={cn("-mx-1 overflow-x-auto px-1 pb-1", !timeline && "hidden")}>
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
                            tooltip={t("tooltips.status")}
                            options={statusOptions}
                          />
                          <DatePickerField<MilestoneFormValues>
                            name={`milestones.${index}.plannedDate`}
                            label={t("planned")}
                            tooltip={t("tooltips.planned")}
                          />
                          <DatePickerField<MilestoneFormValues>
                            name={`milestones.${index}.actualDate`}
                            label={t("actual")}
                            tooltip={t("tooltips.actual")}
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
      )}
    </section>
  );
};
