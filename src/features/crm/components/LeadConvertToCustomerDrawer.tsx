"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Building2, Sparkles } from "lucide-react";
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
} from "@/shared/components";
import { projectKeys } from "@/features/projects";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { CRM_OPPORTUNITY_TYPES, normalizeLeadNeedType } from "../constants/crm.constants";
import { buildRandomConvertToCustomerForm } from "../crm.autofill";
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type {
  CrmConvertLeadToCustomerResult,
  CrmLeadDetail,
  CrmLeadListItem,
} from "../types/crm.type";

const NONE_VALUE = "__none__";

const convertToCustomerSchema = z.object({
  customerName: z.string().trim().optional(),
  taxCode: z.string().trim().optional(),
  address: z.string().trim().optional(),
  opportunityName: z.string().trim().optional(),
  opportunityType: z.enum(["NEW_BUSINESS", "CROSS_SELL", "UPSELL"]),
  finalValue: z.string().trim().optional(),
  closedAt: z.string().optional(),
  partnerId: z.string(),
  projectId: z.string(),
  ownerUserId: z.string(),
  notes: z.string().trim().optional(),
});

type ConvertToCustomerValues = z.infer<typeof convertToCustomerSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

interface LeadConvertToCustomerDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead: CrmLeadListItem | CrmLeadDetail | null;
}

export const LeadConvertToCustomerDrawer = ({
  open,
  onOpenChange,
  lead,
}: LeadConvertToCustomerDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();

  const { owners, activeCustomers, projects } = useCrmLookups({
    owners: open,
    activeCustomers: open,
    projects: open,
  });

  const form = useForm<ConvertToCustomerValues>({
    resolver: zodResolver(convertToCustomerSchema),
    defaultValues: {
      customerName: "",
      taxCode: "",
      address: "",
      opportunityName: "",
      opportunityType: "NEW_BUSINESS",
      finalValue: "0",
      closedAt: "",
      partnerId: NONE_VALUE,
      projectId: NONE_VALUE,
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
      customerName: lead.companyName,
      taxCode: "",
      address: "",
      opportunityName:
        lead.name?.trim() || (needLabel ? `${lead.companyName} - ${needLabel}` : lead.companyName),
      opportunityType: "NEW_BUSINESS",
      finalValue: "0",
      closedAt: new Date().toISOString().slice(0, 10),
      partnerId: NONE_VALUE,
      projectId: NONE_VALUE,
      ownerUserId: lead.ownerUserId ? String(lead.ownerUserId) : NONE_VALUE,
      notes: lead.notes ?? "",
    });
  }, [form, lead, open, t]);

  const { submitForm, isPending } = useFormAction<
    ConvertToCustomerValues,
    CrmConvertLeadToCustomerResult
  >({
    form,
    action: async (values) => {
      if (!lead) {
        return {
          result: false,
          data: null as unknown as CrmConvertLeadToCustomerResult,
          message: "",
          statusCode: 400,
        };
      }
      const finalValueRaw = values.finalValue?.trim() ?? "";
      const finalValue = finalValueRaw === "" ? 0 : Number(finalValueRaw);
      return crmService.convertLeadToCustomer(lead.id, {
        customerName: values.customerName?.trim() || null,
        taxCode: values.taxCode?.trim() || null,
        address: values.address?.trim() || null,
        opportunityName: values.opportunityName?.trim() || null,
        opportunityType: values.opportunityType,
        finalValue: Number.isFinite(finalValue) && finalValue >= 0 ? finalValue : 0,
        closedAt: values.closedAt?.trim() || null,
        partnerId: toOptionalNumber(values.partnerId),
        projectId: toOptionalNumber(values.projectId),
        ownerUserId: toOptionalNumber(values.ownerUserId),
        notes: values.notes?.trim() || null,
      });
    },
    successMessage: t("leads.convertToCustomerSuccess"),
    onSuccess: (data) => {
      void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
      void queryClient.invalidateQueries({ queryKey: projectKeys.lookups() });
      onOpenChange(false);
      if (data?.partnerId) {
        router.push(PATHS.CRM.CUSTOMER_DETAIL(data.partnerId));
      }
    },
  });

  const formId = "crm-lead-convert-to-customer-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("leads.convertToCustomerTitle")}
      description={lead?.companyName}
      icon={<Building2 className="size-4" aria-hidden />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            onClick={() => {
              const sample = buildRandomConvertToCustomerForm();
              form.setValue("taxCode", sample.taxCode);
              form.setValue("address", sample.address);
              form.setValue("finalValue", sample.finalValue);
              form.setValue("closedAt", sample.closedAt);
              form.setValue("notes", sample.notes);
            }}
          >
            <Sparkles className="size-4" aria-hidden />
            {t("common.autofill")}
          </AppButton>
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {t("leads.convertToCustomerSubmit")}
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
            name="customerName"
            placeholder={tPh("customerName")}
            label={t("customers.fields.name")}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              name="taxCode"
              placeholder={tPh("taxCode")}
              label={t("customers.fields.taxCode")}
            />
            <DatePickerField name="closedAt" label={t("leads.fields.closedAt")} />
          </div>
          <InputField
            name="address"
            placeholder={tPh("address")}
            label={t("customers.fields.address")}
          />
          <InputField
            name="opportunityName"
            placeholder={tPh("opportunityName")}
            label={t("opportunities.fields.name")}
          />
          <SelectField
            name="opportunityType"
            tooltip={t("tooltips.opportunityType")}
            label={t("opportunities.fields.type")}
            options={CRM_OPPORTUNITY_TYPES.map((value) => ({
              value,
              label: t(`enums.opportunityType.${value}`),
            }))}
          />
          <MoneyField
            name="finalValue"
            tooltip={t("tooltips.finalValue")}
            placeholder={tPh("money")}
            label={t("leads.fields.finalValue")}
          />
          {activeCustomers.length > 0 && (
            <div className="space-y-1.5">
              <SelectField
                name="partnerId"
                label={t("leads.fields.partner")}
                searchable
                options={[
                  { value: NONE_VALUE, label: t("leads.placeholders.keepCurrentPartner") },
                  ...activeCustomers.map((item) => ({
                    value: String(item.id),
                    label: item.sublabel ? `${item.label} (${item.sublabel})` : item.label,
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
          {projects.length > 0 && (
            <SelectField
              name="projectId"
              label={t("leads.fields.project")}
              searchable
              options={[
                { value: NONE_VALUE, label: t("common.noneOption") },
                ...projects.map((item) => ({
                  value: String(item.id),
                  label: item.sublabel ? `${item.label} (${item.sublabel})` : item.label,
                })),
              ]}
            />
          )}
          {owners.length > 0 && (
            <SelectField
              name="ownerUserId"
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
