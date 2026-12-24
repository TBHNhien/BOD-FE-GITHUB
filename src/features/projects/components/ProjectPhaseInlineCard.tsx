"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, Layers, Save, Trash2, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import {
  AppButton,
  DatePickerField,
  InputField,
  MoneyField,
  SelectField,
  StatusBadge,
  toast,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import {
  PHASE_PAYMENT_STATUS_NONE,
  PHASE_PAYMENT_STATUS_TONE,
  PROJECT_PHASE_PAYMENT_STATUS_LIST,
  PROJECT_PHASE_STATUS,
  PROJECT_PHASE_WRITE_STATUS_LIST,
  type ProjectPhaseStatus,
} from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  canDeletePhase,
  contractToPhaseValues,
  isLegacyPhase,
  PHASE_FORM_DEFAULTS,
  PHASE_FORM_FIELD_MAP,
  phaseSchema,
  toPhaseCreate,
  toPhaseFormValues,
  toPhaseUpdate,
  type PhaseFormValues,
} from "../schemas/project.schema";
import {
  checkPhaseContractValue,
  createProjectPhase,
  updateProjectPhase,
} from "../services/project.service";
import type {
  PhaseContractValueCheck,
  ProjectContract,
  ProjectDetail,
  ProjectPhase,
} from "../types/project.type";
import { buildPhaseAutofillValues } from "../utils/project-dossier.autofill";
import { moneyOrZero } from "../utils/project-dossier.utils";
import { checkMoneyInput, inputMoneyToApi } from "../utils/project.money";
import { ProjectPhaseMilestones, type PhaseMilestonesBinding } from "./ProjectPhaseMilestones";

export const PHASE_TONE: Record<
  ProjectPhaseStatus,
  "neutral" | "success" | "warning" | "danger" | "info"
> = {
  NOT_ACCEPTED: "neutral",
  UAT: "info",
  PENDING_ACCEPTANCE: "warning",
  PARTIALLY_ACCEPTED: "info",
  ACCEPTED: "success",
  PLANNED: "neutral",
  IN_PROGRESS: "info",
  ON_HOLD: "warning",
  CANCELLED: "danger",
};

const moneyOrNull = (input: string): number | null => {
  const parsed = inputMoneyToApi(input);
  return parsed === null ? null : Number(parsed);
};

interface ProjectPhaseInlineCardProps {
  project: ProjectDetail;
  /** `null` khi đang thêm giai đoạn mới trực tiếp trên trang. */
  phase: ProjectPhase | null;
  /** Hợp đồng chính của dự án — nguồn cho nút "Sao chép từ hợp đồng". */
  contract: ProjectContract | null;
  projectAccepted: boolean;
  canUpdate: boolean;
  canFinanceUpdate: boolean;
  onDelete?: (phase: ProjectPhase) => void;
  onCancelCreate?: () => void;
  onCreated?: () => void;
}

/**
 * Thẻ giai đoạn dự án dàn 100% chiều ngang (1 cột), hiển thị và chỉnh sửa trực tiếp
 * thông tin cơ bản, giá trị tài chính và ngày thực tế (không qua modal).
 * shortcut: thu/chi theo tháng đã gỡ FE; BE MONTHLY_CASH dọn sau.
 */
