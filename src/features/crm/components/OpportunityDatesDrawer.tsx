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
import { normalizeCrmStage } from "../constants/crm.constants";
import { refreshCrmAfterDateChange } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmOpportunityDatesPayload, CrmOpportunityDetail } from "../types/crm.type";
import { CRM_DATE_MAX, CRM_DATE_MIN } from "./crm-ui";

const opportunityDatesSchema = z
  .object({
    createdAt: z.string().min(1, "validation.crm.selectACreationDate"),
    expectedCloseDate: z.string().optional(),
    closedAt: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.closedAt && values.createdAt && values.closedAt < values.createdAt) {
      ctx.addIssue({
        code: "custom",
        path: ["closedAt"],
        message: "validation.crm.theClosingDateCannotBeBeforeThe",
      });
    }
  });

type OpportunityDatesValues = z.infer<typeof opportunityDatesSchema>;

interface OpportunityDatesDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  opportunity: CrmOpportunityDetail;
}

/** Sửa ngày tạo / dự kiến chốt / ngày chốt của Opportunity ở mọi giai đoạn (PATCH `/dates`). */
export const OpportunityDatesDrawer = ({
  open,
  onOpenChange,
  opportunity,
}: OpportunityDatesDrawerProps) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const stage = normalizeCrmStage(opportunity.stage);
  const isClosed = stage === "CLOSED_WON" || stage === "CLOSED_LOST";

  const form = useForm<OpportunityDatesValues>({
    resolver: zodResolver(opportunityDatesSchema),
    defaultValues: { createdAt: "", expectedCloseDate: "", closedAt: "" },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      createdAt: toBusinessDate(opportunity.createdAt),
      expectedCloseDate: opportunity.expectedCloseDate?.slice(0, 10) ?? "",
      closedAt: opportunity.closedAt?.slice(0, 10) ?? "",
    });
  }, [form, open, opportunity.closedAt, opportunity.createdAt, opportunity.expectedCloseDate]);

  const { submitForm, isPending } = useFormAction<
    OpportunityDatesValues,
    CrmOpportunityDetail | null
  >({
    form,
    fieldMapping: {
      CreatedAt: "createdAt",
      ExpectedCloseDate: "expectedCloseDate",
      ClosedAt: "closedAt",
    },
    action: async (values) => {
      const currentExpected = opportunity.expectedCloseDate?.slice(0, 10) ?? "";
      const payload: CrmOpportunityDatesPayload = {
        ...(values.createdAt !== toBusinessDate(opportunity.createdAt) && {
          createdAt: values.createdAt,
        }),
        // `null` xoá ngày dự kiến chốt.
        ...((values.expectedCloseDate ?? "") !== currentExpected && {
          expectedCloseDate: values.expectedCloseDate || null,
        }),
        ...(isClosed &&
        values.closedAt &&
        values.closedAt !== (opportunity.closedAt?.slice(0, 10) ?? "")
          ? { closedAt: values.closedAt }
          : {}),
      };
      return crmService.updateOpportunityDates(opportunity.id, payload);
    },
    successMessage: t("opportunities.datesUpdateSuccess"),
    onSuccess: () => {
      void refreshCrmAfterDateChange(queryClient);
      onOpenChange(false);
    },
  });

  const formId = "crm-opty-dates-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("opportunities.datesTitle")}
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
            tooltip={tTip("crm.opportunityCreatedAt")}
            label={t("opportunities.fields.createdAtOpty")}
            required
            minDate={CRM_DATE_MIN}
            maxDate={CRM_DATE_MAX}
            helperText={t("opportunities.hints.createdAtSync")}
          />
          <DatePickerField
            name="expectedCloseDate"
            tooltip={tTip("crm.expectedCloseDate")}
            label={t("opportunities.fields.expectedCloseDate")}
            minDate={CRM_DATE_MIN}
            maxDate={CRM_DATE_MAX}
          />
          {isClosed && (
            <DatePickerField
              name="closedAt"
              tooltip={tTip("crm.opportunityClosedAt")}
              label={t("opportunities.fields.closedAt")}
              minDate={CRM_DATE_MIN}
              maxDate={CRM_DATE_MAX}
              helperText={t("opportunities.hints.closedAtSync")}
            />
          )}
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
