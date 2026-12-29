"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { TrendingUp } from "lucide-react";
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
import { useFormAction } from "@/shared/hooks/use-form-action";
import { CRM_CROSS_SELL_TYPES } from "../constants/crm.constants";
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";

const NONE_VALUE = "__none__";

const crossSellSchema = z.object({
  name: z.string().trim().min(1, "validation.crm.enterTheOpportunityName"),
  opportunityType: z.enum(["CROSS_SELL", "UPSELL"]),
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
  ownerUserId: z.string(),
  notes: z.string().trim().optional(),
});

type CrossSellValues = z.infer<typeof crossSellSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

interface CrossSellDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customerId: number;
  customerName: string;
}

export const CrossSellDrawer = ({
  open,
  onOpenChange,
  customerId,
  customerName,
}: CrossSellDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();

  const { owners } = useCrmLookups({ owners: open });

  const form = useForm<CrossSellValues>({
    resolver: zodResolver(crossSellSchema),
    defaultValues: {
      name: "",
      opportunityType: "CROSS_SELL",
      expectedValue: "0",
      probability: 40,
      expectedCloseDate: "",
      ownerUserId: NONE_VALUE,
      notes: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    form.reset({
      name: `${customerName} - `,
      opportunityType: "CROSS_SELL",
      expectedValue: "0",
      probability: 40,
      expectedCloseDate: "",
      ownerUserId: NONE_VALUE,
      notes: "",
    });
  }, [customerName, form, open]);

  const { submitForm, isPending } = useFormAction<
    CrossSellValues,
    { id?: number; opportunityId?: number } | null
  >({
    form,
    action: (values) =>
      crmService.createCrossSell(customerId, {
        name: values.name.trim(),
        opportunityType: values.opportunityType,
        expectedValue: Number(values.expectedValue) || 0,
        probability: values.probability,
        expectedCloseDate: values.expectedCloseDate?.trim() || null,
        ownerUserId: toOptionalNumber(values.ownerUserId),
        notes: values.notes?.trim() || null,
      }),
    successMessage: t("customers.crossSellSuccess"),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: crmKeys.customer360(customerId) });
      void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
      void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
      onOpenChange(false);
    },
  });

  const formId = "crm-cross-sell-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("customers.crossSellTitle")}
      description={customerName}
      icon={<TrendingUp className="size-4" aria-hidden />}
      footer={
        <>
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {tCommon("create")}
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
          <SelectField
            name="opportunityType"
            tooltip={t("tooltips.opportunityType")}
            label={t("opportunities.fields.type")}
            required
            options={CRM_CROSS_SELL_TYPES.map((value) => ({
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
