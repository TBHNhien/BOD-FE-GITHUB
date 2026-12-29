"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { BriefcaseBusiness } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { AppButton, FormDrawer, InputField, TextareaField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { normalizeLeadNeedType } from "../constants/crm.constants";
import { crmKeys } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmOpportunityDetail } from "../types/crm.type";

const renameSchema = z.object({
  name: z.string().trim().min(1, "validation.crm.enterTheOpportunityName").max(250),
  notes: z.string().trim().max(4000).optional(),
});

type RenameFormValues = z.infer<typeof renameSchema>;

interface OpportunityRenameDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  opportunity: CrmOpportunityDetail;
}

/** Cơ hội đã chốt chỉ được đổi Tên + Ghi chú (BOD 18/12); BE bỏ qua mọi trường khác nên gửi lại đúng giá trị hiện tại. */
export const OpportunityRenameDrawer = ({
  open,
  onOpenChange,
  opportunity,
}: OpportunityRenameDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();

  const form = useForm<RenameFormValues>({
    resolver: zodResolver(renameSchema),
    defaultValues: { name: opportunity.name, notes: opportunity.notes ?? "" },
  });

  useEffect(() => {
    if (open) form.reset({ name: opportunity.name, notes: opportunity.notes ?? "" });
  }, [form, open, opportunity]);

  const { submitForm, isPending } = useFormAction<RenameFormValues, CrmOpportunityDetail | null>({
    form,
    action: (values) =>
      crmService.updateOpportunity(opportunity.id, {
        name: values.name.trim(),
        partnerId: opportunity.partnerId,
        needDescription: normalizeLeadNeedType(opportunity.needDescription),
        opportunityType: opportunity.opportunityType,
        expectedValue: opportunity.expectedValue ?? 0,
        probability: opportunity.probability ?? 0,
        expectedCloseDate: opportunity.expectedCloseDate?.slice(0, 10) ?? null,
        ownerUserId: opportunity.ownerUserId,
        notes: values.notes?.trim() || null,
      }),
    successMessage: t("opportunities.updateSuccess"),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      onOpenChange(false);
    },
  });

  const formId = "crm-opty-rename-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("opportunities.renameTitle")}
      icon={<BriefcaseBusiness className="size-4" aria-hidden />}
      footer={
        <>
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {tCommon("save")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          <InputField
            name="name"
            placeholder={tPh("opportunityName")}
            label={t("opportunities.fields.name")}
            required
          />
          <TextareaField
            name="notes"
            placeholder={tPh("notes")}
            label={t("leads.fields.notes")}
            rows={3}
          />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