export const ProjectPhaseInlineCard = ({
  project,
  phase,
  contract,
  projectAccepted,
  canUpdate,
  canFinanceUpdate,
  onDelete,
  onCancelCreate,
  onCreated,
}: ProjectPhaseInlineCardProps) => {
  const t = useTranslations("projects.phases");
  const tPh = useTranslations("placeholders");
  const tStatus = useTranslations("projects.phaseStatus");
  const tPayment = useTranslations("projects.phasePaymentStatus");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();

  const projectId = String(project.id);
  const isEdit = phase !== null;
  const currency = phase?.latestFinance?.currency ?? project.contract?.currency ?? "VND";

  const initialValues = phase ? toPhaseFormValues(phase) : PHASE_FORM_DEFAULTS;
  const initialContractRef = useRef(initialValues.contractValue);

  const [contractCheck, setContractCheck] = useState<{
    input: string;
    phaseId: number | null;
    data: PhaseContractValueCheck;
  } | null>(null);

  const form = useForm<PhaseFormValues>({
    resolver: zodResolver(phaseSchema),
    disabled: !canUpdate,
    defaultValues: initialValues,
  });

  // Đọc lúc render để RHF theo dõi hai trạng thái này; đọc trong handler có thể ra giá trị cũ.
  const { isDirty, dirtyFields } = form.formState;

  const [watchedStatus, watchedContract, watchedReceived, watchedAcceptance] = useWatch({
    control: form.control,
    name: ["status", "contractValue", "receivedAmount", "actualAcceptanceDate"],
  });

  const lookups = useQuery(projectQueries.lookups());
  const legacy = isLegacyPhase(phase);

  const currentStatus: ProjectPhaseStatus =
    watchedStatus ?? phase?.status ?? PROJECT_PHASE_STATUS.NOT_ACCEPTED;
  const contractValue = watchedContract ?? "";
  // Trạng thái chỉ đọc từ `status`; thiếu ngày thì nhắc ở ô ngày, không đổi trạng thái.
  const missingAcceptanceDate =
    currentStatus === PROJECT_PHASE_STATUS.ACCEPTED && !watchedAcceptance;
  const today = todayInBusinessZone();

  // Đồng bộ lại khi BE trả dữ liệu mới mà không làm mất ô người dùng đang gõ dở ở thẻ khác.
  useEffect(() => {
    if (!phase) return;
    const next = toPhaseFormValues(phase);
    form.reset(next, { keepDirtyValues: true });
    if (!form.formState.dirtyFields.contractValue) {
      initialContractRef.current = next.contractValue;
    }
  }, [form, phase]);

  // Chỉ gọi API đối chiếu tổng giá trị HĐ khi người dùng thực sự sửa ô Giá trị HĐ giai đoạn.
  useEffect(() => {
    if (!canUpdate || !canFinanceUpdate) return;
    if (contractValue === initialContractRef.current) return;
    if (contractValue.trim() && checkMoneyInput(contractValue, false)) return;

    const handle = window.setTimeout(() => {
      void checkPhaseContractValue(projectId, {
        ...(phase ? { phaseId: phase.id } : {}),
        contractValue: moneyOrNull(contractValue),
      }).then((res) => {
        if (res.result && res.data) {
          setContractCheck({
            input: contractValue,
            phaseId: phase?.id ?? null,
            data: res.data,
          });
        }
      });
    }, 400);
    return () => window.clearTimeout(handle);
  }, [canFinanceUpdate, canUpdate, contractValue, phase, projectId]);

  const { submitForm, submitFormAsync, isPending } = useFormAction({
    form,
    action: (values) => {
      const revision = project.projectRevision ?? 0;
      const options = { includeMoney: canFinanceUpdate };
      return isEdit
        ? updateProjectPhase(
            projectId,
            phase.id,
            toPhaseUpdate(values, dirtyFields, revision, options),
          )
        : createProjectPhase(projectId, toPhaseCreate(values, revision, options));
    },
    fieldMapping: PHASE_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async (saved) => {
      if (saved) {
        const synced = toPhaseFormValues(saved);
        form.reset(synced);
        initialContractRef.current = synced.contractValue;
      }
      setContractCheck(null);
      if (!isEdit) onCreated?.();
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.phases(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.financialDetails(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
        queryClient.invalidateQueries({ queryKey: ["project-base"] }),
      ]);
    },
  });

  // Nút "Lưu giai đoạn" cuối thẻ lưu giai đoạn rồi tới Tiến Trình, mỗi phần chỉ khi có sửa.
  const milestonesRef = useRef<PhaseMilestonesBinding | null>(null);
  const bindMilestones = useCallback((binding: PhaseMilestonesBinding | null) => {
    milestonesRef.current = binding;
  }, []);
  const [isSavingAll, setIsSavingAll] = useState(false);
  const saveAll = async () => {
    const milestones = milestonesRef.current;
    if (!isDirty && !milestones?.isDirty) {
      toast.info(t("noChanges"));
      return;
    }
    setIsSavingAll(true);
    try {
      if (isDirty) {
        const saved = await submitFormAsync();
        if (!saved) return;
      }
      await milestones?.submit();
    } finally {
      setIsSavingAll(false);
    }
  };

  const visibleContractCheck =
    contractCheck &&
    contractCheck.input === contractValue &&
    contractCheck.phaseId === (phase?.id ?? null)
      ? contractCheck.data
      : null;

  // Công nợ Phase = Giá trị HĐ − Thực thu; có thể âm khi thu vượt HĐ, không ép về 0 (BE là nguồn chuẩn).
  const contractAmount = moneyOrNull(contractValue);
  const receivedAmount = moneyOrNull(watchedReceived ?? "");
  const liveReceivable =
    contractAmount !== null && receivedAmount !== null ? contractAmount - receivedAmount : null;
  // Phase legacy chưa nhập thực thu mới: giữ số BE tính theo nguồn cũ.
  const receivable =
    legacy && liveReceivable === null ? (phase?.phaseReceivableAmount ?? null) : liveReceivable;

  // Danh sách trạng thái lấy từ lookups; Phase legacy giữ nguyên trạng thái cũ của nó để không tự đổi khi tải trang.
  const writeStatuses = lookups.data?.projectPhaseStatuses ?? PROJECT_PHASE_WRITE_STATUS_LIST;
  const statusCodes = [...writeStatuses];
  if (phase && !statusCodes.includes(phase.status)) statusCodes.push(phase.status);
  const statusOptions = statusCodes.map((code) => ({
    value: code,
    label: tStatus(code),
  }));
  const paymentStatusOptions = [
    PHASE_PAYMENT_STATUS_NONE,
    ...PROJECT_PHASE_PAYMENT_STATUS_LIST,
  ].map((code) => ({ value: code, label: tPayment(code) }));
  const savedPaymentStatus = phase?.paymentStatus ?? null;

  const copyFromContract = () => {
    if (!contract) return;
    for (const [name, value] of Object.entries(contractToPhaseValues(contract))) {
      form.setValue(name as keyof PhaseFormValues, value, {
        shouldDirty: true,
        shouldValidate: true,
      });
    }
  };

  return (
    <li className="border-border bg-card rounded-2xl border p-5 shadow-2xs">
      <FormProvider {...form}>
        <form
          className="space-y-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (!canUpdate) return;
            if (isEdit) void saveAll();
            else submitForm();
          }}
        >
          {/* Header thẻ giai đoạn */}
          <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b pb-3.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Layers className="text-primary size-4 shrink-0" aria-hidden />
              {isEdit ? (
                <span className="text-foreground text-sm font-bold">
                  #{phase.sequence} · {phase.name}
                </span>
              ) : (
                <span className="text-foreground text-sm font-bold">{t("createTitle")}</span>
              )}
              <StatusBadge tone={PHASE_TONE[currentStatus]} className="whitespace-nowrap">
                {tStatus(currentStatus)}
              </StatusBadge>
              {savedPaymentStatus !== null && (
                <StatusBadge
                  tone={PHASE_PAYMENT_STATUS_TONE[savedPaymentStatus]}
                  className="whitespace-nowrap"
                >
                  {tPayment(savedPaymentStatus)}
                </StatusBadge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {canUpdate && contract && (
                <AppButton
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Copy className="size-3.5" />}
                  title={t("copyFromContractHint")}
                  onClick={copyFromContract}
                >
                  {t("copyFromContract")}
                </AppButton>
              )}
              {!isEdit && canUpdate && ENV.IS_LOCAL && (
                <AppButton
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Zap className="text-warning size-3.5" />}
                  onClick={() => form.reset(buildPhaseAutofillValues())}
                >
                  {tCommon("autofill")}
                </AppButton>
              )}
              {isEdit && canUpdate && !projectAccepted && canDeletePhase(phase) && (
                <AppButton
                  type="button"
                  size="sm"
                  variant="outline"
                  leftIcon={<Trash2 className="size-3.5" />}
                  onClick={() => onDelete?.(phase)}
                >
                  {t("delete")}
                </AppButton>
              )}
            </div>
          </div>

          {/* 1. Cơ bản */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="md:col-span-12 xl:col-span-4">
              <InputField<PhaseFormValues>
                name="name"
                placeholder={tPh("phaseName")}
                label={t("fields.name")}
                required
              />
            </div>
            <div className="md:col-span-6 xl:col-span-4">
              <SelectField<PhaseFormValues>
                name="status"
                tooltip={tTip("project.phaseAcceptanceStatus")}
                label={t("fields.acceptanceStatus")}
                options={statusOptions}
                disabled={!canUpdate}
                required
              />
            </div>
            <div className="md:col-span-6 xl:col-span-4">
              {/* Chỉ xem (BOD 23/12/2026): khoá với mọi người; BE tự tính từ thực thu nên không gửi khi lưu. */}
              <SelectField<PhaseFormValues>
                name="paymentStatus"
                label={t("fields.paymentStatus")}
                options={paymentStatusOptions}
                disabled
              />
            </div>
          </div>

          {/* 2. Giá trị */}
          <div className="space-y-3">
            {canFinanceUpdate ? (
              <>
                {legacy && (
                  <p className="border-warning/50 bg-warning-soft/70 text-foreground rounded-xl border p-3 text-xs font-medium">
                    {t("legacyNotice")}
                  </p>
                )}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <MoneyField<PhaseFormValues>
                    name="contractValue"
                    tooltip={tTip("project.phaseContractValue")}
                    placeholder={tPh("money")}
                    label={t("fields.contractValue")}
                    currency={currency}
                  />
                  <MoneyField<PhaseFormValues>
                    name="receivedAmount"
                    tooltip={tTip("project.receivedAmount")}
                    placeholder={tPh("money")}
                    label={t("fields.receivedAmount")}
                    currency={currency}
                  />
                  <div className="space-y-1.5">
                    <p className="text-foreground text-sm font-medium">{t("fields.receivable")}</p>
                    <div className="border-border bg-muted/40 flex min-h-10 items-center rounded-xl border px-3.5 py-2">
                      <span className="text-foreground text-sm font-bold tabular-nums">
                        {moneyOrZero(receivable, currency)}
                      </span>
                    </div>
                  </div>
                </div>

                {Boolean(visibleContractCheck && visibleContractCheck.warnings.length > 0) && (
                  <div className="border-warning/50 bg-warning-soft/70 space-y-1 rounded-xl border p-3">
                    {visibleContractCheck!.warnings.map((warning) => (
                      <p key={warning.code} className="text-foreground text-xs font-medium">
                        {warning.message}
                      </p>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <dl className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                <div className="bg-muted/40 rounded-xl px-3.5 py-2.5">
                  <dt className="text-muted-foreground font-medium">{t("fields.contractValue")}</dt>
                  <dd className="text-foreground mt-1 text-sm font-bold tabular-nums">
                    {moneyOrZero(
                      phase?.contractValue ?? phase?.latestFinance?.allocatedValue,
                      currency,
                    )}
                  </dd>
                </div>
                <div className="bg-muted/40 rounded-xl px-3.5 py-2.5">
                  <dt className="text-muted-foreground font-medium">
                    {t("fields.receivedAmount")}
                  </dt>
                  <dd className="text-foreground mt-1 text-sm font-bold tabular-nums">
                    {moneyOrZero(phase?.receivedAmount, currency)}
                  </dd>
                </div>
                <div className="bg-muted/40 rounded-xl px-3.5 py-2.5">
                  <dt className="text-muted-foreground font-medium">{t("fields.receivable")}</dt>
                  <dd className="text-foreground mt-1 text-sm font-bold tabular-nums">
                    {moneyOrZero(phase?.phaseReceivableAmount, currency)}
                  </dd>
                </div>
              </dl>
            )}
          </div>

          {/* 3. Ngày thực tế & Ghi chú */}
          <div className="space-y-3">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <DatePickerField<PhaseFormValues>
                name="actualAcceptanceDate"
                tooltip={tTip("project.actualAcceptanceDate")}
                label={t("fields.actualAcceptanceDate")}
                maxDate={today}
                helperText={missingAcceptanceDate ? t("acceptanceDateMissing") : undefined}
              />
              <DatePickerField<PhaseFormValues>
                name="acceptedDate"
                tooltip={tTip("project.acceptedDate")}
                label={t("fields.acceptedDate")}
                maxDate={today}
                // BE đòi quyền tài chính khi ngày này gắn với thực thu (giai đoạn mới, không phải legacy).
                disabled={!canFinanceUpdate && !legacy}
              />
            </div>
            <p className="text-muted-foreground text-xs">{t("datesHint")}</p>
          </div>

          {canUpdate && !isEdit && (
            <div className="border-border flex flex-wrap items-center justify-end gap-2 border-t pt-4">
              {!isEdit && (
                <AppButton type="button" variant="outline" onClick={onCancelCreate}>
                  {tCommon("cancel")}
                </AppButton>
              )}
              <AppButton type="submit" loading={isPending} leftIcon={<Save className="size-4" />}>
                {t("save")}
              </AppButton>
            </div>
          )}
        </form>
      </FormProvider>
      {/* Tiến Trình 5 mốc của giai đoạn: form riêng đặt ngoài form giai đoạn (không lồng form); nút Lưu giai đoạn cuối thẻ lưu cả hai. */}
      {isEdit && (
        <div className="mt-5 space-y-4">
          <ProjectPhaseMilestones
            projectId={projectId}
            phaseId={phase.id}
            projectRevision={project.projectRevision ?? 0}
            canUpdate={canUpdate}
            onBindSubmit={bindMilestones}
          />
          {canUpdate && (
            <div className="border-border flex justify-end border-t pt-4">
              <AppButton
                type="button"
                loading={isPending || isSavingAll}
                leftIcon={<Save className="size-4" />}
                onClick={() => void saveAll()}
              >
                {t("save")}
              </AppButton>
            </div>
          )}
        </div>
      )}
    </li>
  );
};
