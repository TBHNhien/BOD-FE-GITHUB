"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Sparkles, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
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

const NONE_VALUE = "__none__";

const leadFormSchema = z
  .object({
    name: z.string().trim().max(250, "Tên tiềm năng tối đa 250 ký tự.").optional(),
    partnerId: z.string(),
    provinceId: z.string(),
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
        message: "Vui lòng nhập tên công ty cho khách hàng mới.",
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
  const canReadPartners = can("Partner.ReadAll");

  const { industries, owners, activeCustomers } = useCrmLookups({
    industries: open,
    owners: open,
    activeCustomers: open,
  });

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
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

  const provincesQuery = useQuery({
    ...dxRevenueQueries.provinces(),
    enabled: open && showProvincePicker,
  });
  const provinces = provincesQuery.data ?? [];

  useEffect(() => {
    if (!open) return;
    if (lead) {
      const editableStatus = lead.status === "CONVERTED" ? "QUALIFIED" : lead.status;
      const normalizedNeed = normalizeLeadNeedType(lead.needDescription);
      form.reset({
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
      form.setValue("contactName", source?.contactName ?? "");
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

    return {
      name: values.name?.trim() || null,
      partnerId,
      provinceId,
      companyName: values.companyName?.trim() || "",
      contactName: values.contactName?.trim() || null,
      email: values.email.trim() || null,
      phone: values.phone?.trim() || null,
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

  const { submitForm, isPending } = useFormAction<
    LeadFormValues,
    CrmLeadCreatedResult | CrmLeadDetail | null
  >({
    form,
    showSuccess: false,
    fieldMapping: {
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
      if (isEdit && lead) {
        return crmService.updateLead(lead.id, buildUpdatePayload(values));
      }
      const res = await crmService.createLead(buildCreatePayload(values, false));
      if (!res.result && res.statusCode === 409) {
        confirmDestructive({
          title: t("leads.duplicateTitle"),
          description: res.message || t("leads.duplicateDescription"),
          confirmText: t("leads.duplicateConfirm"),
          cancelText: tCommon("cancel"),
          onConfirm: async () => {
            const retry = await crmService.createLead(buildCreatePayload(values, true));
            if (retry.result) {
              toast.success(
                retry.data?.partnerCreated
                  ? t("leads.createSuccessWithDraft")
                  : t("leads.createSuccess"),
              );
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
      onOpenChange(false);
      onSaved?.();
    },
  });

  const handleAutofill = () => {
    const sample = buildRandomLeadForm();
    form.setValue("name", sample.name);
    form.setValue("partnerId", NONE_VALUE, { shouldValidate: true });
    form.setValue("provinceId", NONE_VALUE);
    form.setValue("companyName", sample.companyName, { shouldValidate: true });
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

  const formId = isEdit ? "crm-lead-edit-form" : "crm-lead-create-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("leads.editTitle") : t("leads.createTitle")}
      description={isEdit ? undefined : t("leads.createDescription")}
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
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-5"
        >
          {/* Vùng 1: Thông tin riêng của Tiềm năng (Lead) */}
          <section className="border-border bg-card space-y-4 rounded-2xl border p-4">
            <header className="flex items-center gap-2.5">
              <span className="bg-muted text-muted-foreground flex size-7 shrink-0 items-center justify-center rounded-lg">
                <UserPlus className="size-4" aria-hidden />
              </span>
              <h3 className="text-foreground text-sm font-bold">{t("leads.sections.leadInfo")}</h3>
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
          <section className="border-primary/25 bg-brand-soft/20 space-y-4 rounded-2xl border p-4">
            <header className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="bg-brand-soft text-primary mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg">
                  <Building2 className="size-4" aria-hidden />
                </span>
                <div className="min-w-0">
                  <h3 className="text-foreground text-sm font-bold">
                    {t("leads.sections.customerInfo")}
                  </h3>
                  <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">
                    {isNewCustomer
                      ? t("leads.sections.customerInfoNewDesc")
                      : t("leads.sections.customerInfoExistingDesc")}
                  </p>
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
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <InputField
                name="contactName"
                placeholder={tPh("personName")}
                label={t("leads.fields.contactName")}
                helperText={!isNewCustomer ? t("leads.hints.inheritFromCustomer") : undefined}
              />
              <InputField name="phone" placeholder={tPh("phone")} label={t("leads.fields.phone")} />
            </div>
            <InputField
              name="email"
              placeholder={tPh("email")}
              label={t("leads.fields.email")}
              type="email"
            />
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
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
