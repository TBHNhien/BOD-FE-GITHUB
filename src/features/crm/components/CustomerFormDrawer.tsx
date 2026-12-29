"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Building2, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import {
  AppButton,
  Page,
  SectionCard,
  DatePickerField,
  FormDrawer,
  getCustomerLogoUrl,
  InputField,
  LogoUploadField,
  MultiSelectField,
  SelectField,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { handleApiResponse, unwrapApiResult } from "@/shared/api/handle-api";
import { projectKeys } from "@/features/projects";
import {
  CompanyContactsSection,
  ContactDraftFields,
  contactDraftSchema,
  isContactDraftFilled,
  newContactDraft,
  createCompanyContact,
  getCompanyContacts,
  updateCompanyContact,
} from "@/features/partners";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ENV } from "@/shared/config/env";
import {
  contactSaveFailure,
  saveContactDrafts,
  type ContactSaveCheckpoint,
} from "../utils/contact-draft-save";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { buildRandomCustomerForm } from "../crm.autofill";
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmCustomer360Data, CrmCustomerCreatedResult } from "../types/crm.type";

const NONE_VALUE = "__none__";

const customerFormSchema = z
  .object({
    contacts: z.array(contactDraftSchema),
    name: z.string().trim(),
    isDigitalTransformation: z.boolean(),
    provinceId: z.string(),
    taxCode: z.string().trim().optional(),
    representativeName: z
      .string()
      .trim()
      .max(200, "validation.crm.representativeNameMustBeAtMost200")
      .optional(),
    email: z.string().trim().optional(),
    phone: z.string().trim().optional(),
    address: z.string().trim().optional(),
    notes: z.string().trim().optional(),
    status: z.enum(["ACTIVE", "DRAFT", "INACTIVE"]),
    onboardedDate: z.string().optional(),
    industryIds: z.array(z.number()),
    ownerUserId: z.string(),
  })
  .superRefine((values, ctx) => {
    // Gom mọi lỗi trong một lượt để người dùng thấy hết các ô thiếu/sai cùng lúc.
    const email = values.email?.trim() ?? "";
    if (email.length > 254) {
      ctx.addIssue({
        code: "custom",
        path: ["email"],
        message: "validation.crm.emailMustBeAtMost254Characters",
      });
    } else if (email.length > 0 && !EMAIL_PATTERN.test(email)) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "validation.crm.invalidEmail" });
    }
    if (values.isDigitalTransformation) {
      if (!values.provinceId || values.provinceId === NONE_VALUE) {
        ctx.addIssue({
          code: "custom",
          path: ["provinceId"],
          message: "validation.crm.selectAProvinceCity",
        });
      }
    }
    // Tên do người dùng nhập (kể cả khách hàng Chuyển Đổi Số): nhiều khách hàng Chuyển Đổi Số có thể cùng một tỉnh.
    if (values.name.trim().length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["name"],
        message: "validation.approvalWorkflows.enterTheCustomerName",
      });
    }
  });

type CustomerFormValues = z.infer<typeof customerFormSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const emptyValues = (): CustomerFormValues => ({
  contacts: [newContactDraft()],
  name: "",
  isDigitalTransformation: false,
  provinceId: NONE_VALUE,
  taxCode: "",
  representativeName: "",
  email: "",
  phone: "",
  address: "",
  notes: "",
  status: "ACTIVE",
  onboardedDate: "",
  industryIds: [],
  ownerUserId: NONE_VALUE,
});

interface CustomerFormDrawerProps {
  presentation?: "drawer" | "page" | "inline";
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  onPendingChange?: (pending: boolean) => void;
  customer?: CrmCustomer360Data | null;
  onSaved?: (data?: CrmCustomerCreatedResult | null) => void;
  /** Mặc định `true` — tạo mới xong điều hướng sang hồ sơ 360. Tắt khi nhúng trong form khác (VD thuê bao SaaS). */
  redirectOnCreate?: boolean;
}

