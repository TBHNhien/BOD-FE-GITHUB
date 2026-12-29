"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { AppButton, FormDrawer, InputField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { normalizeLeadNeedType } from "../constants/crm.constants";
import { crmKeys } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmLeadDetail } from "../types/crm.type";

const renameSchema = z.object({
  name: z.string().trim().min(1, "validation.crm.enterTheLeadName").max(250),
});

type RenameFormValues = z.infer<typeof renameSchema>;

interface LeadRenameDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: CrmLeadDetail;
}

/** Lead đã chuyển đổi chỉ được đổi Tên (BE đổi luôn tên Opty); BE bỏ qua mọi trường khác nên gửi lại đúng giá trị hiện tại. */
export const LeadRenameDrawer = ({ open, onOpenChange, lead }: LeadRenameDrawerProps) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();

  const form = useForm<RenameFormValues>({
    resolver: zodResolver(renameSchema),
    defaultValues: { name: lead.name ?? "" },
  });

  useEffect(() => {
    if (open) form.reset({ name: lead.name ?? "" });
  }, [form, open, lead]);

  const { submitForm, isPending } = useFormAction<RenameFormValues, CrmLeadDetail | null>({
    form,
    action: (values) =>
      crmService.updateLead(lead.id, {
        name: values.name.trim(),
        partnerId: lead.partnerId,
        companyName: lead.companyName,
        contactName: lead.contactName,
        email: lead.email,
        phone: lead.phone,
        source: lead.source,
        priority: lead.priority,
        status: "QUALIFIED",
        industryIds: lead.industryIds ?? (lead.industryId ? [lead.industryId] : []),
        ownerUserId: lead.ownerUserId,
        needDescription: normalizeLeadNeedType(lead.needDescription),
        notes: lead.notes,
      }),
    successMessage: t("leads.updateSuccess"),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      onOpenChange(false);
    },
  });

  const formId = "crm-lead-rename-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("leads.renameTitle")}
      icon={<UserPlus className="size-4" aria-hidden />}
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
          <InputField name="name" label={t("leads.fields.name")} required />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
