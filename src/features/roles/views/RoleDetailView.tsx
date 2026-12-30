"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { ApiResultError } from "@/shared/api/errors";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, ErrorState, Page, StatusBadge, useConfirm } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { RoleFormSkeleton } from "../components/skeletons/RoleFormSkeleton";
import { RoleFormFields } from "../components/RoleFormFields";
import { isSystemRoleCode } from "../constants/role.constants";
import { roleKeys, roleQueries } from "../queries/role.queries";
import {
  ROLE_FORM_DEFAULTS,
  ROLE_FORM_FIELD_MAP,
  roleSchema,
  toRoleFormValues,
  toRoleUpdatePayload,
  type RoleFormValues,
} from "../schemas/role.schema";
import { deleteRole, updateRole } from "../services/role.service";
import { resolveSelectedPolicyIds } from "../utils/role.policies";

const readErrorStatus = (error: unknown): number | undefined => {
  if (error instanceof ApiResultError) return error.statusCode;
  if (typeof error === "object" && error !== null && "statusCode" in error) {
    const value = (error as { statusCode?: unknown }).statusCode;
    return typeof value === "number" ? value : undefined;
  }
  return undefined;
};

export const RoleDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations("roles");
  const tCommon = useTranslations("common");
  const { canList, canUpdate, canDelete } = useResourcePermissions("Role");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();
  const canReadPolicies = can("Role.ReadAll");

  const detailQuery = useQuery(roleQueries.detail(id));
  const isSystemRole = isSystemRoleCode(detailQuery.data?.code);
  const canEdit = canUpdate && !isSystemRole;
  const canRemove = canDelete && !isSystemRole;

  const policiesQuery = useQuery({
    ...roleQueries.policies(),
    enabled: canReadPolicies,
  });

  const resolvedPolicies = useMemo(() => {
    if (!detailQuery.data || !policiesQuery.data) {
      return { selectedPolicyIds: [] as number[], unmappedCodes: [] as string[] };
    }
    return resolveSelectedPolicyIds(detailQuery.data, policiesQuery.data);
  }, [detailQuery.data, policiesQuery.data]);

  const catalogReady =
    canReadPolicies && !policiesQuery.isError && policiesQuery.data !== undefined;

  const includePolicies =
    !isSystemRole &&
    catalogReady &&
    detailQuery.isSuccess &&
    resolvedPolicies.unmappedCodes.length === 0;

  const showMatrixSelection = catalogReady && detailQuery.isSuccess;

  let policiesLockedReason: "catalog" | "unmapped" | "noPermission" | null = null;
  if (!isSystemRole) {
    if (!canReadPolicies) policiesLockedReason = "noPermission";
    else if (policiesQuery.isError || detailQuery.isError) policiesLockedReason = "catalog";
    else if (resolvedPolicies.unmappedCodes.length > 0) policiesLockedReason = "unmapped";
  } else if (!canReadPolicies) {
    policiesLockedReason = "noPermission";
  } else if (policiesQuery.isError) {
    policiesLockedReason = "catalog";
  }

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleSchema),
    disabled: !canEdit,
    defaultValues: ROLE_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (!detailQuery.data) return;
    const selectedPolicyIds = showMatrixSelection ? resolvedPolicies.selectedPolicyIds : [];
    form.reset(toRoleFormValues(detailQuery.data, selectedPolicyIds), {
      keepDirtyValues: true,
    });
  }, [detailQuery.data, form, resolvedPolicies.selectedPolicyIds, showMatrixSelection]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      updateRole(
        id,
        toRoleUpdatePayload(values, { includePolicies, catalog: policiesQuery.data ?? [] }),
      ),
    fieldMapping: ROLE_FORM_FIELD_MAP,
    onSuccess: async () => {
      form.reset(form.getValues());
      await queryClient.invalidateQueries({ queryKey: roleKeys.all });
    },
  });

  const handleDelete = () => {
    const role = detailQuery.data;
    if (!role || isSystemRole) return;
    confirmDestructive({
      title: t("deleteTitle", { name: role.name }),
      description: t("deleteDescription"),
      onConfirm: async () => {
        const res = await deleteRole(id);
        if (handleApiResponse(res)) {
          await queryClient.invalidateQueries({ queryKey: roleKeys.all });
          router.push(canList ? PATHS.ROLES.ROOT : PATHS.HOME);
        }
      },
    });
  };

  if (detailQuery.isLoading) {
    return (
      <Page
        title={t("editTitle")}
        subtitle={t("subtitle")}
        // Giữ breadcrumb ngay khi đang tải để tiêu đề không bị đẩy xuống lúc dữ liệu về.
        breadcrumb={[
          { label: t("title"), href: canList ? PATHS.ROLES.ROOT : undefined },
          { label: t("editTitle") },
        ]}
      >
        <RoleFormSkeleton />
      </Page>
    );
  }

  if (detailQuery.isError || !detailQuery.data) {
    const isNotFound = readErrorStatus(detailQuery.error) === 404;
    return (
      <Page
        title={t("editTitle")}
        subtitle={t("subtitle")}
        actions={
          canList ? (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.ROLES.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          ) : undefined
        }
      >
        <ErrorState
          error={detailQuery.error}
          title={isNotFound ? t("notFoundTitle") : undefined}
          description={isNotFound ? t("notFoundDescription") : undefined}
          onRetry={isNotFound ? undefined : () => void detailQuery.refetch()}
        />
      </Page>
    );
  }

  const role = detailQuery.data;
  const saveLocked = canEdit && policiesLockedReason === "catalog";

  return (
    <Page
      title={role.name}
      breadcrumb={[
        { label: t("title"), href: canList ? PATHS.ROLES.ROOT : undefined },
        { label: role.name },
      ]}
      actions={
        <>
          {isSystemRole && (
            <StatusBadge tone="warning" className="whitespace-nowrap">
              {t("fullAccessBadge")}
            </StatusBadge>
          )}
          <StatusBadge tone={role.isActive ? "success" : "neutral"}>
            {role.isActive ? t("status.active") : t("status.inactive")}
          </StatusBadge>
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.ROLES.ROOT)}
            >
              {tCommon("back")}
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
              onClick={() => submitForm()}
            >
              {tCommon("save")}
            </AppButton>
          )}
        </>
      }
    >
      {isSystemRole && (
        <div className="border-border bg-muted/40 text-muted-foreground mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("systemRoleBanner")}
        </div>
      )}
      {!canEdit && !isSystemRole && (
        <div className="border-border bg-muted/40 text-muted-foreground mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("hints.policiesReadOnly")}
        </div>
      )}

      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canEdit) submitForm();
          }}
        >
          <RoleFormFields
            mode="edit"
            canEditPolicies={includePolicies && canEdit}
            catalog={policiesQuery.data}
            catalogEnabled={canReadPolicies}
            catalogError={policiesQuery.isError}
            assignedPolicies={role.rolePolicies}
            policiesLockedReason={policiesLockedReason}
            systemRole={isSystemRole}
          />
        </form>
      </FormProvider>
    </Page>
  );
};
