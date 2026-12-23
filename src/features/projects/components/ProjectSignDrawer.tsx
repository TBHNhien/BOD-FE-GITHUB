"use client";

import { useEffect, useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery } from "@tanstack/react-query";
import { PenLine } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { unwrapApiResult } from "@/shared/api/handle-api";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { useDebounce } from "@/shared/hooks/use-debounce";
import { useFormAction } from "@/shared/hooks/use-form-action";
import type { ApiResponse, RequestOptions } from "@/shared/types/api.type";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { useProjectDossierRefresh } from "../hooks/useProjectDossier";
import { projectKeys } from "../queries/project.queries";
import {
  SIGN_DOCUMENT_FIELD_MAP,
  SOW_CONFIRM_FIELD_MAP,
  SOW_CONFIRMATION_METHODS,
  signDocumentSchema,
  toSignDocumentDefaults,
  type SignDocumentFormValues,
} from "../schemas/project-dossier.schema";
import type {
  ProjectDossierMutationResult,
  SignPreviewResult,
} from "../types/project-dossier.type";
import { DEFAULT_CURRENCY } from "../utils/project.money";
import { ProjectSignPreviewPanel } from "./ProjectSignPreviewPanel";

const FORM_ID = "project-sign-form";
const PREVIEW_DEBOUNCE_MS = 400;

/**
 * Drawer nhỏ dùng chung để ghi nhận ký / xác nhận hợp đồng, phụ lục, SOW và biên bản nghiệm thu.
 * `mode="confirm"` (SOW): phương thức xác nhận + ngày xác nhận (+ ngày ký văn bản / diễn giải); không chặn khi
 * SoW chưa có số — BE tự cấp. Khi có `onPreview` (phụ lục, biên bản nghiệm thu) hệ thống gọi xem trước tác động theo giá trị đang nhập
 * và CHỈ cho ký khi không có blocker và người dùng có quyền xác nhận.
 */
