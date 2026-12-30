"use client";

import { useEffect, useRef } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Bot, Save } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, ErrorState, SectionCard, SwitchField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { userKeys, userQueries } from "../queries/user.queries";
import {
  toUserAiPermissionsForm,
  toUserAiPermissionsPayload,
  userAiPermissionsFormSchema,
  type UserAiPermissionsFormValues,
  type UserAiPermissionsResponse,
} from "../schemas/user-ai-permissions.schema";
import { updateUserAiPermissions } from "../services/user.service";
import { UserAiPermissionsSkeleton } from "./skeletons/UserAiPermissionsSkeleton";

export const UserAiPermissionsSection = ({ id }: { id: string }) => {
  const { can } = usePermissions();
  const canUpdate = can("User.Update");
  const canRead = can("User.Read") || canUpdate;
  const query = useQuery({
    ...userQueries.aiPermissions(id),
    enabled: canRead,
    refetchOnMount: "always",
  });

  if (!canRead) return null;
  if (query.isPending) return <UserAiPermissionsSkeleton canUpdate={canUpdate} />;
  if (!query.data) {
    return <ErrorState error={query.error} onRetry={() => void query.refetch()} />;
  }
  return (
    <div className="space-y-5">
      {query.isError && <ErrorState error={query.error} onRetry={() => void query.refetch()} />}
      <UserAiPermissionsForm
        key={id}
        id={id}
        data={query.data}
        canUpdate={canUpdate && !query.isError}
      />
    </div>
  );
};

const UserAiPermissionsForm = ({
  id,
  data,
  canUpdate,
}: {
  id: string;
  data: UserAiPermissionsResponse;
  canUpdate: boolean;
}) => {
  const t = useTranslations("users.aiPermissions");
  const locale = useLocale();
  const queryClient = useQueryClient();
  const canEdit = canUpdate && !data.isSuperAdministrator;
  const form = useForm<UserAiPermissionsFormValues>({
    resolver: zodResolver(userAiPermissionsFormSchema),
    defaultValues: toUserAiPermissionsForm(data),
    disabled: !canEdit,
  });
  const assignments = useWatch({ control: form.control, name: "assignments" });
  const { isDirty } = form.formState;
  const previousData = useRef(data);

  useEffect(() => {
    if (previousData.current === data) return;
    const becameSuperAdmin =
      !previousData.current.isSuperAdministrator && data.isSuperAdministrator;
    previousData.current = data;
    if (!isDirty || becameSuperAdmin) form.reset(toUserAiPermissionsForm(data));
  }, [data, form, isDirty]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateUserAiPermissions(id, toUserAiPermissionsPayload(values)),
    successMessage: "validation.users.aiPermissionsUpdated",
    onSuccess: (saved) => {
      form.reset(toUserAiPermissionsForm(saved));
      queryClient.setQueryData(userKeys.aiPermissions(id), saved);
      void queryClient.invalidateQueries({ queryKey: userKeys.aiPermissions(id) });
    },
  });

  return (
    <SectionCard title={t("title")} titleIcon={Bot}>
      <FormProvider {...form}>
        <form
          className="space-y-4"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            if (canEdit && !isPending) submitForm();
          }}
        >
          {!data.hasAiChat && (
            <p role="status" className="text-warning text-sm">
              {t("noChat")}
            </p>
          )}
          {data.isSuperAdministrator && (
            <p className="text-muted-foreground text-sm">{t("superAdmin")}</p>
          )}
          <fieldset disabled={!canEdit || isPending} className="divide-border min-w-0 divide-y">
            <legend className="sr-only">{t("title")}</legend>
            {assignments.map((assignment, index) => {
              const permission = data.permissions.find((item) => item.code === assignment.code)!;
              let label = permission.name;
              if (locale === "en") label = permission.nameEn || permission.name;
              if (locale === "zh-CN") label = t(`codes.${permission.code.slice(3)}` as never);
              return (
                <SwitchField<UserAiPermissionsFormValues>
                  key={permission.code}
                  name={`assignments.${index}.enabled`}
                  label={label}
                  variant="plain"
                  disabled={!canEdit || isPending}
                />
              );
            })}
          </fieldset>
          {canEdit && (
            <AppButton
              type="submit"
              loading={isPending}
              disabled={!isDirty}
              className="w-full sm:w-auto"
              leftIcon={<Save className="size-4" />}
            >
              {t("save")}
            </AppButton>
          )}
        </form>
      </FormProvider>
    </SectionCard>
  );
};
