"use client";

import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { useResourcePermissions } from "@/shared/auth/use-resource-permissions";
import { AppButton, Page } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { PartnerFormFields } from "../components/PartnerFormFields";
import { partnerKeys } from "../queries/partner.queries";
import { partnerSchema, type PartnerFormValues } from "../schemas/partner.schema";
import { createPartner } from "../services/partner.service";
import { buildPartnerAutofillValues } from "../utils/partner.autofill";
import { PARTNER_FORM_DEFAULTS, toPartnerUpsertPayload } from "../utils/partner.form";

export const PartnerCreateView = () => {
  const router = useRouter();
  // Danh sách cần Partner.ReadAll — thiếu quyền thì không có chỗ để "quay lại".
  const { canList } = useResourcePermissions("Partner");
  const queryClient = useQueryClient();
  const tPartners = useTranslations("partners");
  const tCrm = useTranslations("crmDemo");
  const tCommon = useTranslations("common");

  const form = useForm<PartnerFormValues>({
    resolver: zodResolver(partnerSchema),
    defaultValues: PARTNER_FORM_DEFAULTS,
  });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => createPartner(toPartnerUpsertPayload(values)),
    successMessage: tPartners("createdSuccess"),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: partnerKeys.all });
      if (canList) router.push(PATHS.PARTNERS.ROOT);
      else form.reset(PARTNER_FORM_DEFAULTS);
    },
  });

  return (
    <Page
      title={tPartners("createTitle")}
      subtitle={tPartners("subtitle")}
      breadcrumb={[
        ...(canList ? [{ label: tCrm("breadcrumbRoot"), href: PATHS.CRM.ROOT }] : []),
        { label: tCrm("subNav.partners"), href: canList ? PATHS.PARTNERS.ROOT : undefined },
        { label: tPartners("createTitle") },
      ]}
      actions={
        <>
          {ENV.IS_LOCAL && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<Zap className="text-warning size-4" />}
              onClick={() => form.reset(buildPartnerAutofillValues(), { keepDefaultValues: false })}
            >
              {tCommon("autofill")}
            </AppButton>
          )}
          {canList && (
            <AppButton
              type="button"
              variant="outline"
              leftIcon={<ArrowLeft className="size-4" />}
              onClick={() => router.push(PATHS.PARTNERS.ROOT)}
            >
              {tCommon("back")}
            </AppButton>
          )}
          <AppButton
            type="button"
            loading={isPending}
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
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
        >
          <PartnerFormFields />
        </form>
      </FormProvider>
    </Page>
  );
};
