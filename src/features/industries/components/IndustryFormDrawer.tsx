"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Layers, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  InputField,
  Skeleton,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { industryQueries, refreshIndustryConsumers } from "../queries/industry.queries";
import {
  INDUSTRY_FORM_DEFAULTS,
  INDUSTRY_FORM_FIELD_MAP,
  industrySchema,
  toIndustryFormValues,
  toIndustryUpsert,
  type IndustryFormValues,
} from "../schemas/industry.schema";
import { createIndustry, updateIndustry } from "../services/industry.service";
import type { IndustryRecord } from "../types/industry.type";

const FORM_ID = "industry-form";

export interface IndustryFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Bản ghi đang sửa (lấy từ danh sách để hiển thị ngay); `null` = tạo mới. */
  record: IndustryRecord | null;
  onSaved?: () => void;
}

const IndustryFormBody = ({
  record,
  canEdit,
  onClose,
  onSaved,
  onPendingChange,
}: {
  record: IndustryRecord | null;
  canEdit: boolean;
  onClose: () => void;
  onSaved?: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("industries");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();
  // Chi tiết luôn mới nhất từ BE; thiếu quyền Read thì dùng dữ liệu dòng trong danh sách.
  const detail = useQuery({
    ...industryQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("Industry.Read"),
  });
  const source = detail.data ?? record;

  const form = useForm<IndustryFormValues>({
    resolver: zodResolver(industrySchema),
    disabled: !canEdit,
    defaultValues: source ? toIndustryFormValues(source) : INDUSTRY_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (detail.data) form.reset(toIndustryFormValues(detail.data), { keepDirtyValues: true });
  }, [detail.data, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateIndustry(record.id, toIndustryUpsert(values))
        : createIndustry(toIndustryUpsert(values)),
    fieldMapping: INDUSTRY_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshIndustryConsumers(queryClient);
      onSaved?.();
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  if (isEdit && detail.isError && !record) {
    return <ErrorState error={detail.error} onRetry={() => void detail.refetch()} />;
  }

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (canEdit) submitForm();
        }}
        className="space-y-5"
      >
        {isEdit && detail.isPending && detail.fetchStatus === "fetching" && (
          <Skeleton className="h-1 w-full rounded-full" />
        )}
        <InputField<IndustryFormValues>
          name="code"
          label={t("fields.code")}
          placeholder={t("placeholders.code")}
          helperText={t("hints.code")}
          required
        />
        <InputField<IndustryFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.name")}
          required
        />
        <TextareaField<IndustryFormValues>
          name="description"
          label={t("fields.description")}
          placeholder={t("placeholders.description")}
          rows={4}
        />
        <SwitchField<IndustryFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.isActive")}
        />
      </form>
    </FormProvider>
  );
};

/** Thêm/sửa lĩnh vực trong drawer — dùng ở màn danh mục và ngay trong form Dự án. */
export const IndustryFormDrawer = ({
  open,
  onOpenChange,
  record,
  onSaved,
}: IndustryFormDrawerProps) => {
  const t = useTranslations("industries");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  const canEdit = isEdit ? can("Industry.Update") : can("Industry.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? record.code : t("createDescription")}
      icon={<Layers className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
          >
            {canEdit ? tCommon("cancel") : tCommon("close")}
          </AppButton>
          {canEdit && (
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              className="flex-1 sm:flex-none"
              leftIcon={<Save className="size-4" />}
            >
              {isEdit ? tCommon("save") : tCommon("createSubmit")}
            </AppButton>
          )}
        </>
      }
    >
      {open && (
        <IndustryFormBody
          key={record?.id ?? "create"}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onSaved={onSaved}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
