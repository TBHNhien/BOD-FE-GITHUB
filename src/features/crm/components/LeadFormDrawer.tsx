"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Sparkles, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  FormDrawer,
  InputField,
  SelectField,
  TextareaField,
  toast,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  CRM_EDITABLE_LEAD_STATUSES,
  CRM_LEAD_PRIORITIES,
  CRM_LEAD_SOURCES,
} from "../constants/crm.constants";
import { buildRandomLeadForm } from "../crm.autofill";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmLeadDetail, CrmLeadListItem } from "../types/crm.type";

const NONE_VALUE = "__none__";

const leadFormSchema = z
  .object({
    partnerId: z.string(),
    companyName: z.string().trim().optional(),
    contactName: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Email không hợp lệ."),
    phone: z.string().trim().optional(),
    source: z.enum(["WEBSITE", "MANUAL", "IMPORT", "OCR", "REFERRAL", "EVENT", "OTHER"]),
    priority: z.enum(["HIGH", "MEDIUM", "LOW"]),
    status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "DISQUALIFIED"]),
    industryId: z.string(),
    ownerUserId: z.string(),
    needDescription: z.string().trim().optional(),
    notes: z.string().trim().optional(),
  })
  .superRefine((values, ctx) => {
    if (!values.partnerId || values.partnerId === NONE_VALUE) {
      ctx.addIssue({
        code: "custom",
        path: ["partnerId"],
        message: "Vui lòng chọn khách hàng CRM.",
      });
    }
  });

type LeadFormValues = z.infer<typeof leadFormSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

interface LeadFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead?: CrmLeadListItem | CrmLeadDetail | null;
  onSaved?: () => void;
}

