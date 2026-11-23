"use client";

import { useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import {
  AppButton,
  DetailFormSkeleton,
  ErrorState,
  Page,
  StatusBadge,
  useConfirm,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { RoleFormFields } from "../components/RoleFormFields";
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

  const includePolicies =
    canReadPolicies &&
    !policiesQuery.isError &&
    policiesQuery.data !== undefined &&
    detailQuery.isSuccess &&
    resolvedPolicies.unmappedCodes.length === 0;

  let policiesLockedReason: "catalog" | "unmapped" | "noPermission" | null = null;
  if (!canReadPolicies) policiesLockedReason = "noPermission";
  else if (policiesQuery.isError || detailQuery.isError) policiesLockedReason = "catalog";
  else if (resolvedPolicies.unmappedCodes.length > 0) policiesLockedReason = "unmapped";

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleSchema),
    disabled: !canUpdate,
    defaultValues: ROLE_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (!detailQuery.data) return;
    const selectedPolicyIds = includePolicies ? resolvedPolicies.selectedPolicyIds : [];
    form.reset(toRoleFormValues(detailQuery.data, selectedPolicyIds), {
      keepDirtyValues: true,
    });
  }, [detailQuery.data, form, includePolicies, resolvedPolicies.selectedPolicyIds]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateRole(id, toRoleUpdatePayload(values, { includePolicies })),
    fieldMapping: ROLE_FORM_FIELD_MAP,
    onSuccess: async () => {
      form.reset(form.getValues());
      await queryClient.invalidateQueries({ queryKey: roleKeys.all });
    },
  });

  const handleDelete = () => {
    const role = detailQuery.data;
    if (!role) return;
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
      <Page title={t("editTitle")} subtitle={t("subtitle")}>
        <DetailFormSkeleton />
      </Page>
    );
  }

  if (detailQuery.isError || !detailQuery.data) {
    return (
      <Page title={t("editTitle")} subtitle={t("subtitle")}>
        <ErrorState error={detailQuery.error} onRetry={() => void detailQuery.refetch()} />
      </Page>
    );
  }

  const role = detailQuery.data;
  /** Catalog lỗi → khoá lưu. Unmapped chỉ bỏ gửi quyền, vẫn cho lưu metadata. */
  const saveLocked = canUpdate && policiesLockedReason === "catalog";

  return (
    <Page
      title={role.name}
      subtitle={t("detailSubtitle", { code: role.code })}
      breadcrumb={[
        { label: t("title"), href: canList ? PATHS.ROLES.ROOT : undefined },
        { label: role.name },
      ]}
      actions={
        <>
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
          {canDelete && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Trash2 className="size-4" />}
              onClick={handleDelete}
            >
              {tCommon("delete")}
            </AppButton>
          )}
          {canUpdate && (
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
      {!canUpdate && (
        <div className="border-border bg-muted/40 text-muted-foreground mb-5 rounded-2xl border px-5 py-3 text-sm">
          {t("hints.policiesReadOnly")}
        </div>
      )}

      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submitForm();
          }}
        >
          <RoleFormFields
            mode="edit"
            canEditPolicies={includePolicies && canUpdate}
            catalog={policiesQuery.data}
            catalogEnabled={canReadPolicies}
            catalogError={policiesQuery.isError}
            assignedPolicies={role.rolePolicies}
            policiesLockedReason={policiesLockedReason}
          />
        </form>
      </FormProvider>
    </Page>
  );
};
