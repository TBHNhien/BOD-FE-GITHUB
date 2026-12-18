"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { AlertTriangle, Save, UserCog } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  InputField,
  MoneyField,
  Skeleton,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatNumber } from "@/shared/utils/format.utils";
import {
  refreshResourceRoleConsumers,
  resourceRoleQueries,
} from "../queries/resource-role.queries";
import {
  RESOURCE_ROLE_FORM_DEFAULTS,
  RESOURCE_ROLE_FORM_FIELD_MAP,
  resourceRoleSchema,
  toResourceRoleFormValues,
  toResourceRoleUpsert,
  type ResourceRoleFormValues,
} from "../schemas/resource-role.schema";
import { createResourceRole, updateResourceRole } from "../services/resource-role.service";
import type { ResourceRole } from "../types/resource-role.type";

const FORM_ID = "resource-role-form";

export interface ResourceRoleFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Bản ghi đang sửa (lấy từ danh sách để hiển thị ngay); `null` = tạo mới. */
  record: ResourceRole | null;
}

const ResourceRoleFormBody = ({
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  record: ResourceRole | null;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("resourceRoles");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();
  // Chi tiết luôn mới nhất từ BE; thiếu quyền Read thì dùng dữ liệu dòng trong danh sách.
  const detail = useQuery({
    ...resourceRoleQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("ResourceRole.Read"),
  });
  const source = detail.data ?? record;

  const form = useForm<ResourceRoleFormValues>({
    resolver: zodResolver(resourceRoleSchema),
    disabled: !canEdit,
    defaultValues: source ? toResourceRoleFormValues(source) : RESOURCE_ROLE_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (detail.data) form.reset(toResourceRoleFormValues(detail.data), { keepDirtyValues: true });
  }, [detail.data, form]);

  // Đổi đơn giá khi vai trò đang được dự án dùng → BE tự tính lại chi phí nhân sự các dự án đó.
  const unitCost = useWatch({ control: form.control, name: "defaultUnitCost" });
  const assignedCount = source?.assignedProjectCount ?? 0;
  const showCostImpact =
    isEdit && assignedCount > 0 && unitCost.trim() !== String(source?.defaultUnitCost ?? "");

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateResourceRole(record.id, toResourceRoleUpsert(values))
        : createResourceRole(toResourceRoleUpsert(values)),
    fieldMapping: RESOURCE_ROLE_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshResourceRoleConsumers(queryClient);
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <InputField<ResourceRoleFormValues>
            name="code"
            label={t("fields.code")}
            placeholder={t("placeholders.code")}
            helperText={isEdit ? t("hints.code") : t("hints.codeCreate")}
          />
          <InputField<ResourceRoleFormValues>
            name="name"
            label={t("fields.name")}
            placeholder={t("placeholders.name")}
            required
          />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <MoneyField<ResourceRoleFormValues>
            name="defaultUnitCost"
            label={t("fields.defaultUnitCost")}
            currency={source?.currency ?? "VND"}
            required
          />
          <InputField<ResourceRoleFormValues>
            name="sortOrder"
            label={t("fields.sortOrder")}
            helperText={t("hints.sortOrder")}
            type="number"
            min={0}
          />
        </div>
        {showCostImpact && (
          <p
            role="status"
            className="border-warning/50 bg-warning-soft/40 text-foreground flex items-start gap-2 rounded-xl border px-3 py-2.5 text-xs"
          >
            <AlertTriangle aria-hidden className="text-warning mt-0.5 size-3.5 shrink-0" />
            {t("costImpactWarning", { count: formatNumber(assignedCount) })}
          </p>
        )}
        <TextareaField<ResourceRoleFormValues>
          name="description"
          label={t("fields.description")}
          placeholder={t("placeholders.description")}
          rows={3}
        />
        <SwitchField<ResourceRoleFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.isActive")}
        />
      </form>
    </FormProvider>
  );
};

/** Thêm/sửa vai trò nhân sự và đơn giá mặc định. */
export const ResourceRoleFormDrawer = ({
  open,
  onOpenChange,
  record,
}: ResourceRoleFormDrawerProps) => {
  const t = useTranslations("resourceRoles");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  const canEdit = isEdit ? can("ResourceRole.Update") : can("ResourceRole.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? record.code : t("createDescription")}
      icon={<UserCog className="size-4" />}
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
        <ResourceRoleFormBody
          key={record?.id ?? "create"}
          record={record}
          canEdit={canEdit}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
