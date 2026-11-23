"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { roleQueries } from "@/features/roles";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, Page } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { UserFormFields } from "../components/UserFormFields";
import { userKeys, userQueries } from "../queries/user.queries";
import {
  USER_CREATE_DEFAULTS,
  USER_CREATE_FIELD_MAP,
  userCreateSchema,
  toUserCreatePayload,
  type UserCreateFormValues,
} from "../schemas/user.schema";
import { createUser, getUserList, updateUser } from "../services/user.service";
import { buildUserAutofillValues } from "../utils/user.autofill";
import { filterAssignableRoles } from "../utils/user.roles";

export const UserCreateView = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations("users");
  const tCommon = useTranslations("common");
  const { canList, canView, canUpdate } = useResourcePermissions("User");
  const { can } = usePermissions();
  const canReadRoles = can("Role.ReadAll");
  const canListUsers = can("User.ReadAll");

  const rolesQuery = useQuery({
    ...roleQueries.list({ isActive: true, page: 1, pageSize: 100 }),
    enabled: canReadRoles,
    refetchOnMount: "always",
  });
  const managersQuery = useQuery({
    ...userQueries.list({ page: 1, pageSize: 100 }),
    enabled: canListUsers,
    refetchOnMount: "always",
  });

  const roleOptions = filterAssignableRoles(rolesQuery.data?.items ?? []).map((role) => ({
    value: String(role.id),
    label: `${role.name} (${role.code})`,
  }));
  const managerOptions = (managersQuery.data?.items ?? []).map((user) => ({
    value: String(user.id),
    label: `${user.fullName} · ${user.username}`,
  }));

  const form = useForm<UserCreateFormValues>({
    resolver: zodResolver(userCreateSchema),
    defaultValues: USER_CREATE_DEFAULTS,
  });

  const roleCatalogOk = canReadRoles && !rolesQuery.isError && roleOptions.length > 0;
  const saveLocked = !roleCatalogOk || rolesQuery.isError;

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createUser(toUserCreatePayload(values)),
    fieldMapping: USER_CREATE_FIELD_MAP,
    onSuccess: async () => {
      const values = form.getValues();
      await queryClient.invalidateQueries({ queryKey: userKeys.all });

      const listRes = await getUserList({ q: values.username, page: 1, pageSize: 10 });
      const created = listRes.result
        ? listRes.data?.items.find(
            (item) => item.username.toLowerCase() === values.username.trim().toLowerCase(),
          )
        : undefined;

      if (created && canUpdate && values.managerId) {
        const patchRes = await updateUser(created.id, {
          firstName: values.firstName.trim(),
          lastName: values.lastName.trim(),
          managerId: Number(values.managerId),
          status: values.status,
          roleIds: [Number(values.roleId)],
          phoneNumber: values.phoneNumber.trim() || null,
        });
        handleApiResponse(patchRes, { showSuccess: false, showError: true });
      }

      if (created && canView) {
        router.push(PATHS.USERS.DETAIL(created.id));
        return;
      }
      if (canList) {
        router.push(PATHS.USERS.ROOT);
        return;
      }
      form.reset(USER_CREATE_DEFAULTS);
    },
  });

  const handleAutofill = () => {
    form.reset(
      buildUserAutofillValues({
        managerId: managerOptions[0]?.value,
        roleId: roleOptions[0]?.value,
      }),
      { keepDefaultValues: false },
    );
  };

  return (
    <Page
      title={t("createTitle")}
      subtitle={t("subtitle")}
      breadcrumb={[
        { label: t("title"), href: canList ? PATHS.USERS.ROOT : undefined },
        { label: t("createTitle") },
      ]}
      actions={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={handleAutofill}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.USERS.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          <AppButton
            type="button"
            loading={isPending}
            disabled={saveLocked}
            leftIcon={<Save className="size-4" />}
            onClick={() => submitForm()}
          >
            {tCommon("createSubmit")}
          </AppButton>
        </>
      }
    >
      {!canReadRoles && (
        <div className="border-border bg-muted/40 text-muted-foreground mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("hints.roleNoPermission")}
        </div>
      )}
      {rolesQuery.isError && (
        <div className="border-border bg-muted/40 text-warning mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("hints.roleCatalogError")}
        </div>
      )}

      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submitForm();
          }}
        >
          <UserFormFields
            mode="create"
            roleOptions={roleOptions}
            managerOptions={managerOptions}
            canPickRole={roleCatalogOk}
            canPickManager={canListUsers && !managersQuery.isError}
            managerHint={canListUsers ? null : "noPermission"}
          />
        </form>
      </FormProvider>
    </Page>
  );
};
