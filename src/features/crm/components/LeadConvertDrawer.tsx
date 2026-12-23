"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowRightLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  SelectField,
  TextareaField,
  toast,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { toBusinessDate } from "@/shared/utils/date.utils";
import { CRM_OPPORTUNITY_TYPES, normalizeLeadNeedType } from "../constants/crm.constants";
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import { CRM_DATE_MAX, CRM_DATE_MIN } from "./crm-ui";
import type { CrmLeadConvertResult, CrmLeadDetail, CrmLeadListItem } from "../types/crm.type";

const NONE_VALUE = "__none__";

const convertSchema = z.object({
  opportunityName: z.string().trim().optional(),
  opportunityType: z.enum(["NEW_BUSINESS", "CROSS_SELL", "UPSELL"]),
  expectedValue: z
    .string()
    .trim()
    .refine((v) => v !== "" && Number(v) >= 0, "Vui lòng nhập giá trị dự kiến hợp lệ."),
  probability: z
    .number("Xác suất phải từ 0 đến 100%.")
    .int("Xác suất phải là số nguyên.")
    .min(0, "Xác suất phải từ 0 đến 100%.")
    .max(100, "Xác suất phải từ 0 đến 100%."),
  expectedCloseDate: z.string().optional(),
  convertedAt: z.string().optional(),
  partnerId: z.string(),
  ownerUserId: z.string(),
  notes: z.string().trim().optional(),
});

type ConvertValues = z.infer<typeof convertSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

interface LeadConvertDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: CrmLeadListItem | CrmLeadDetail | null;
}

export const LeadConvertDrawer = ({ open, onOpenChange, lead }: LeadConvertDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const router = useRouter();
  const queryClient = useQueryClient();

  const { owners, activeCustomers } = useCrmLookups({
    owners: open,
    activeCustomers: open,
  });

  const form = useForm<ConvertValues>({
    resolver: zodResolver(convertSchema),
    defaultValues: {
      opportunityName: "",
      opportunityType: "NEW_BUSINESS",
      expectedValue: "0",
      probability: 20,
      expectedCloseDate: "",
      convertedAt: "",
      partnerId: NONE_VALUE,
      ownerUserId: NONE_VALUE,
      notes: "",
    },
  });

  useEffect(() => {
    if (!open || !lead) return;
    const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
    const needLabel =
      lead.needDescriptionLabel || (normalizedNeed ? t(`enums.leadNeed.${normalizedNeed}`) : null);
    form.reset({
      opportunityName:
        lead.name?.trim() || (needLabel ? `${lead.companyName} - ${needLabel}` : lead.companyName),
      opportunityType: "NEW_BUSINESS",
      expectedValue: "0",
      probability: 20,
      expectedCloseDate: "",
      convertedAt: "",
      partnerId: NONE_VALUE,
      ownerUserId: lead.ownerUserId ? String(lead.ownerUserId) : NONE_VALUE,
      notes: lead.notes ?? "",
    });
  }, [form, lead, open, t]);

  const { submitForm, isPending } = useFormAction<ConvertValues, CrmLeadConvertResult>({
    form,
    showSuccess: false,
    action: async (values) => {
      if (!lead) {
        return {
          result: false,
          data: null as unknown as CrmLeadConvertResult,
          message: "",
          statusCode: 400,
        };
      }
      return crmService.convertLead(lead.id, {
        opportunityName: values.opportunityName?.trim() || null,
        opportunityType: values.opportunityType,
        expectedValue: Number(values.expectedValue) || 0,
        probability: values.probability,
        expectedCloseDate: values.expectedCloseDate?.trim() || null,
        convertedAt: values.convertedAt?.trim() || null,
        partnerId: toOptionalNumber(values.partnerId),
        ownerUserId: toOptionalNumber(values.ownerUserId),
        notes: values.notes?.trim() || null,
      });
    },
    onSuccess: (data) => {
      toast.success(
        data?.partnerActivated ? t("leads.convertSuccessActivated") : t("leads.convertSuccess"),
      );
      void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
      onOpenChange(false);
      if (data?.opportunityId) {
        router.push(PATHS.OPPORTUNITIES.DETAIL(data.opportunityId));
      }
    },
  });

  const formId = "crm-lead-convert-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("leads.convertTitle")}
      description={lead?.companyName}
      icon={<ArrowRightLeft className="size-4" aria-hidden />}
      footer={
        <>
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {t("leads.convertSubmit")}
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
            name="opportunityName"
            placeholder={tPh("opportunityName")}
            label={t("opportunities.fields.name")}
          />
          <SelectField
            name="opportunityType"
            tooltip={t("tooltips.opportunityType")}
            label={t("opportunities.fields.type")}
            required
            options={CRM_OPPORTUNITY_TYPES.map((value) => ({
              value,
              label: t(`enums.opportunityType.${value}`),
            }))}
          />
          <MoneyField
            name="expectedValue"
            tooltip={t("tooltips.expectedValue")}
            placeholder={tPh("money")}
            label={t("opportunities.fields.expectedValue")}
            required
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              name="probability"
              tooltip={t("tooltips.probability")}
              placeholder={tPh("probability")}
              label={t("opportunities.fields.probability")}
              type="number"
              required
            />
            <DatePickerField
              name="expectedCloseDate"
              tooltip={tTip("crm.expectedCloseDate")}
              label={t("opportunities.fields.expectedCloseDate")}
            />
          </div>
          <DatePickerField
            name="convertedAt"
            tooltip={tTip("crm.leadConvertedAt")}
            label={t("leads.fields.convertedAt")}
            minDate={lead ? toBusinessDate(lead.createdAt) : CRM_DATE_MIN}
            maxDate={CRM_DATE_MAX}
          />
          {activeCustomers.length > 0 && (
            <div className="space-y-1.5">
              <SelectField
                name="partnerId"
                tooltip={t("tooltips.convertPartner")}
                label={t("leads.fields.partner")}
                searchable
                options={[
                  { value: NONE_VALUE, label: t("leads.placeholders.keepCurrentPartner") },
                  ...activeCustomers.map((item) => ({
                    value: String(item.id),
                    label: item.label,
                  })),
                ]}
              />
              {Boolean(lead?.partnerName) && (
                <p className="text-muted-foreground text-xs">
                  {t("leads.hints.convertKeepPartner", { name: lead!.partnerName! })}
                </p>
              )}
            </div>
          )}
          {owners.length > 0 && (
            <SelectField
              name="ownerUserId"
              tooltip={t("tooltips.owner")}
              label={t("leads.fields.owner")}
              searchable
              options={[
                { value: NONE_VALUE, label: t("common.selfDefaultOption") },
                ...owners.map((item) => ({ value: String(item.id), label: item.label })),
              ]}
            />
          )}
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
