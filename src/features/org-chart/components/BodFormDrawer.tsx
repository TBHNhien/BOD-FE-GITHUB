"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Save, UserCog, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, FormDrawer, InputField, TextareaField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { orgChartKeys } from "../queries/org-chart.queries";
import {
  BOD_FORM_DEFAULTS,
  BOD_FORM_FIELD_MAP,
  bodSchema,
  toBodFormValues,
  toBodUpsert,
  type BodFormValues,
} from "../schemas/bod.schema";
import { createBodMember, updateBodMember } from "../services/org-chart.service";
import type { BodMember } from "../types/org-chart.type";
import { buildBodAutofillValues } from "../utils/bod.autofill";

const FORM_ID = "bod-form";

export interface BodFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Thành viên đang sửa; `null` = thêm mới. */
  record: BodMember | null;
}

const BodFormBody = ({
  record,
  canEdit,
  onClose,
  onPendingChange,
}: {
  record: BodMember | null;
  canEdit: boolean;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("orgChart");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = record !== null;

  const form = useForm<BodFormValues>({
    resolver: zodResolver(bodSchema),
    disabled: !canEdit,
    defaultValues: record ? toBodFormValues(record) : BOD_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateBodMember(record.id, toBodUpsert(values))
        : createBodMember(toBodUpsert(values)),
    fieldMapping: BOD_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: orgChartKeys.all });
      onClose();
    },
  });

  // Báo trạng thái đang lưu lên drawer (nút Lưu nằm ở footer).
  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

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
        {ENV.IS_LOCAL && !isEdit && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Zap className="text-warning size-4" />}
            onClick={() => form.reset(buildBodAutofillValues(), { keepDefaultValues: false })}
          >
            {tCommon("autofill")}
          </AppButton>
        )}
        <InputField<BodFormValues>
          name="fullName"
          label={t("fields.fullName")}
          placeholder={t("placeholders.fullName")}
          required
        />
        <InputField<BodFormValues>
          name="position"
          label={t("fields.position")}
          placeholder={t("placeholders.position")}
          required
        />
        <TextareaField<BodFormValues> name="notes" label={t("fields.notes")} rows={3} />
      </form>
    </FormProvider>
  );
};

/** Thêm/sửa thành viên BOD — phần duy nhất của Org Chart chỉnh được trên FE. */
export const BodFormDrawer = ({ open, onOpenChange, record }: BodFormDrawerProps) => {
  const t = useTranslations("orgChart");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  // shortcut: BE chưa có policy BOD — tạm gate theo User.Create / User.Update.
  const canEdit = isEdit ? can("User.Update") : can("User.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? record.position : t("createDescription")}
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
        <BodFormBody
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
