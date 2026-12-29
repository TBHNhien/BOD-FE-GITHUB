"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { BriefcaseBusiness, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  CRM_LEAD_NEED_TYPES,
  CRM_OPEN_STAGES,
  CRM_OPPORTUNITY_TYPES,
  CRM_STAGE_DEFAULT_PROBABILITY,
  normalizeCrmStage,
  normalizeLeadNeedType,
} from "../constants/crm.constants";
import { buildRandomOpportunityForm } from "../crm.autofill";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmLeadNeedType, CrmOpportunityDetail } from "../types/crm.type";

const NONE_VALUE = "__none__";

const opportunitySchema = z
  .object({
    name: z.string().trim().min(1, "validation.crm.enterTheOpportunityName"),
    opportunityType: z.enum(["NEW_BUSINESS", "CROSS_SELL", "UPSELL"]),
    stage: z.enum(["DISCOVERY", "PROPOSAL", "QUOTATION", "NEGOTIATION"]),
    needDescription: z.string(),
    expectedValue: z
      .string()
      .trim()
      .refine((v) => v !== "" && Number(v) >= 0, "validation.crm.invalidExpectedValue"),
    probability: z
      .number("validation.crm.probabilityMustBeFrom0To100")
      .int("validation.crm.probabilityMustBeAWholeNumber")
      .min(0, "validation.crm.probabilityMustBeFrom0To100")
      .max(100, "validation.crm.probabilityMustBeFrom0To100"),
    expectedCloseDate: z.string().optional(),
    partnerId: z.string(),
    ownerUserId: z.string(),
    notes: z.string().trim().optional(),
  })
  .superRefine((values, ctx) => {
    if (!values.partnerId || values.partnerId === NONE_VALUE) {
      ctx.addIssue({
        code: "custom",
        path: ["partnerId"],
        message: "validation.crm.selectACrmCustomer",
      });
    }
  });

const toOptionalNeedType = (value: string): CrmLeadNeedType | null => {
  if (!value || value === NONE_VALUE) return null;
  return normalizeLeadNeedType(value);
};

type OpportunityFormValues = z.infer<typeof opportunitySchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

interface OpportunityFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  opportunity?: CrmOpportunityDetail | null;
}