export const CustomerFormDrawer = ({
  presentation = "drawer",
  open,
  onOpenChange,
  onPendingChange,
  customer,
  onSaved,
  redirectOnCreate = true,
}: CustomerFormDrawerProps) => {
  const t = useTranslations("crm");
  const { can } = usePermissions();
  const canWriteContacts = can("CrmCustomer.Update");
  const creation = useRef<{
    record: CrmCustomerCreatedResult | null;
    checkpoint: ContactSaveCheckpoint;
    logoSaved: boolean;
  }>({ record: null, checkpoint: { saved: new Map() }, logoSaved: false });
  const [createdRecord, setCreatedRecord] = useState<CrmCustomerCreatedResult | null>(null);
  const [savedContactIds, setSavedContactIds] = useState<string[]>([]);
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const router = useRouter();
  const queryClient = useQueryClient();
  const isEdit = Boolean(customer);
  const [logoOverride, setLogoOverride] = useState<{
    customerId: number;
    logoFileId: number | null;
  } | null>(null);
  const [pendingLogoFile, setPendingLogoFile] = useState<File | null>(null);
  const [logoBusy, setLogoBusy] = useState(false);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      creation.current = { record: null, checkpoint: { saved: new Map() }, logoSaved: false };
      setCreatedRecord(null);
      setSavedContactIds([]);
      setPendingLogoFile(null);
      setLogoOverride(null);
    }
    onOpenChange?.(nextOpen);
  };

  const effectiveLogoFileId =
    customer && logoOverride?.customerId === customer.id
      ? logoOverride.logoFileId
      : (customer?.logoFileId ?? null);
  const customerLogoUrl = customer ? getCustomerLogoUrl(customer.id, effectiveLogoFileId) : null;

  const { industries, owners } = useCrmLookups({
    industries: open,
    owners: open,
  });
  const provincesQuery = useQuery({ ...dxRevenueQueries.provinces(), enabled: open });

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerFormSchema),
    defaultValues: emptyValues(),
  });
  const formSession = useRef<number | "new" | null>(null);
  const isDirty = form.formState.isDirty;
  const isDigitalTransformation = useWatch({
    control: form.control,
    name: "isDigitalTransformation",
  });

  useEffect(() => {
    if (!open) {
      formSession.current = null;
      return;
    }
    const session = customer?.id ?? "new";
    const sameCustomer = formSession.current === session;
    formSession.current = session;
    // CRUD danh bạ làm mới hồ sơ công ty; không ghi đè phần người dùng đang sửa dở.
    if (sameCustomer && isDirty) return;
    if (customer) {
      form.reset({
        contacts: [],
        name: customer.name,
        isDigitalTransformation: Boolean(customer.isDigitalTransformation),
        provinceId: customer.provinceId ? String(customer.provinceId) : NONE_VALUE,
        taxCode: customer.taxCode ?? "",
        representativeName: customer.representativeName ?? "",
        email: customer.email ?? "",
        phone: customer.phone ?? "",
        address: customer.address ?? "",
        notes: customer.notes ?? "",
        status:
          customer.status === "INACTIVE"
            ? "INACTIVE"
            : customer.status === "DRAFT"
              ? "DRAFT"
              : "ACTIVE",
        onboardedDate: customer.onboardedDate ?? "",
        industryIds: customer.industryIds ?? (customer.industryId ? [customer.industryId] : []),
        ownerUserId: customer.ownerUserId ? String(customer.ownerUserId) : NONE_VALUE,
      });
      return;
    }
    form.reset(emptyValues());
  }, [customer, form, open, isDirty]);

  const invalidateCustomerCaches = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
    void queryClient.invalidateQueries({ queryKey: ["partners"] });
    void queryClient.invalidateQueries({ queryKey: ["saas"] });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
    // Form tạo dự án lấy khách từ GET /projects/lookups — phải làm mới sau CRUD CRM.
    void queryClient.invalidateQueries({ queryKey: projectKeys.lookups() });
    void queryClient.invalidateQueries({ queryKey: projectKeys.all });
    void queryClient.invalidateQueries({ queryKey: ["project-base"] });
  };

  const handleSelectLogo = async (file: File) => {
    if (!customer) {
      setPendingLogoFile(file);
      return;
    }
    setLogoBusy(true);
    try {
      const res = await crmService.uploadCustomerLogo(customer.id, file);
      if (handleApiResponse(res) && res.data) {
        setLogoOverride({ customerId: customer.id, logoFileId: res.data.logoFileId });
        invalidateCustomerCaches();
      }
    } finally {
      setLogoBusy(false);
    }
  };

  const handleRemoveLogo = async () => {
    if (!customer) {
      setPendingLogoFile(null);
      return;
    }
    setLogoBusy(true);
    try {
      const res = await crmService.deleteCustomerLogo(customer.id);
      if (handleApiResponse(res)) {
        setLogoOverride({ customerId: customer.id, logoFileId: null });
        invalidateCustomerCaches();
      }
    } finally {
      setLogoBusy(false);
    }
  };

  const { submitForm, isPending } = useFormAction<
    CustomerFormValues,
    CrmCustomerCreatedResult | null
  >({
    form,
    fieldMapping: {
      ProvinceId: "provinceId",
      provinceId: "provinceId",
      Name: "name",
      RepresentativeName: "representativeName",
    },
    action: async (values) => {
      if (isEdit && !can("CrmCustomer.Update")) {
        throw new Error(tCommon("forbiddenDescription"));
      }
      if (!isEdit && values.contacts.some(isContactDraftFilled) && !canWriteContacts) {
        throw new Error(t("createFlow.noContactPermission"));
      }
      const base = {
        name: values.name.trim(),
        isDigitalTransformation: values.isDigitalTransformation,
        provinceId: toOptionalNumber(values.provinceId),
        taxCode: values.taxCode?.trim() || null,
        representativeName: values.representativeName?.trim() || null,
        email: values.email?.trim() || null,
        phone: values.phone?.trim() || null,
        address: values.address?.trim() || null,
        notes: values.notes?.trim() || null,
        onboardedDate: values.onboardedDate?.trim() || null,
        industryIds: values.industryIds,
        ownerUserId: toOptionalNumber(values.ownerUserId),
      };

      if (isEdit && customer) {
        const res = await crmService.updateCustomer(customer.id, {
          ...base,
          status: values.status,
          partnerType: values.isDigitalTransformation
            ? "GOVERNMENT"
            : customer.partnerType || "CUSTOMER",
        });
        return {
          ...res,
          data: res.result ? { id: customer.id, code: customer.code } : null,
        };
      }

      if (!creation.current.record) {
        const response = await crmService.createCustomer({
          ...base,
          status: values.status,
          partnerType: values.isDigitalTransformation ? "GOVERNMENT" : "CUSTOMER",
        });
        if (!response.result) return response;
        if (!response.data) throw new Error(t("createFlow.missingId"));
        creation.current.record = response.data;
        setCreatedRecord(response.data);
        invalidateCustomerCaches();
      }
      const record = creation.current.record;
      if (pendingLogoFile && !creation.current.logoSaved) {
        unwrapApiResult(await crmService.uploadCustomerLogo(record.id, pendingLogoFile));
        creation.current.logoSaved = true;
      }
      if (canWriteContacts) {
        try {
          await saveContactDrafts(
            values.contacts,
            creation.current.checkpoint,
            {
              list: async () => unwrapApiResult(await getCompanyContacts("customer", record.id)),
              create: async (payload) =>
                unwrapApiResult(await createCompanyContact("customer", record.id, payload)),
              update: async (id, payload) =>
                unwrapApiResult(await updateCompanyContact("customer", record.id, id, payload)),
            },
            () => setSavedContactIds([...creation.current.checkpoint.saved.keys()]),
            t("createFlow.autoContactMissing"),
          );
        } catch (error) {
          const failure = contactSaveFailure(error);
          if (failure) return failure;
          throw error;
        } finally {
          invalidateCustomerCaches();
        }
      }
      return { result: true, statusCode: 200, data: record, message: "" };
    },
    successMessage: isEdit ? t("customers.updateSuccess") : t("customers.createSuccess"),
    onSuccess: async (data) => {
      invalidateCustomerCaches();
      if (isEdit && customer) {
        void queryClient.invalidateQueries({ queryKey: crmKeys.customer360(customer.id) });
      }
      if (presentation === "inline") {
        form.reset(form.getValues());
        onSaved?.(data);
        return;
      }
      if (presentation === "page") {
        onSaved?.(data);
        if (data?.id && can("CrmCustomer.Read")) router.push(PATHS.CRM.CUSTOMER_DETAIL(data.id));
        else if (can("CrmCustomer.ReadAll")) router.push(PATHS.CRM.CUSTOMERS);
        else {
          creation.current = { record: null, checkpoint: { saved: new Map() }, logoSaved: false };
          setCreatedRecord(null);
          setSavedContactIds([]);
          form.reset(emptyValues());
        }
        return;
      }
      handleOpenChange(false);
      onSaved?.(data);
      if (!isEdit && data?.id && redirectOnCreate && can("CrmCustomer.Read")) {
        router.push(PATHS.CRM.CUSTOMER_DETAIL(data.id));
      }
    },
  });

  useEffect(() => {
    onPendingChange?.(isPending || logoBusy);
  }, [isPending, logoBusy, onPendingChange]);

  let submitLabel = isEdit ? tCommon("save") : t("customers.createSubmit");
  if (createdRecord) submitLabel = t("createFlow.resume");

  const formId = "crm-customer-form";

  const actions = (
    <>
      {ENV.IS_LOCAL && !isEdit && !createdRecord && (
        <AppButton
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() => {
            const sample = buildRandomCustomerForm();
            form.reset({
              ...emptyValues(),
              ...sample,
              industryIds: form.getValues("industryIds"),
              ownerUserId: form.getValues("ownerUserId"),
            });
          }}
        >
          <Sparkles className="size-4" aria-hidden />
          {t("common.autofill")}
        </AppButton>
      )}
      {(presentation === "drawer" || can("CrmCustomer.ReadAll")) && (
        <AppButton
          type="button"
          variant="outline"
          disabled={isPending}
          onClick={() =>
            presentation === "page" ? router.push(PATHS.CRM.CUSTOMERS) : handleOpenChange(false)
          }
        >
          {tCommon("cancel")}
        </AppButton>
      )}
      <AppButton type="submit" form={formId} variant="default" loading={isPending}>
        {submitLabel}
      </AppButton>
    </>
  );
  const companyFields = (
    <fieldset
      disabled={Boolean(createdRecord) || isPending}
      inert={Boolean(createdRecord) || isPending}
      className={
        presentation !== "drawer"
          ? "grid grid-cols-1 items-start gap-4 lg:grid-cols-2"
          : "space-y-4"
      }
    >
      <div className={presentation !== "drawer" ? "lg:col-span-2" : undefined}>
        <LogoUploadField
          label={tCommon("logo.customerLabel")}
          hint={tCommon("logo.customerHint")}
          currentUrl={customerLogoUrl}
          pendingFile={isEdit ? null : pendingLogoFile}
          fallbackIcon={Building2}
          alt={customer?.name ?? tCommon("logo.customerLabel")}
          loading={logoBusy}
          uploadLabel={tCommon("logo.upload")}
          replaceLabel={tCommon("logo.replace")}
          removeLabel={tCommon("logo.remove")}
          invalidTypeMessage={tCommon("logo.invalidType")}
          tooLargeMessage={tCommon("logo.tooLarge")}
          onSelectFile={handleSelectLogo}
          onRemove={handleRemoveLogo}
        />
      </div>
      <SwitchField
        name="isDigitalTransformation"
        tooltip={tTip("crm.digitalTransformation")}
        label={t("customers.fields.digitalTransformation")}
      />
      {isDigitalTransformation && (
        <SelectField
          name="provinceId"
          tooltip={t("tooltips.customerProvince")}
          label={t("customers.fields.province")}
          searchable
          required
          options={[
            { value: NONE_VALUE, label: t("common.noneOption") },
            ...(provincesQuery.data ?? []).map((province) => ({
              value: String(province.id),
              label: province.name,
            })),
          ]}
        />
      )}
      <InputField
        name="name"
        placeholder={tPh("customerName")}
        label={t("customers.fields.name")}
        required
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          name="taxCode"
          placeholder={tPh("taxCode")}
          label={t("customers.fields.taxCode")}
        />
        <SelectField
          name="status"
          tooltip={t("tooltips.customerStatus")}
          label={t("customers.fields.status")}
          required
          options={[
            { value: "ACTIVE", label: t("customers.statusOptions.ACTIVE") },
            ...(customer?.status === "DRAFT"
              ? [{ value: "DRAFT", label: t("customers.statusOptions.DRAFT") }]
              : []),
            { value: "INACTIVE", label: t("customers.statusOptions.INACTIVE") },
          ]}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <InputField
          name="representativeName"
          maxLength={200}
          placeholder={tPh("personName")}
          label={t("customers.fields.representativeName")}
        />
        <InputField
          name="phone"
          placeholder={tPh("phone")}
          label={t("customers.fields.companyPhone")}
        />
      </div>
      <InputField
        name="email"
        placeholder={tPh("email")}
        label={t("customers.fields.companyEmail")}
        type="email"
      />
      <InputField
        name="address"
        placeholder={tPh("address")}
        label={t("customers.fields.address")}
      />
      <DatePickerField
        name="onboardedDate"
        tooltip={tTip("crm.onboardedDate")}
        label={t("customers.fields.onboardedDate")}
      />
      {industries.length > 0 && (
        <MultiSelectField<CustomerFormValues>
          name="industryIds"
          tooltip={t("tooltips.customerIndustry")}
          showSelectAll
          label={t("leads.fields.industry")}
          options={industries.map((item) => ({ value: item.id, label: item.label }))}
          placeholder={t("leads.hints.industryPlaceholder")}
          searchPlaceholder={t("leads.hints.industrySearch")}
          emptyText={t("leads.hints.industryEmpty")}
          helperText={t("leads.hints.industryPrimary")}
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
      <TextareaField
        name="notes"
        placeholder={tPh("notes")}
        label={t("leads.fields.notes")}
        rows={3}
      />
    </fieldset>
  );
  const content = (
    <>
      <FormProvider {...form}>
        <form
          id={formId}
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          {createdRecord && (
            <p
              role="status"
              className="border-warning/50 bg-warning-soft/25 rounded-2xl border p-4 text-sm"
            >
              {isPending ? t("createFlow.savingContacts") : t("createFlow.companySaved")}
            </p>
          )}
          {presentation !== "drawer" ? (
            <SectionCard title={t("customers.profileSection")} titleIcon={Building2}>
              {companyFields}
            </SectionCard>
          ) : (
            companyFields
          )}
          {!isEdit &&
            (canWriteContacts ? (
              <ContactDraftFields disabled={isPending} savedIds={savedContactIds} />
            ) : (
              <p className="text-muted-foreground text-sm">{t("createFlow.noContactPermission")}</p>
            ))}
        </form>
      </FormProvider>
      {customer && presentation !== "inline" && (
        <div className="border-border mt-6 border-t pt-6">
          <CompanyContactsSection scope="customer" companyId={customer.id} compact />
        </div>
      )}
    </>
  );
  if (presentation === "inline") return content;
  if (presentation === "page")
    return (
      <Page
        title={t("customers.createTitle")}
        titleIcon={Building2}
        breadcrumb={[
          ...(can("CrmCustomer.ReadAll")
            ? [{ label: t("subNav.customers"), href: PATHS.CRM.CUSTOMERS }]
            : []),
          { label: t("customers.createTitle") },
        ]}
        actions={actions}
      >
        {content}
      </Page>
    );
  return (
    <FormDrawer
      open={open}
      onOpenChange={(nextOpen) => {
        if (!isPending) handleOpenChange(nextOpen);
      }}
      title={isEdit ? t("customers.editTitle") : t("customers.createTitle")}
      icon={<Building2 className="size-4" aria-hidden />}
      footer={actions}
    >
      {content}
    </FormDrawer>
  );
};
