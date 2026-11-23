"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, Page } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { RoleFormFields } from "../components/RoleFormFields";
import { roleKeys, roleQueries } from "../queries/role.queries";
import {
  ROLE_FORM_DEFAULTS,
  ROLE_FORM_FIELD_MAP,
  roleSchema,
  toRoleCreatePayload,
  type RoleFormValues,
} from "../schemas/role.schema";
import { createRole } from "../services/role.service";
import { buildRoleAutofillValues } from "../utils/role.autofill";

export const RoleCreateView = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const t = useTranslations("roles");
  const tCommon = useTranslations("common");
  const { canList } = useResourcePermissions("Role");
  const { can } = usePermissions();
  const canReadPolicies = can("Role.ReadAll");

  const policiesQuery = useQuery({
    ...roleQueries.policies(),
    enabled: canReadPolicies,
  });

  const form = useForm<RoleFormValues>({
    resolver: zodResolver(roleSchema),
    defaultValues: ROLE_FORM_DEFAULTS,
  });

  let policiesLockedReason: "catalog" | "noPermission" | null = null;
  if (!canReadPolicies) policiesLockedReason = "noPermission";
  else if (policiesQuery.isError) policiesLockedReason = "catalog";

  const canSubmitPolicies = canReadPolicies && !policiesQuery.isError;

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => {
      const payload = toRoleCreatePayload(values);
      return createRole({
        ...payload,
        selectedPolicyIds: canSubmitPolicies ? payload.selectedPolicyIds : [],
      });
    },
    fieldMapping: ROLE_FORM_FIELD_MAP,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: roleKeys.all });
      if (canList) router.push(PATHS.ROLES.ROOT);
      else form.reset(ROLE_FORM_DEFAULTS);
    },
  });

  const handleAutofill = () => {
    const ids = (policiesQuery.data ?? []).map((item) => item.id);
    form.reset(buildRoleAutofillValues(ids), { keepDefaultValues: false });
  };

  return (
    <Page
      title={t("createTitle")}
      subtitle={t("subtitle")}
      breadcrumb={[
        { label: t("title"), href: canList ? PATHS.ROLES.ROOT : undefined },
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
              onClick={() => router.push(PATHS.ROLES.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          <AppButton
            type="button"
            loading={isPending}
            disabled={policiesLockedReason === "catalog"}
            leftIcon={<Save className="size-4" />}
            onClick={() => submitForm()}
          >
            {tCommon("createSubmit")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            submitForm();
          }}
        >
          <RoleFormFields
            mode="create"
            canEditPolicies={canSubmitPolicies}
            catalog={policiesQuery.data}
            catalogEnabled={canReadPolicies}
            catalogError={policiesQuery.isError}
            policiesLockedReason={policiesLockedReason}
          />
        </form>
      </FormProvider>
    </Page>
  );
};
