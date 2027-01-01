"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Bot, KeyRound, Save, Trash2, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { roleQueries } from "@/features/roles";
import { crmKeys } from "@/features/crm";
import { handleApiResponse } from "@/shared/api/handle-api";
import { useAuthStore } from "@/shared/auth/use-auth-store";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, ErrorState, Page, StatusBadge, useConfirm } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { UserFormSkeleton } from "../components/skeletons/UserFormSkeleton";
import { UserAiPermissionsSection } from "../components/UserAiPermissionsSection";
import { UserAiPermissionsSkeleton } from "../components/skeletons/UserAiPermissionsSkeleton";
import { UserAvatarSection } from "../components/UserAvatarSection";
import { UserFormFields } from "../components/UserFormFields";
import { isSystemUserId } from "../constants/user.constants";
import { userKeys, userQueries } from "../queries/user.queries";
import {
  USER_UPDATE_DEFAULTS,
  USER_UPDATE_FIELD_MAP,
  userUpdateSchema,
  toUserUpdateFormValues,
  toUserUpdatePayload,
  type UserUpdateFormValues,
} from "../schemas/user.schema";
import { deleteUser, resetUserPassword, updateUser } from "../services/user.service";
import { filterAssignableRoles, resolveAssignedRoleId } from "../utils/user.roles";

const UserProfileDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations("users");
  const tCommon = useTranslations("common");
  const { canList, canUpdate, canDelete } = useResourcePermissions("User");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const currentUserId = useAuthStore((s) => s.user?.id);
  const canReadRoles = can("Role.ReadAll");

  const detailQuery = useQuery(userQueries.detail(id));
  const isSystemUser = isSystemUserId(id);
  const isSelf = currentUserId === id;
  const canEdit = canUpdate && !isSystemUser;
  const canRemove = canDelete && !isSystemUser && !isSelf;

  const rolesQuery = useQuery({
    ...roleQueries.list({ isActive: true, page: 1, pageSize: 100 }),
    enabled: canReadRoles,
    refetchOnMount: "always",
  });

  const roleCatalog = rolesQuery.data?.items ?? [];
  const resolvedRole = detailQuery.data
    ? resolveAssignedRoleId(detailQuery.data.userRoles, roleCatalog)
    : { roleId: null, ambiguous: false, unmatched: false };

  const roleOptions = filterAssignableRoles(roleCatalog).map((role) => ({
    value: String(role.id),
    label: role.name,
  }));

  let roleHint: "ambiguous" | "unmatched" | "noPermission" | null = null;
  if (!canReadRoles) roleHint = "noPermission";
  else if (resolvedRole.ambiguous) roleHint = "ambiguous";
  else if (resolvedRole.unmatched) roleHint = "unmatched";

  const roleReady = canReadRoles && !rolesQuery.isError && roleOptions.length > 0;

  const form = useForm<UserUpdateFormValues>({
    resolver: zodResolver(userUpdateSchema),
    disabled: !canEdit,
    defaultValues: USER_UPDATE_DEFAULTS,
  });

  useEffect(() => {
    if (!detailQuery.data) return;
    form.reset(toUserUpdateFormValues(detailQuery.data, resolvedRole.roleId), {
      keepDirtyValues: true,
    });
  }, [detailQuery.data, form, resolvedRole.roleId]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateUser(id, toUserUpdatePayload(values)),
    fieldMapping: USER_UPDATE_FIELD_MAP,
    onSuccess: async () => {
      form.reset(form.getValues());
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: userKeys.all }),
        queryClient.invalidateQueries({ queryKey: crmKeys.all }),
      ]);
      const refreshed = await detailQuery.refetch();
      const signedIn = useAuthStore.getState().user;
      if (signedIn?.id === id && refreshed.isSuccess) {
        useAuthStore.setState({ user: { ...signedIn, salutation: refreshed.data.salutation } });
      }
    },
  });

  const handleSave = () => {
    if (!canEdit || !roleReady) return;
    const values = form.getValues();
    const disabling = detailQuery.data?.status && !values.status;
    const changingOwnAccount = isSelf;
    const roleChanged =
      resolvedRole.roleId != null && String(resolvedRole.roleId) !== values.roleId;

    if (disabling || (changingOwnAccount && (disabling || roleChanged))) {
      confirmDestructive({
        title: disabling
          ? t("disableTitle", {
              name: detailQuery.data ? formatUserDisplayName(detailQuery.data) : "",
            })
          : t("selfChangeTitle"),
        description: disabling ? t("disableDescription") : t("selfChangeDescription"),
        onConfirm: () => submitForm(),
      });
      return;
    }
    submitForm();
  };

  const handleResetPassword = () => {
    const user = detailQuery.data;
    if (!user || !canEdit) return;
    confirmDestructive({
      title: t("resetPassword.title", { name: user.fullName }),
      description: t("resetPassword.description"),
      confirmText: t("resetPassword.button"),
      onConfirm: async () => {
        const res = await resetUserPassword(id);
        handleApiResponse(res, {
          successMessage: t("resetPassword.success", { password: res.data ?? "" }),
        });
      },
    });
  };

  const handleDelete = () => {
    const user = detailQuery.data;
    if (!user || !canRemove) return;
    confirmDestructive({
      title: t("deleteTitle", { name: formatUserDisplayName(user) }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteUser(id);
        if (handleApiResponse(res)) {
          await queryClient.invalidateQueries({ queryKey: userKeys.all });
          router.push(canList ? PATHS.USERS.ROOT : PATHS.HOME);
        }
      },
    });
  };

  if (detailQuery.isLoading) {
    return (
      <Page
        titleIcon={UserRound}
        title={t("editTitle")}
        subtitle={t("subtitle")}
        // Giữ breadcrumb ngay khi đang tải để tiêu đề không bị đẩy xuống lúc dữ liệu về.
        breadcrumb={[
          { label: t("title"), href: canList ? PATHS.USERS.ROOT : undefined },
          { label: t("editTitle") },
        ]}
      >
        <div className="space-y-5">
          <UserFormSkeleton hasAvatar />
          <UserAiPermissionsSkeleton canUpdate={canUpdate} />
        </div>
      </Page>
    );
  }

  if (detailQuery.isError || !detailQuery.data) {
    return (
      <Page
        titleIcon={UserRound}
        title={t("editTitle")}
        subtitle={t("subtitle")}
        actions={
          canList ? (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.USERS.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          ) : undefined
        }
      >
        <ErrorState error={detailQuery.error} onRetry={() => void detailQuery.refetch()} />
      </Page>
    );
  }

  const user = detailQuery.data;
  const saveLocked = canEdit && (!roleReady || rolesQuery.isError);

  return (
    <Page
      titleIcon={UserRound}
      title={formatUserDisplayName(user)}
      subtitle={user.email}
      breadcrumb={[
        { label: t("title"), href: canList ? PATHS.USERS.ROOT : undefined },
        { label: formatUserDisplayName(user) },
      ]}
      actions={
        <>
          {isSystemUser && (
            <StatusBadge tone="warning" className="whitespace-nowrap">
              {t("systemUserBadge")}
            </StatusBadge>
          )}
          <StatusBadge tone={user.status ? "success" : "neutral"}>
            {user.status ? t("status.verified") : t("status.disabled")}
          </StatusBadge>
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
          {canEdit && !isSelf && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<KeyRound className="size-4" />}
              onClick={handleResetPassword}
            >
              {t("resetPassword.button")}
            </AppButton>
          )}
          {canRemove && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Trash2 className="size-4" />}
              onClick={handleDelete}
            >
              {tCommon("delete")}
            </AppButton>
          )}
          {canEdit && (
            <AppButton
              type="button"
              loading={isPending}
              disabled={saveLocked}
              leftIcon={<Save className="size-4" />}
              onClick={handleSave}
            >
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      {isSystemUser && (
        <div className="border-border bg-muted/40 text-muted-foreground mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("systemUserBanner")}
        </div>
      )}
      {!canEdit && !isSystemUser && (
        <div className="border-border bg-muted/40 text-muted-foreground mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("hints.readOnly")}
        </div>
      )}

      <div className="space-y-5">
        <FormProvider {...form}>
          <form
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              handleSave();
            }}
          >
            <UserFormFields
              mode="edit"
              email={user.email}
              roleOptions={roleOptions}
              canPickRole={canReadRoles && !rolesQuery.isError}
              roleHint={roleHint}
              systemUser={isSystemUser}
              avatar={<UserAvatarSection user={user} canEdit={canEdit} />}
            />
          </form>
        </FormProvider>
        <UserAiPermissionsSection key={id} id={id} />
      </div>
    </Page>
  );
};

export const UserDetailView = ({ id }: { id: string }) => {
  const { can } = usePermissions();
  const t = useTranslations("users");
  const tCommon = useTranslations("common");
  const router = useRouter();
  if (can("User.Read")) return <UserProfileDetailView key={id} id={id} />;
  return (
    <Page
      title={t("aiPermissions.title")}
      titleIcon={Bot}
      breadcrumb={[
        { label: t("title"), href: can("User.ReadAll") ? PATHS.USERS.ROOT : undefined },
        { label: t("aiPermissions.title") },
      ]}
      actions={
        can("User.ReadAll") ? (
          <AppButton
            variant="outline"
            leftIcon={<ArrowLeft className="size-4" />}
            onClick={() => router.push(PATHS.USERS.ROOT)}
          >
            {tCommon("back")}
          </AppButton>
        ) : undefined
      }
    >
      <UserAiPermissionsSection key={id} id={id} />
    </Page>
  );
};