export const ProjectSignDrawer = ({
  open,
  onOpenChange,
  projectId,
  title,
  description,
  mode = "sign",
  withEffectiveDate = false,
  defaultEffectiveDate,
  submitLabel,
  successMessage,
  canConfirm = true,
  previewKey,
  currency = DEFAULT_CURRENCY,
  phaseLabels,
  onPreview,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: string;
  title: string;
  description?: string;
  /** `sign`: Ngày ký; `confirm`: phương thức + ngày xác nhận (SOW, BE §8.3). */
  mode?: "sign" | "confirm";
  withEffectiveDate?: boolean;
  defaultEffectiveDate?: string;
  submitLabel: string;
  successMessage: string;
  /** `Project.DocumentConfirm` — thiếu quyền thì không cho ký. */
  canConfirm?: boolean;
  /** Định danh chứng từ để tách cache xem trước (vd. `addendum-12`). */
  previewKey?: string;
  currency?: string;
  phaseLabels?: ReadonlyMap<number, string>;
  onPreview?: (
    values: SignDocumentFormValues,
    options: RequestOptions,
  ) => Promise<ApiResponse<SignPreviewResult>>;
  onSubmit: (values: SignDocumentFormValues) => Promise<ApiResponse<ProjectDossierMutationResult>>;
}) => {
  const t = useTranslations("projects.dossier.sign");
  const tPh = useTranslations("placeholders");
  const tPreview = useTranslations("projects.dossier.signPreview");
  const tCommon = useTranslations("common");
  const refresh = useProjectDossierRefresh(projectId);

  const tMethod = useTranslations("projects.dossier.sign.methods");
  const tTip = useTranslations("fieldTooltips");
  const form = useForm<SignDocumentFormValues>({
    resolver: zodResolver(signDocumentSchema),
    defaultValues: toSignDocumentDefaults(todayInBusinessZone()),
  });
  const methodOptions = SOW_CONFIRMATION_METHODS.map((method) => ({
    value: method,
    label: tMethod(method),
  }));

  useEffect(() => {
    if (!open) return;
    form.reset(
      toSignDocumentDefaults(
        todayInBusinessZone(),
        defaultEffectiveDate || (withEffectiveDate ? todayInBusinessZone() : ""),
      ),
    );
  }, [defaultEffectiveDate, form, open, withEffectiveDate]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: onSubmit,
    fieldMapping: mode === "confirm" ? SOW_CONFIRM_FIELD_MAP : SIGN_DOCUMENT_FIELD_MAP,
    successMessage,
    onSuccess: async () => {
      onOpenChange(false);
      await refresh();
    },
  });

  const isConfirm = mode === "confirm";
  const hasPreview = Boolean(onPreview);

  const watched = useWatch({ control: form.control });
  const signedDate = watched.signedDate ?? "";
  const effectiveDate = watched.effectiveDate ?? "";
  const missingSignedCopyReason = watched.missingSignedCopyReason ?? "";
  const confirmationMethod = watched.confirmationMethod ?? "SIGNED_DOCUMENT";
  const current = useMemo<SignDocumentFormValues>(
    () => ({
      signedDate,
      effectiveDate,
      missingSignedCopyReason,
      confirmationMethod: "SIGNED_DOCUMENT",
      confirmationDescription: "",
      documentSignedDate: "",
    }),
    [signedDate, effectiveDate, missingSignedCopyReason],
  );
  const settled = useDebounce(current, PREVIEW_DEBOUNCE_MS);
  const isSettling =
    settled.signedDate !== current.signedDate ||
    settled.effectiveDate !== current.effectiveDate ||
    settled.missingSignedCopyReason !== current.missingSignedCopyReason;
  const previewQuery = useQuery({
    queryKey: [
      ...projectKeys.detail(projectId),
      "sign-preview",
      previewKey ?? "",
      settled.signedDate,
      settled.effectiveDate,
      settled.missingSignedCopyReason,
    ],
    queryFn: async ({ signal }) => unwrapApiResult(await onPreview!(settled, { signal })),
    enabled: open && hasPreview,
    staleTime: 0,
    gcTime: 0,
    retry: false,
  });

  const preview = previewQuery.data;
  /** Chỉ chặn theo BE preview (`canConfirm` / `blockers`) — không validate ngày phía FE. */
  const previewBlocks =
    hasPreview &&
    (isSettling ||
      previewQuery.isFetching ||
      !preview ||
      preview.canConfirm === false ||
      (preview.blockers?.length ?? 0) > 0);
  const signDisabled = !canConfirm || previewBlocks;

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={title}
      description={description}
      icon={<PenLine className="size-4" />}
      footer={
        <>
          <AppButton type="button" variant="outline" size="lg" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={FORM_ID}
            size="lg"
            loading={isPending}
            disabled={signDisabled}
            leftIcon={<PenLine className="size-4" />}
          >
            {submitLabel}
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
            if (!signDisabled) submitForm();
          }}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DatePickerField<SignDocumentFormValues>
              name="signedDate"
              tooltip={tTip(isConfirm ? "sign.confirmedDate" : "sign.signedDate")}
              label={isConfirm ? t("confirmedDate") : t("signedDate")}
              required
            />
            {withEffectiveDate && (
              <DatePickerField<SignDocumentFormValues>
                name="effectiveDate"
                tooltip={tTip("sign.effectiveDate")}
                label={t("effectiveDate")}
                required
              />
            )}
          </div>
          {isConfirm && (
            <>
              <SelectField<SignDocumentFormValues>
                name="confirmationMethod"
                tooltip={tTip("sign.confirmationMethod")}
                label={t("confirmationMethod")}
                options={methodOptions}
                required
              />
              {confirmationMethod === "SIGNED_DOCUMENT" && (
                <DatePickerField<SignDocumentFormValues>
                  name="documentSignedDate"
                  tooltip={tTip("sign.documentSignedDate")}
                  label={t("documentSignedDate")}
                  required
                />
              )}
              <TextareaField<SignDocumentFormValues>
                name="confirmationDescription"
                tooltip={tTip("sign.confirmationDescription")}
                placeholder={tPh("confirmationDescription")}
                label={t("confirmationDescription")}
                rows={3}
                required={confirmationMethod === "OTHER"}
              />
            </>
          )}
          <TextareaField<SignDocumentFormValues>
            name="missingSignedCopyReason"
            tooltip={tTip("sign.missingSignedCopyReason")}
            placeholder={tPh("missingSignedCopyReason")}
            label={t("missingSignedCopyReason")}
            rows={3}
          />
        </form>
      </FormProvider>

      {!canConfirm && (
        <p className="bg-destructive/8 text-destructive mt-5 rounded-xl p-3 text-xs font-semibold">
          {tPreview("noPermission")}
        </p>
      )}

      {hasPreview && (
        <div className="mt-5">
          <ProjectSignPreviewPanel
            isPending={previewQuery.isPending}
            error={previewQuery.error}
            data={preview}
            currency={currency}
            phaseLabels={phaseLabels}
            onRetry={() => void previewQuery.refetch()}
          />
        </div>
      )}
    </FormDrawer>
  );
};
