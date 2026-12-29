"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { CalendarClock } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { AppButton, DatePickerField, FormDrawer } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { toBusinessDate } from "@/shared/utils/date.utils";
import { refreshCrmAfterDateChange } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmLeadDatesPayload, CrmLeadDetail, CrmLeadListItem } from "../types/crm.type";
import { CRM_DATE_MAX, CRM_DATE_MIN } from "./crm-ui";

const leadDatesSchema = z
  .object({
    createdAt: z.string().min(1, "validation.crm.selectACreationDate"),
    convertedAt: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.convertedAt && values.createdAt && values.convertedAt < values.createdAt) {
      ctx.addIssue({
        code: "custom",
        path: ["convertedAt"],
        message: "validation.crm.theDateConvertedToOpportunityCannotBe",
      });
    }
  });

type LeadDatesValues = z.infer<typeof leadDatesSchema>;

interface LeadDatesDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: CrmLeadListItem | CrmLeadDetail;
}

/** Sửa ngày tạo / ngày chuyển của Lead — dùng được cả khi Lead đã `CONVERTED` (PATCH `/dates`). */
export const LeadDatesDrawer = ({ open, onOpenChange, lead }: LeadDatesDrawerProps) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isConverted = lead.status === "CONVERTED";

  const form = useForm<LeadDatesValues>({
    resolver: zodResolver(leadDatesSchema),
    defaultValues: { createdAt: "", convertedAt: "" },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      createdAt: toBusinessDate(lead.createdAt),
      convertedAt: toBusinessDate(lead.convertedAt),
    });
  }, [form, lead.convertedAt, lead.createdAt, open]);

  const { submitForm, isPending } = useFormAction<LeadDatesValues, CrmLeadDetail | null>({
    form,
    fieldMapping: { CreatedAt: "createdAt", createdAt: "createdAt", ConvertedAt: "convertedAt" },
    action: async (values) => {
      const payload: CrmLeadDatesPayload = {
        ...(values.createdAt !== toBusinessDate(lead.createdAt) && { createdAt: values.createdAt }),
        ...(isConverted &&
        values.convertedAt &&
        values.convertedAt !== toBusinessDate(lead.convertedAt)
          ? { convertedAt: values.convertedAt }
          : {}),
      };
      return crmService.updateLeadDates(lead.id, payload);
    },
    successMessage: t("leads.datesUpdateSuccess"),
    onSuccess: () => {
      void refreshCrmAfterDateChange(queryClient);
      onOpenChange(false);
    },
  });

  const formId = "crm-lead-dates-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("leads.datesTitle")}
      icon={<CalendarClock className="size-4" aria-hidden />}
      footer={
        <>
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={formId}
            variant="default"
            loading={isPending}
            disabled={!form.formState.isDirty}
          >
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
          <DatePickerField
            name="createdAt"
            tooltip={tTip("crm.leadCreatedAt")}
            label={t("leads.fields.createdAtLead")}
            required
            minDate={CRM_DATE_MIN}
            maxDate={CRM_DATE_MAX}
          />
          {isConverted && (
            <DatePickerField
              name="convertedAt"
              tooltip={tTip("crm.leadConvertedAtEdit")}
              label={t("leads.fields.convertedAt")}
              minDate={CRM_DATE_MIN}
              maxDate={CRM_DATE_MAX}
              helperText={t("leads.hints.convertedAtSync")}
            />
          )}
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