export const LeadFormDrawer = ({ open, onOpenChange, lead, onSaved }: LeadFormDrawerProps) => {
  const t = useTranslations("crm");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const { can } = usePermissions();
  const isEdit = Boolean(lead);
  const canReadCustomers = can("CrmCustomer.ReadAll");

  const { industries, owners } = useCrmLookups({
    industries: open,
    owners: open,
  });
  const customersQuery = useQuery({
    ...crmQueries.customerPortfolio({
      isCustomer: true,
      page: 1,
      pageSize: 200,
      status: "ACTIVE",
    }),
    enabled: open && canReadCustomers,
  });

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      partnerId: NONE_VALUE,
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      source: "MANUAL",
      priority: "MEDIUM",
      status: "NEW",
      industryId: NONE_VALUE,
      ownerUserId: NONE_VALUE,
      needDescription: "",
      notes: "",
    },
  });

  const selectedPartnerId = useWatch({ control: form.control, name: "partnerId" });
  const customers = customersQuery.data?.customers.items ?? [];
  const selectedCustomer = customers.find((item) => String(item.id) === selectedPartnerId);

  useEffect(() => {
    if (!open) return;
    if (lead) {
      const editableStatus = lead.status === "CONVERTED" ? "QUALIFIED" : lead.status;
      form.reset({
        partnerId: lead.partnerId ? String(lead.partnerId) : NONE_VALUE,
        companyName: lead.companyName ?? "",
        contactName: lead.contactName ?? "",
        email: lead.email ?? "",
        phone: lead.phone ?? "",
        source: lead.source,
        priority: lead.priority,
        status: editableStatus,
        industryId: lead.industryId ? String(lead.industryId) : NONE_VALUE,
        ownerUserId: lead.ownerUserId ? String(lead.ownerUserId) : NONE_VALUE,
        needDescription: lead.needDescription ?? "",
        notes: lead.notes ?? "",
      });
      return;
    }
    form.reset({
      partnerId: NONE_VALUE,
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      source: "MANUAL",
      priority: "MEDIUM",
      status: "NEW",
      industryId: NONE_VALUE,
      ownerUserId: NONE_VALUE,
      needDescription: "",
      notes: "",
    });
  }, [form, lead, open]);

  const buildPayload = (values: LeadFormValues, allowDuplicate = false) => {
    const partnerId = toOptionalNumber(values.partnerId);
    if (partnerId == null) {
      throw new Error("partnerId required");
    }
    return {
      partnerId,
      companyName: values.companyName?.trim() || null,
      contactName: values.contactName?.trim() || null,
      email: values.email.trim() || null,
      phone: values.phone?.trim() || null,
      source: values.source,
      priority: values.priority,
      industryId: toOptionalNumber(values.industryId),
      ownerUserId: toOptionalNumber(values.ownerUserId),
      needDescription: values.needDescription?.trim() || null,
      notes: values.notes?.trim() || null,
      allowDuplicate,
    };
  };

  const invalidateAfterSave = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
  };

  const { submitForm, isPending } = useFormAction<LeadFormValues, CrmLeadDetail | null>({
    form,
    fieldMapping: {
      PartnerId: "partnerId",
      partnerId: "partnerId",
      CompanyName: "companyName",
    },
    action: async (values) => {
      if (isEdit && lead) {
        return crmService.updateLead(lead.id, {
          ...buildPayload(values),
          status: values.status,
        });
      }
      const res = await crmService.createLead(buildPayload(values, false));
      if (!res.result && res.statusCode === 409) {
        confirmDestructive({
          title: t("leads.duplicateTitle"),
          description: res.message || t("leads.duplicateDescription"),
          confirmText: t("leads.duplicateConfirm"),
          cancelText: tCommon("cancel"),
          onConfirm: async () => {
            const retry = await crmService.createLead(buildPayload(values, true));
            if (retry.result) {
              toast.success(t("leads.createSuccess"));
              invalidateAfterSave();
              onOpenChange(false);
              onSaved?.();
            } else {
              toast.error(retry.message || tCommon("errorDescription"));
            }
          },
        });
      }
      return res;
    },
    successMessage: isEdit ? t("leads.updateSuccess") : t("leads.createSuccess"),
    onSuccess: () => {
      invalidateAfterSave();
      onOpenChange(false);
      onSaved?.();
    },
  });

  const handleAutofill = () => {
    const sample = buildRandomLeadForm();
    const firstCustomer = customers[0];
    form.setValue("partnerId", firstCustomer ? String(firstCustomer.id) : NONE_VALUE, {
      shouldValidate: true,
    });
    form.setValue("companyName", "");
    form.setValue("contactName", sample.contactName);
    form.setValue("email", sample.email);
    form.setValue("phone", sample.phone);
    form.setValue("source", sample.source);
    form.setValue("priority", sample.priority);
    form.setValue("needDescription", sample.needDescription);
    form.setValue("notes", sample.notes);
  };

  const partnerOptions = (() => {
    const options = [
      { value: NONE_VALUE, label: t("leads.placeholders.partner") },
      ...customers.map((item) => ({
        value: String(item.id),
        label: `${item.name} (${item.code})`,
      })),
    ];
    if (lead?.partnerId != null && !customers.some((item) => item.id === lead.partnerId)) {
      const name = lead.partnerName ?? lead.companyName ?? String(lead.partnerId);
      options.splice(1, 0, {
        value: String(lead.partnerId),
        label: t("leads.partnerRetired", { name }),
      });
    }
    return options;
  })();

  const formId = isEdit ? "crm-lead-edit-form" : "crm-lead-create-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("leads.editTitle") : t("leads.createTitle")}
      description={isEdit ? lead?.code : t("leads.createDescription")}
      icon={<UserPlus className="size-4" aria-hidden />}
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
          {canReadCustomers ? (
            <div className="space-y-1.5">
              <SelectField
                name="partnerId"
                label={t("leads.fields.partner")}
                required
                options={partnerOptions}
              />
              <p className="text-muted-foreground text-xs">
                {selectedCustomer
                  ? t("leads.hints.partnerSelected", { name: selectedCustomer.name })
                  : t("leads.hints.partnerRequired")}
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground text-xs">{t("leads.hints.partnerNoAccess")}</p>
          )}
          <div className="space-y-1.5">
            <TextareaField
              name="needDescription"
              label={t("leads.fields.needDescription")}
              rows={3}
            />
            <p className="text-muted-foreground text-xs">{t("leads.hints.needDescription")}</p>
          </div>
          <InputField
            name="companyName"
            label={t("leads.fields.companyName")}
            helperText={t("leads.hints.inheritFromCustomer")}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField
              name="contactName"
              label={t("leads.fields.contactName")}
              helperText={t("leads.hints.inheritFromCustomer")}
            />
            <InputField name="phone" label={t("leads.fields.phone")} />
          </div>
          <InputField name="email" label={t("leads.fields.email")} type="email" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField
              name="source"
              label={t("leads.fields.source")}
              required
              options={CRM_LEAD_SOURCES.map((value) => ({
                value,
                label: t(`enums.leadSource.${value}`),
              }))}
            />
            <SelectField
              name="priority"
              label={t("leads.fields.priority")}
              required
              options={CRM_LEAD_PRIORITIES.map((value) => ({
                value,
                label: t(`enums.priority.${value}`),
              }))}
            />
          </div>
          {isEdit && (
            <SelectField
              name="status"
              label={t("leads.fields.status")}
              required
              options={CRM_EDITABLE_LEAD_STATUSES.map((value) => ({
                value,
                label: t(`enums.leadStatus.${value}`),
              }))}
            />
          )}
          {industries.length > 0 && (
            <SelectField
              name="industryId"
              label={t("leads.fields.industry")}
              options={[
                { value: NONE_VALUE, label: t("common.noneOption") },
                ...industries.map((item) => ({ value: String(item.id), label: item.label })),
              ]}
            />
          )}
          {owners.length > 0 && (
            <SelectField
              name="ownerUserId"
              label={t("leads.fields.owner")}
              options={[
                { value: NONE_VALUE, label: t("common.selfDefaultOption") },
                ...owners.map((item) => ({ value: String(item.id), label: item.label })),
              ]}
            />
          )}
          <TextareaField name="notes" label={t("leads.fields.notes")} rows={2} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
