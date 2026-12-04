"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Sparkles, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import {
  AppButton,
  FormDrawer,
  InputField,
  SelectField,
  TextareaField,
  toast,
  useConfirm,
} from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  CRM_EDITABLE_LEAD_STATUSES,
  CRM_LEAD_PRIORITIES,
  CRM_LEAD_SOURCES,
} from "../constants/crm.constants";
import { buildRandomLeadForm } from "../crm.autofill";
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmLeadDetail, CrmLeadListItem } from "../types/crm.type";

const NONE_VALUE = "__none__";

const leadFormSchema = z.object({
  companyName: z.string().trim().min(1, "Vui lòng nhập tên công ty."),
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
  partnerId: z.string(),
  needDescription: z.string().trim().optional(),
  notes: z.string().trim().optional(),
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
  const isEdit = Boolean(lead);

  const { industries, owners, partners } = useCrmLookups({
    industries: open,
    owners: open,
    partners: open,
  });

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      source: "WEBSITE",
      priority: "MEDIUM",
      status: "NEW",
      industryId: NONE_VALUE,
      ownerUserId: NONE_VALUE,
      partnerId: NONE_VALUE,
      needDescription: "",
      notes: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    if (lead) {
      const editableStatus = lead.status === "CONVERTED" ? "QUALIFIED" : lead.status;
      form.reset({
        companyName: lead.companyName,
        contactName: lead.contactName ?? "",
        email: lead.email ?? "",
        phone: lead.phone ?? "",
        source: lead.source,
        priority: lead.priority,
        status: editableStatus,
        industryId: lead.industryId ? String(lead.industryId) : NONE_VALUE,
        ownerUserId: lead.ownerUserId ? String(lead.ownerUserId) : NONE_VALUE,
        partnerId: lead.partnerId ? String(lead.partnerId) : NONE_VALUE,
        needDescription: lead.needDescription ?? "",
        notes: lead.notes ?? "",
      });
    } else {
      form.reset({
        companyName: "",
        contactName: "",
        email: "",
        phone: "",
        source: "WEBSITE",
        priority: "MEDIUM",
        status: "NEW",
        industryId: NONE_VALUE,
        ownerUserId: NONE_VALUE,
        partnerId: NONE_VALUE,
        needDescription: "",
        notes: "",
      });
    }
  }, [form, lead, open]);

  const buildPayload = (values: LeadFormValues, allowDuplicate = false) => ({
    companyName: values.companyName.trim(),
    contactName: values.contactName?.trim() || null,
    email: values.email.trim() || null,
    phone: values.phone?.trim() || null,
    source: values.source,
    priority: values.priority,
    industryId: toOptionalNumber(values.industryId),
    ownerUserId: toOptionalNumber(values.ownerUserId),
    partnerId: toOptionalNumber(values.partnerId),
    needDescription: values.needDescription?.trim() || null,
    notes: values.notes?.trim() || null,
    allowDuplicate,
  });

  const invalidateAfterSave = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
  };

  const { submitForm, isPending } = useFormAction<LeadFormValues, CrmLeadDetail | null>({
    form,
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
    form.setValue("companyName", sample.companyName, { shouldValidate: true });
    form.setValue("contactName", sample.contactName);
    form.setValue("email", sample.email);
    form.setValue("phone", sample.phone);
    form.setValue("source", sample.source);
    form.setValue("priority", sample.priority);
    form.setValue("needDescription", sample.needDescription);
    form.setValue("notes", sample.notes);
  };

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
          {!isEdit && ENV.IS_LOCAL && (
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
          <InputField name="companyName" label={t("leads.fields.companyName")} required />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField name="contactName" label={t("leads.fields.contactName")} />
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
          {partners.length > 0 && (
            <SelectField
              name="partnerId"
              label={t("leads.fields.partner")}
              options={[
                { value: NONE_VALUE, label: t("common.noneOption") },
                ...partners.map((item) => ({
                  value: String(item.id),
                  label: item.sublabel ? `${item.label} (${item.sublabel})` : item.label,
                })),
              ]}
            />
          )}
          <TextareaField
            name="needDescription"
            label={t("leads.fields.needDescription")}
            rows={3}
          />
          <TextareaField name="notes" label={t("leads.fields.notes")} rows={2} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