export const OpportunityFormDrawer = ({
  open,
  onOpenChange,
  opportunity,
}: OpportunityFormDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const isEdit = Boolean(opportunity);
  const canReadCustomers = can("CrmCustomer.ReadAll");

  const { owners } = useCrmLookups({ owners: open });
  const customersQuery = useQuery({
    ...crmQueries.customerPortfolio({
      isCustomer: true,
      page: 1,
      pageSize: 100,
      status: "ACTIVE",
    }),
    enabled: open && canReadCustomers,
  });
  const customers = customersQuery.data?.customers.items ?? [];

  const form = useForm<OpportunityFormValues>({
    resolver: zodResolver(opportunitySchema),
    defaultValues: {
      name: "",
      opportunityType: "NEW_BUSINESS",
      stage: "DISCOVERY",
      needDescription: NONE_VALUE,
      expectedValue: "0",
      probability: 20,
      expectedCloseDate: "",
      partnerId: NONE_VALUE,
      ownerUserId: NONE_VALUE,
      notes: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    if (opportunity) {
      const normalizedStage = normalizeCrmStage(opportunity.stage);
      const openStage =
        normalizedStage === "CLOSED_WON" || normalizedStage === "CLOSED_LOST"
          ? "NEGOTIATION"
          : normalizedStage;
      const normalizedNeed = normalizeLeadNeedType(opportunity.needDescription);
      form.reset({
        name: opportunity.name,
        opportunityType: opportunity.opportunityType,
        stage: openStage,
        needDescription: normalizedNeed ?? NONE_VALUE,
        expectedValue: String(opportunity.expectedValue ?? 0),
        probability: opportunity.probability ?? 20,
        expectedCloseDate: opportunity.expectedCloseDate?.slice(0, 10) ?? "",
        partnerId: opportunity.partnerId ? String(opportunity.partnerId) : NONE_VALUE,
        ownerUserId: opportunity.ownerUserId ? String(opportunity.ownerUserId) : NONE_VALUE,
        notes: opportunity.notes ?? "",
      });
    } else {
      form.reset({
        name: "",
        opportunityType: "NEW_BUSINESS",
        stage: "DISCOVERY",
        needDescription: NONE_VALUE,
        expectedValue: "0",
        probability: 20,
        expectedCloseDate: "",
        partnerId: NONE_VALUE,
        ownerUserId: NONE_VALUE,
        notes: "",
      });
    }
  }, [form, open, opportunity]);

  const { submitForm, isPending } = useFormAction<
    OpportunityFormValues,
    CrmOpportunityDetail | null
  >({
    form,
    action: async (values) => {
      const base = {
        name: values.name.trim(),
        opportunityType: values.opportunityType,
        needDescription: toOptionalNeedType(values.needDescription),
        expectedValue: Number(values.expectedValue) || 0,
        probability: values.probability,
        expectedCloseDate: values.expectedCloseDate?.trim() || null,
        partnerId: toOptionalNumber(values.partnerId),
        ownerUserId: toOptionalNumber(values.ownerUserId),
        notes: values.notes?.trim() || null,
      };
      if (isEdit && opportunity) {
        return crmService.updateOpportunity(opportunity.id, base);
      }
      return crmService.createOpportunity({ ...base, stage: values.stage });
    },
    successMessage: isEdit ? t("opportunities.updateSuccess") : t("opportunities.createSuccess"),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      onOpenChange(false);
    },
  });

  const handleAutofill = () => {
    const sample = buildRandomOpportunityForm();
    form.setValue("name", sample.name, { shouldValidate: true });
    form.setValue("needDescription", sample.needDescription);
    form.setValue("expectedValue", sample.expectedValue);
    form.setValue("probability", sample.probability);
    form.setValue("expectedCloseDate", sample.expectedCloseDate);
    form.setValue("notes", sample.notes);
  };

  const formId = isEdit ? "crm-opty-edit-form" : "crm-opty-create-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("opportunities.editTitle") : t("opportunities.createTitle")}
      description={isEdit ? undefined : t("opportunities.createDescription")}
      icon={<BriefcaseBusiness className="size-4" aria-hidden />}
      footer={
        <>
          {!isEdit && (
            <AppButton type="button" variant="outline" onClick={handleAutofill}>
              <Sparkles className="size-4" aria-hidden />
              {t("common.autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {isEdit ? tCommon("save") : tCommon("create")}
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
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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
            <SelectField
              name="needDescription"
              tooltip={t("tooltips.needDescription")}
              label={t("leads.fields.needDescription")}
              options={[
                { value: NONE_VALUE, label: t("common.noneOption") },
                ...CRM_LEAD_NEED_TYPES.map((value) => ({
                  value,
                  label: t(`enums.leadNeed.${value}`),
                })),
              ]}
            />
            {!isEdit && (
              <SelectField
                name="stage"
                tooltip={t("tooltips.stage")}
                label={t("opportunities.fields.stage")}
                required
                // Giống kéo thẻ trên Pipeline: đổi giai đoạn thì gán xác suất mặc định, người dùng vẫn sửa tay được.
                onValueChange={(value) =>
                  form.setValue(
                    "probability",
                    CRM_STAGE_DEFAULT_PROBABILITY[value as (typeof CRM_OPEN_STAGES)[number]],
                  )
                }
                options={CRM_OPEN_STAGES.map((value) => ({
                  value,
                  label: t(`enums.stage.${value}`),
                }))}
              />
            )}
          </div>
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
          {canReadCustomers ? (
            <SelectField
              name="partnerId"
              tooltip={t("tooltips.oppPartner")}
              label={t("leads.fields.partner")}
              searchable
              required
              options={[
                { value: NONE_VALUE, label: t("leads.placeholders.partner") },
                ...(opportunity?.partnerId &&
                !customers.some((item) => item.id === opportunity.partnerId)
                  ? [
                      {
                        value: String(opportunity.partnerId),
                        label: t("leads.partnerRetired", {
                          name:
                            opportunity.partnerName ??
                            opportunity.leadCompanyName ??
                            String(opportunity.partnerId),
                        }),
                      },
                    ]
                  : []),
                ...customers.map((item) => ({
                  value: String(item.id),
                  label: item.name,
                })),
              ]}
            />
          ) : (
            <p className="text-muted-foreground text-xs">{t("leads.hints.partnerNoAccess")}</p>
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
