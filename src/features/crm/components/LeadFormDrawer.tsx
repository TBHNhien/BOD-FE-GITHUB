"use client";

import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Sparkles, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import {
  CompanyContactsSection,
  ContactDraftFields,
  contactDraftSchema,
  newContactDraft,
  isContactDraftFilled,
  createCompanyContact,
  updateCompanyContact,
  getCompanyContacts,
} from "@/features/partners";
import { handleApiResponse, unwrapApiResult } from "@/shared/api/handle-api";
import { ENV } from "@/shared/config/env";
import {
  contactSaveFailure,
  saveContactDrafts,
  type ContactSaveCheckpoint,
} from "../utils/contact-draft-save";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  FieldLabel,
  ErrorState,
  DatePickerField,
  FormDrawer,
  InputField,
  MultiSelectField,
  SelectField,
  StatusBadge,
  TextareaField,
  toast,
  useConfirm,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  CRM_EDITABLE_LEAD_STATUSES,
  CRM_LEAD_NEED_TYPES,
  CRM_LEAD_PRIORITIES,
  CRM_LEAD_SOURCES,
  normalizeLeadNeedType,
} from "../constants/crm.constants";
import { buildRandomLeadForm } from "../crm.autofill";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import { CRM_DATE_MAX, CRM_DATE_MIN } from "./crm-ui";
import type {
  CrmCustomer360Data,
  CrmLeadCreatedResult,
  CrmLeadDetail,
  CrmLeadListItem,
  CrmLeadNeedType,
} from "../types/crm.type";

import { toCustomerRepresentativeUpdate } from "../utils/customer-representative";

const NONE_VALUE = "__none__";

const leadFormSchema = z
  .object({
    contacts: z.array(contactDraftSchema),
    representativeName: z
      .string()
      .trim()
      .max(200, "validation.crm.representativeNameMustBeAtMost200"),
    name: z.string().trim().max(250, "validation.crm.leadNameMustBeAtMost250").optional(),
    partnerId: z.string(),
    provinceId: z.string(),
    companyName: z.string().trim().optional(),
    contactName: z.string().trim().optional(),
    email: z
      .string()
      .trim()
      .refine(
        (v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
        "validation.crm.invalidEmail",
      ),
    phone: z.string().trim().optional(),
    source: z.enum(["WEBSITE", "MANUAL", "IMPORT", "OCR", "REFERRAL", "EVENT", "OTHER"]),
    priority: z.enum(["HIGH", "MEDIUM", "LOW"]),
    status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "DISQUALIFIED"]),
    industryIds: z.array(z.number()),
    ownerUserId: z.string(),
    needDescription: z.string(),
    notes: z.string().trim().optional(),
    createdAt: z.string().optional(),
  })
  .superRefine((values, ctx) => {
    const isNewCustomer = !values.partnerId || values.partnerId === NONE_VALUE;
    const isDigitalTransformationWithProvince =
      values.needDescription === "DIGITAL_TRANSFORMATION" &&
      Boolean(values.provinceId) &&
      values.provinceId !== NONE_VALUE;

    if (isNewCustomer && !isDigitalTransformationWithProvince && !values.companyName?.trim()) {
      ctx.addIssue({
        code: "custom",
        path: ["companyName"],
        message: "validation.crm.enterTheCompanyNameForTheNew",
      });
    }
  });

type LeadFormValues = z.infer<typeof leadFormSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const toOptionalNeedType = (value: string): CrmLeadNeedType | null => {
  if (!value || value === NONE_VALUE) return null;
  return normalizeLeadNeedType(value);
};

interface LeadFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lead?: CrmLeadListItem | CrmLeadDetail | null;
  onSaved?: () => void;
}

