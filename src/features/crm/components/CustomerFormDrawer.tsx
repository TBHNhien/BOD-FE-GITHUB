"use client";

import { useEffect, useState } from "react";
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
import { handleApiResponse } from "@/shared/api/handle-api";
import { projectKeys } from "@/features/projects";
import { EMAIL_PATTERN } from "@/shared/config/input-pattern";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { buildRandomCustomerForm } from "../crm.autofill";
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmCustomer360Data, CrmCustomerCreatedResult } from "../types/crm.type";

const NONE_VALUE = "__none__";
const CODE_MAX_LENGTH = 100;

const customerFormSchema = z
  .object({
    code: z.string(),
    name: z.string().trim(),
    isDigitalTransformation: z.boolean(),
    provinceId: z.string(),
    taxCode: z.string().trim().optional(),
    contactName: z.string().trim().optional(),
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
    if (values.code.trim().length === 0) {
      ctx.addIssue({ code: "custom", path: ["code"], message: "Vui lòng nhập mã khách hàng." });
    } else if (values.code.trim().length > CODE_MAX_LENGTH) {
      ctx.addIssue({ code: "custom", path: ["code"], message: "Mã tối đa 100 ký tự." });
    }
    const email = values.email?.trim() ?? "";
    if (email.length > 254) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Email tối đa 254 ký tự." });
    } else if (email.length > 0 && !EMAIL_PATTERN.test(email)) {
      ctx.addIssue({ code: "custom", path: ["email"], message: "Email không hợp lệ." });
    }
    if (values.isDigitalTransformation) {
      if (!values.provinceId || values.provinceId === NONE_VALUE) {
        ctx.addIssue({
          code: "custom",
          path: ["provinceId"],
          message: "Vui lòng chọn tỉnh/thành phố.",
        });
      }
    }
    // Tên do người dùng nhập (kể cả khách hàng Chuyển Đổi Số): nhiều khách hàng Chuyển Đổi Số có thể cùng một tỉnh.
    if (values.name.trim().length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["name"],
        message: "Vui lòng nhập tên khách hàng.",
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
  code: "",
  name: "",
  isDigitalTransformation: false,
  provinceId: NONE_VALUE,
  taxCode: "",
  contactName: "",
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
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: CrmCustomer360Data | null;
  onSaved?: (data?: CrmCustomerCreatedResult | null) => void;
  /** Mặc định `true` — tạo mới xong điều hướng sang hồ sơ 360. Tắt khi nhúng trong form khác (VD thuê bao SaaS). */
  redirectOnCreate?: boolean;
}

export const CustomerFormDrawer = ({
  open,
  onOpenChange,
  customer,
  onSaved,
  redirectOnCreate = true,
}: CustomerFormDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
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
      setPendingLogoFile(null);
      setLogoOverride(null);
    }
    onOpenChange(nextOpen);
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
  const isDigitalTransformation = useWatch({
    control: form.control,
    name: "isDigitalTransformation",
  });

  useEffect(() => {
    if (!open) return;
    if (customer) {
      form.reset({
        code: customer.code,
        name: customer.name,
        isDigitalTransformation: Boolean(customer.isDigitalTransformation),
        provinceId: customer.provinceId ? String(customer.provinceId) : NONE_VALUE,
        taxCode: customer.taxCode ?? "",
        contactName: customer.contactName ?? "",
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
  }, [customer, form, open]);

  const invalidateCustomerCaches = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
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
      Code: "code",
      code: "code",
    },
    action: async (values) => {
      const code = values.code.trim();
      if (code.length === 0 || values.code.includes("\0")) {
        return {
          result: false,
          data: null,
          message: t("customers.codeRequired"),
          statusCode: 400,
          errors: [{ field: "code", message: t("customers.codeRequired") }],
        };
      }
      if (code.length > CODE_MAX_LENGTH) {
        return {
          result: false,
          data: null,
          message: t("customers.codeMax"),
          statusCode: 400,
          errors: [{ field: "code", message: t("customers.codeMax") }],
        };
      }

      const base = {
        name: values.name.trim(),
        code,
        isDigitalTransformation: values.isDigitalTransformation,
        provinceId: toOptionalNumber(values.provinceId),
        taxCode: values.taxCode?.trim() || null,
        contactName: values.contactName?.trim() || null,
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
          data: res.result ? { id: customer.id, code } : null,
        };
      }

      return crmService.createCustomer({
        ...base,
        status: values.status,
        partnerType: values.isDigitalTransformation ? "GOVERNMENT" : "CUSTOMER",
      });
    },
    successMessage: isEdit ? t("customers.updateSuccess") : t("customers.createSuccess"),
    onSuccess: async (data) => {
      if (!isEdit && data?.id && pendingLogoFile) {
        await crmService.uploadCustomerLogo(data.id, pendingLogoFile);
      }
      invalidateCustomerCaches();
      if (isEdit && customer) {
        void queryClient.invalidateQueries({ queryKey: crmKeys.customer360(customer.id) });
      }
      handleOpenChange(false);
      onSaved?.(data);
      if (!isEdit && data?.id && redirectOnCreate) {
        router.push(PATHS.CRM.CUSTOMER_DETAIL(data.id));
      }
    },
  });

  const formId = "crm-customer-form";

  return (
    <FormDrawer
      open={open}
      onOpenChange={handleOpenChange}
      title={isEdit ? t("customers.editTitle") : t("customers.createTitle")}
      icon={<Building2 className="size-4" aria-hidden />}
      footer={
        <>
          {!isEdit && (
            <AppButton
              type="button"
              variant="outline"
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
          <AppButton type="button" variant="outline" onClick={() => handleOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {isEdit ? tCommon("save") : t("customers.createSubmit")}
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
          className="space-y-4"
        >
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
          <InputField
            name="code"
            placeholder={tPh("customerCode")}
            label={t("customers.fields.code")}
            required
            helperText={t("customers.fields.codeHint")}
          />
          <SwitchField
            name="isDigitalTransformation"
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
              name="contactName"
              placeholder={tPh("personName")}
              label={t("leads.fields.contactName")}
            />
            <InputField name="phone" placeholder={tPh("phone")} label={t("leads.fields.phone")} />
          </div>
          <InputField
            name="email"
            placeholder={tPh("email")}
            label={t("leads.fields.email")}
            type="email"
          />
          <InputField
            name="address"
            placeholder={tPh("address")}
            label={t("customers.fields.address")}
          />
          <DatePickerField name="onboardedDate" label={t("customers.fields.onboardedDate")} />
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
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