export const LeadFormDrawer = ({ open, onOpenChange, lead, onSaved }: LeadFormDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const { confirmDestructive } = useConfirm();
  const { can } = usePermissions();
  const isEdit = Boolean(lead);
  const initializedLeadId = useRef<number | null>(null);
  const canCreateContactDirectory = !isEdit && can("CrmCustomer.Read") && can("CrmCustomer.Update");
  const creation = useRef<{
    record: CrmLeadCreatedResult | null;
    checkpoint: ContactSaveCheckpoint;
    representativeSaved: boolean;
  }>({ record: null, checkpoint: { saved: new Map() }, representativeSaved: false });
  const [createdLead, setCreatedLead] = useState<CrmLeadCreatedResult | null>(null);
  const [savedContactIds, setSavedContactIds] = useState<string[]>([]);
  const [autoContactDraftId, setAutoContactDraftId] = useState<string>();
  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      creation.current = {
        record: null,
        checkpoint: { saved: new Map() },
        representativeSaved: false,
      };
      setCreatedLead(null);
      setAutoContactDraftId(undefined);
      setSavedContactIds([]);
    }
    onOpenChange(nextOpen);
  };
  const canReadPartners = can("Partner.ReadAll");

  const { industries, owners, activeCustomers } = useCrmLookups({
    industries: open,
    owners: open,
    activeCustomers: open,
  });

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      contacts: [newContactDraft()],
      representativeName: "",
      name: "",
      partnerId: NONE_VALUE,
      provinceId: NONE_VALUE,
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      source: "MANUAL",
      priority: "MEDIUM",
      status: "NEW",
      industryIds: [],
      ownerUserId: NONE_VALUE,
      needDescription: NONE_VALUE,
      notes: "",
      createdAt: "",
    },
  });

  const selectedPartnerId = useWatch({ control: form.control, name: "partnerId" });
  const selectedNeed = useWatch({ control: form.control, name: "needDescription" });
  const selectedProvinceId = useWatch({ control: form.control, name: "provinceId" });

  const isNewCustomer = !selectedPartnerId || selectedPartnerId === NONE_VALUE;
  const showProvincePicker = !isEdit && isNewCustomer && selectedNeed === "DIGITAL_TRANSFORMATION";
  const hasProvinceSelected = showProvincePicker && selectedProvinceId !== NONE_VALUE;
  const selectedCustomer = activeCustomers.find((item) => String(item.id) === selectedPartnerId);
  const companyQuery = useQuery({
    ...crmQueries.customer360(selectedPartnerId),
    enabled: open && !isNewCustomer && can("CrmCustomer.Read"),
  });

  const provincesQuery = useQuery({
    ...dxRevenueQueries.provinces(),
    enabled: open && showProvincePicker,
  });
  const provinces = provincesQuery.data ?? [];

  useEffect(() => {
    if (!open) {
      initializedLeadId.current = null;
      creation.current = {
        record: null,
        checkpoint: { saved: new Map() },
        representativeSaved: false,
      };
      return;
    }
    if (lead) {
      // Lưu danh bạ làm mới Lead; giữ các ô Lead đang sửa trong cùng phiên drawer.
      if (initializedLeadId.current === lead.id) return;
      initializedLeadId.current = lead.id;
      const editableStatus = lead.status === "CONVERTED" ? "QUALIFIED" : lead.status;
      const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
      form.reset({
        contacts: [],
        representativeName: "",
        name: lead.name ?? "",
        partnerId: lead.partnerId ? String(lead.partnerId) : NONE_VALUE,
        provinceId: NONE_VALUE,
        companyName: lead.companyName ?? "",
        contactName: lead.contactName ?? "",
        email: lead.email ?? "",
        phone: lead.phone ?? "",
        source: lead.source,
        priority: lead.priority,
        status: editableStatus,
        industryIds: lead.industryIds ?? (lead.industryId ? [lead.industryId] : []),
        ownerUserId: lead.ownerUserId ? String(lead.ownerUserId) : NONE_VALUE,
        needDescription: normalizedNeed ?? NONE_VALUE,
        notes: lead.notes ?? "",
        createdAt: "",
      });
      return;
    }
    form.reset({
      contacts: [newContactDraft()],
      representativeName: "",
      name: "",
      partnerId: NONE_VALUE,
      provinceId: NONE_VALUE,
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      source: "MANUAL",
      priority: "MEDIUM",
      status: "NEW",
      industryIds: [],
      ownerUserId: NONE_VALUE,
      needDescription: NONE_VALUE,
      notes: "",
      createdAt: "",
    });
  }, [form, lead, open]);

  const handlePartnerChange = async (value: string) => {
    if (value === selectedPartnerId) return;
    // Quay về khách đang gắn trên Lead → trả lại thông tin đã lưu của Lead.
    const isLeadPartner = value === NONE_VALUE || value === String(lead?.partnerId);
    const fill = (source?: CrmLeadListItem | CrmLeadDetail | CrmCustomer360Data | null) => {
      const companyName = source && "companyName" in source ? source.companyName : source?.name;
      form.setValue("companyName", companyName ?? "");
      form.setValue("representativeName", "");
      form.setValue(
        "contactName",
        source && "contactName" in source ? (source.contactName ?? "") : "",
      );
      form.setValue("phone", source?.phone ?? "");
      form.setValue("email", source?.email ?? "");
      form.setValue(
        "industryIds",
        source?.industryIds ?? (source?.industryId ? [source.industryId] : []),
      );
      form.setValue("ownerUserId", source?.ownerUserId ? String(source.ownerUserId) : NONE_VALUE);
      form.clearErrors(["companyName", "contactName", "phone", "email"]);
    };

    // Xoá ngay thông tin khách trước đó để không lưu nhầm sang khách vừa chọn.
    fill(isLeadPartner ? lead : null);
    if (isLeadPartner || !can("CrmCustomer.Read")) return;

    // Tải lỗi thì để trống: BE vẫn tự lấy thông tin từ hồ sơ khách hàng.
    const customer = await queryClient.fetchQuery(crmQueries.customer360(value)).catch(() => null);
    if (customer && form.getValues("partnerId") === value) fill(customer);
  };

  const buildCreatePayload = (values: LeadFormValues, allowDuplicate = false) => {
    const partnerId = toOptionalNumber(values.partnerId);
    const needDescription = toOptionalNeedType(values.needDescription);
    const provinceId =
      partnerId == null && needDescription === "DIGITAL_TRANSFORMATION"
        ? toOptionalNumber(values.provinceId)
        : null;

    const firstContact = canCreateContactDirectory
      ? values.contacts.find(isContactDraftFilled)
      : null;
    return {
      name: values.name?.trim() || null,
      partnerId,
      provinceId,
      companyName: values.companyName?.trim() || "",
      contactName: canCreateContactDirectory
        ? firstContact?.name.trim() || null
        : values.contactName?.trim() || null,
      email: canCreateContactDirectory
        ? firstContact?.email.trim() || null
        : values.email.trim() || null,
      phone: canCreateContactDirectory
        ? firstContact?.phone.trim() || null
        : values.phone?.trim() || null,
      source: values.source,
      priority: values.priority,
      // Không chọn → bỏ trường để BE kế thừa lĩnh vực từ khách cũ (gửi [] sẽ xóa hết).
      industryIds: values.industryIds.length > 0 ? values.industryIds : undefined,
      ownerUserId: toOptionalNumber(values.ownerUserId),
      needDescription,
      notes: values.notes?.trim() || null,
      createdAt: values.createdAt || null,
      allowDuplicate,
    };
  };

  const buildUpdatePayload = (values: LeadFormValues) => ({
    name: values.name?.trim() || null,
    partnerId: toOptionalNumber(values.partnerId),
    companyName: values.companyName?.trim() || "",
    contactName: values.contactName?.trim() || null,
    email: values.email.trim() || null,
    phone: values.phone?.trim() || null,
    source: values.source,
    priority: values.priority,
    status: values.status,
    // Sửa luôn gửi đúng danh sách đang chọn (kể cả [] để xóa hết).
    industryIds: values.industryIds,
    ownerUserId: toOptionalNumber(values.ownerUserId),
    needDescription: toOptionalNeedType(values.needDescription),
    notes: values.notes?.trim() || null,
  });

  const invalidateAfterSave = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.leadsRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
  };

  const finishCreation = async (record: CrmLeadCreatedResult, values: LeadFormValues) => {
    if (!creation.current.record) {
      creation.current.record = record;
      const first = values.contacts.find(isContactDraftFilled);
      if (canCreateContactDirectory && record.partnerCreated && first)
        creation.current.checkpoint.autoContact = { draft: { ...first } };
      if (canCreateContactDirectory && record.partnerCreated && first)
        setAutoContactDraftId(first.clientId);
      setCreatedLead(record);
      invalidateAfterSave();
    }
    if (
      values.representativeName.trim() &&
      record.partnerCreated &&
      !creation.current.representativeSaved
    ) {
      if (!record.partnerId) throw new Error(t("createFlow.missingId"));
      const company = unwrapApiResult(await crmService.getCustomer360(record.partnerId));
      const saved = await crmService.updateCustomer(
        record.partnerId,
        toCustomerRepresentativeUpdate(company, values.representativeName),
      );
      if (!saved.result) return { ...saved, data: null };
      creation.current.representativeSaved = true;
      void queryClient.invalidateQueries({ queryKey: ["partners"] });
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
      invalidateAfterSave();
    }
    if (canCreateContactDirectory && values.contacts.some(isContactDraftFilled)) {
      const companyId = record.partnerId;
      if (!companyId) throw new Error(t("createFlow.missingId"));
      try {
        await saveContactDrafts(
          values.contacts,
          creation.current.checkpoint,
          {
            list: async () => unwrapApiResult(await getCompanyContacts("customer", companyId)),
            create: async (payload) =>
              unwrapApiResult(await createCompanyContact("customer", companyId, payload)),
            update: async (id, payload) =>
              unwrapApiResult(await updateCompanyContact("customer", companyId, id, payload)),
          },
          () => setSavedContactIds([...creation.current.checkpoint.saved.keys()]),
          t("createFlow.autoContactMissing"),
        );
      } catch (error) {
        const failure = contactSaveFailure(error);
        if (failure) return failure;
        throw error;
      } finally {
        invalidateAfterSave();
      }
    }
    return { result: true, data: record, statusCode: 200, message: "" };
  };

  const { submitForm, isPending } = useFormAction<
    LeadFormValues,
    CrmLeadCreatedResult | CrmLeadDetail | null
  >({
    form,
    showSuccess: false,
    fieldMapping: {
      RepresentativeName: "representativeName",
      representativeName: "representativeName",
      Name: "name",
      name: "name",
      PartnerId: "partnerId",
      partnerId: "partnerId",
      ProvinceId: "provinceId",
      provinceId: "provinceId",
      CompanyName: "companyName",
      companyName: "companyName",
      NeedDescription: "needDescription",
      needDescription: "needDescription",
    },
    action: async (values) => {
      if (
        !isEdit &&
        (values.contacts.some(isContactDraftFilled) || Boolean(values.representativeName.trim())) &&
        !canCreateContactDirectory
      ) {
        throw new Error(t("createFlow.noContactPermission"));
      }
      if (isEdit && lead) {
        return crmService.updateLead(lead.id, buildUpdatePayload(values));
      }
      if (creation.current.record) return finishCreation(creation.current.record, values);
      const res = await crmService.createLead(buildCreatePayload(values, false));
      if (!res.result && res.statusCode === 409) {
        confirmDestructive({
          title: t("leads.duplicateTitle"),
          description: res.message || t("leads.duplicateDescription"),
          confirmText: t("leads.duplicateConfirm"),
          cancelText: tCommon("cancel"),
          onConfirm: async () => {
            const retry = await crmService.createLead(buildCreatePayload(values, true));
            if (retry.result && retry.data) {
              try {
                const completed = await finishCreation(retry.data, values);
                if (!completed.result) {
                  handleApiResponse(completed, { form });
                  return;
                }
              } catch (error) {
                toast.error(error instanceof Error ? error.message : tCommon("errorDescription"));
                return;
              }
              toast.success(
                retry.data?.partnerCreated
                  ? t("leads.createSuccessWithDraft")
                  : t("leads.createSuccess"),
              );
              invalidateAfterSave();
              handleOpenChange(false);
              onSaved?.();
            } else {
              toast.error(retry.message || tCommon("errorDescription"));
            }
          },
        });
      }
      if (res.result && res.data) return finishCreation(res.data, values);
      return res;
    },
    onSuccess: (data) => {
      if (isEdit) {
        toast.success(t("leads.updateSuccess"));
      } else {
        const created = data as CrmLeadCreatedResult | null;
        toast.success(
          created?.partnerCreated ? t("leads.createSuccessWithDraft") : t("leads.createSuccess"),
        );
      }
      invalidateAfterSave();
      handleOpenChange(false);
      onSaved?.();
    },
  });

  const handleAutofill = () => {
    const sample = buildRandomLeadForm();
    form.setValue("name", sample.name);
    form.setValue("partnerId", NONE_VALUE, { shouldValidate: true });
    form.setValue("provinceId", NONE_VALUE);
    form.setValue("companyName", sample.companyName, { shouldValidate: true });
    form.setValue(
      "contacts",
      canCreateContactDirectory
        ? [
            {
              ...newContactDraft(),
              name: sample.contactName,
              phone: sample.phone,
              email: sample.email,
            },
          ]
        : [newContactDraft()],
    );
    form.setValue("contactName", sample.contactName);
    form.setValue("email", sample.email);
    form.setValue("phone", sample.phone);
    form.setValue("source", sample.source);
    form.setValue("priority", sample.priority);
    form.setValue(
      "needDescription",
      sample.needDescription === "DIGITAL_TRANSFORMATION" ? "PROJECT" : sample.needDescription,
    );
    form.setValue("notes", sample.notes);
  };

  const partnerOptions = (() => {
    const options = [
      { value: NONE_VALUE, label: t("leads.placeholders.partnerNewDraft") },
      ...activeCustomers.map((item) => ({
        value: String(item.id),
        label: item.label,
      })),
    ];
    if (lead?.partnerId != null && !activeCustomers.some((item) => item.id === lead.partnerId)) {
      const name = lead.partnerName ?? lead.companyName ?? String(lead.partnerId);
      const statusSuffix =
        lead.partnerStatus === "DRAFT"
          ? t("customers.statusOptions.DRAFT")
          : lead.partnerStatus === "INACTIVE"
            ? t("customers.statusOptions.INACTIVE")
            : lead.partnerStatus || "";
      options.splice(1, 0, {
        value: String(lead.partnerId),
        label: statusSuffix ? `${name} (${statusSuffix})` : name,
      });
    }
    return options;
  })();

  let submitLabel = isEdit ? tCommon("save") : tCommon("create");
  if (createdLead) submitLabel = t("createFlow.resume");

  const formId = isEdit ? "crm-lead-edit-form" : "crm-lead-create-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) handleOpenChange(nextOpen);
      }}
      title={isEdit ? t("leads.editTitle") : t("leads.createTitle")}
      icon={<UserPlus className="size-4" aria-hidden />}
      footer={
        <>
          {ENV.IS_LOCAL && !isEdit && !createdLead && (
            <AppButton
              type="button"
              variant="outline"
              disabled={isPending}
              onClick={handleAutofill}
            >
              <Sparkles className="size-4" aria-hidden />
              {t("common.autofill")}
            </AppButton>
          )}
          <AppButton
            type="button"
            variant="outline"
            disabled={isPending}
            onClick={() => handleOpenChange(false)}
          >
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {submitLabel}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={formId}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-5"
        >
          {createdLead && (
            <p
              role="status"
              className="border-warning/50 bg-warning-soft/25 rounded-2xl border p-4 text-sm"
            >
              {isPending ? t("createFlow.savingContacts") : t("createFlow.leadSaved")}
            </p>
          )}
          <fieldset
            disabled={Boolean(createdLead) || isPending}
            inert={Boolean(createdLead) || isPending}
            className="space-y-5"
          >
            {/* Vùng 1: Thông tin riêng của Tiềm năng (Lead) */}
            <section className="border-border bg-card space-y-4 rounded-2xl border p-4">
              <header className="flex items-center gap-2.5">
                <span className="text-muted-foreground shrink-0">
                  <UserPlus className="size-4" aria-hidden />
                </span>
                <h3 className="text-foreground text-sm font-bold">
                  {t("leads.sections.leadInfo")}
                </h3>
              </header>

              <InputField
                name="name"
                label={t("leads.fields.name")}
                placeholder={t("leads.placeholders.name")}
              />

              <SelectField
                name="needDescription"
                tooltip={t("tooltips.leadNeed")}
                label={t("leads.fields.needDescription")}
                options={[
                  { value: NONE_VALUE, label: t("common.noneOption") },
                  ...CRM_LEAD_NEED_TYPES.map((value) => ({
                    value,
                    label: t(`enums.leadNeed.${value}`),
                  })),
                ]}
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <SelectField
                  name="source"
                  tooltip={t("tooltips.source")}
                  label={t("leads.fields.source")}
                  required
                  options={CRM_LEAD_SOURCES.map((value) => ({
                    value,
                    label: t(`enums.leadSource.${value}`),
                  }))}
                />
                <SelectField
                  name="priority"
                  tooltip={t("tooltips.priority")}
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
                  tooltip={t("tooltips.leadStatus")}
                  label={t("leads.fields.status")}
                  required
                  options={CRM_EDITABLE_LEAD_STATUSES.map((value) => ({
                    value,
                    label: t(`enums.leadStatus.${value}`),
                  }))}
                />
              )}

              {!isEdit && (
                <DatePickerField
                  name="createdAt"
                  tooltip={tTip("crm.leadCreatedAt")}
                  label={t("leads.fields.createdAtLead")}
                  minDate={CRM_DATE_MIN}
                  maxDate={CRM_DATE_MAX}
                />
              )}

              <TextareaField
                name="notes"
                placeholder={tPh("notes")}
                label={t("leads.fields.notes")}
                rows={2}
              />
            </section>

            {/* Vùng 2: Thông tin Khách hàng — các trường này tự lưu / đồng bộ sang bản ghi Customer */}
            <section className="border-primary/50 bg-brand-soft/20 space-y-4 rounded-2xl border p-4">
              <header className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5">
                  <span className="text-primary mt-0.5 shrink-0">
                    <Building2 className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-foreground text-sm font-bold">
                      {t("leads.sections.customerInfo")}
                    </h3>
                  </div>
                </div>
                <StatusBadge
                  tone={isNewCustomer ? "warning" : "info"}
                  className="shrink-0 whitespace-nowrap"
                >
                  {isNewCustomer
                    ? t("leads.sections.customerDraftBadge")
                    : t("leads.sections.customerLinkedBadge")}
                </StatusBadge>
              </header>

              {canReadPartners && (
                <div className="space-y-1.5">
                  <SelectField
                    name="partnerId"
                    tooltip={t("tooltips.leadPartner")}
                    label={t("leads.fields.partner")}
                    searchable
                    options={partnerOptions}
                    onValueChange={(value) => void handlePartnerChange(value)}
                  />
                  {selectedCustomer ? (
                    <p className="text-muted-foreground text-xs">
                      {t("leads.hints.partnerSelected", { name: selectedCustomer.label })}
                    </p>
                  ) : isEdit && lead?.partnerStatus === "DRAFT" ? (
                    <p className="text-muted-foreground text-xs">
                      {t("leads.hints.partnerDraftSync")}
                    </p>
                  ) : null}
                </div>
              )}

              {showProvincePicker && (
                <div className="space-y-1.5">
                  <SelectField
                    name="provinceId"
                    tooltip={t("tooltips.leadProvince")}
                    label={t("customers.fields.province")}
                    searchable
                    options={[
                      { value: NONE_VALUE, label: t("common.noneOption") },
                      ...provinces.map((province) => ({
                        value: String(province.id),
                        label: province.name,
                      })),
                    ]}
                  />
                  <p className="text-muted-foreground text-xs">{t("leads.hints.provinceForDt")}</p>
                </div>
              )}

              <InputField
                name="companyName"
                placeholder={tPh("companyName")}
                label={t("leads.fields.companyName")}
                required={isNewCustomer && !hasProvinceSelected}
                helperText={
                  !isNewCustomer
                    ? t("leads.hints.inheritFromCustomer")
                    : hasProvinceSelected
                      ? t("leads.hints.companyNameFromProvince")
                      : undefined
                }
              />
              {isNewCustomer && !isEdit ? (
                <InputField<LeadFormValues>
                  name="representativeName"
                  label={t("customers.fields.representativeName")}
                  placeholder={tPh("personName")}
                  maxLength={200}
                  disabled={!canCreateContactDirectory}
                  helperText={
                    !canCreateContactDirectory
                      ? t("createFlow.noRepresentativePermission")
                      : undefined
                  }
                />
              ) : (
                <div className="space-y-1.5">
                  <FieldLabel
                    htmlFor="lead-company-representative"
                    label={t("customers.fields.representativeName")}
                    tooltip={t("createFlow.representativeReadOnly")}
                  />
                  <output
                    id="lead-company-representative"
                    className="text-foreground block py-2 text-sm font-semibold wrap-anywhere"
                  >
                    {companyQuery.data?.representativeName || "—"}
                  </output>
                  {companyQuery.isError && (
                    <ErrorState
                      error={companyQuery.error}
                      onRetry={() => void companyQuery.refetch()}
                    />
                  )}
                </div>
              )}
              {!canCreateContactDirectory && !(isEdit && !isNewCustomer) && (
                <>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <InputField
                      name="contactName"
                      placeholder={tPh("personName")}
                      label={t("leads.fields.contactName")}
                      helperText={!isNewCustomer ? t("leads.hints.inheritFromCustomer") : undefined}
                    />
                    <InputField
                      name="phone"
                      placeholder={tPh("phone")}
                      label={t("leads.fields.phone")}
                    />
                  </div>
                  <InputField
                    name="email"
                    placeholder={tPh("email")}
                    label={t("leads.fields.email")}
                    type="email"
                  />
                </>
              )}
              {(industries.length > 0 || owners.length > 0) && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {industries.length > 0 && (
                    <MultiSelectField<LeadFormValues>
                      name="industryIds"
                      tooltip={t("tooltips.leadIndustry")}
                      showSelectAll
                      label={t("leads.fields.industry")}
                      options={industries.map((item) => ({ value: item.id, label: item.label }))}
                      placeholder={t("leads.hints.industryPlaceholder")}
                      searchPlaceholder={t("leads.hints.industrySearch")}
                      emptyText={t("leads.hints.industryEmpty")}
                      helperText={
                        !isEdit && !isNewCustomer
                          ? t("leads.hints.industryInheritFromCustomer")
                          : t("leads.hints.industryPrimary")
                      }
                    />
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
                </div>
              )}
            </section>
          </fieldset>
          {canCreateContactDirectory && (
            <ContactDraftFields
              disabled={isPending}
              savedIds={savedContactIds}
              retainedDraftId={autoContactDraftId}
            />
          )}
        </form>
      </FormProvider>
      {isEdit && !isNewCustomer && can("CrmCustomer.Read") && (
        <div className="border-border mt-6 border-t pt-6">
          <CompanyContactsSection
            key={selectedPartnerId}
            scope="customer"
            companyId={Number(selectedPartnerId)}
            compact
          />
        </div>
      )}
    </FormDrawer>
  );
};
