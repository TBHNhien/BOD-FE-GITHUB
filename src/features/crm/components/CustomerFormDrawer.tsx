"use client";

import { useEffect } from "react";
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
  InputField,
  SelectField,
  SwitchField,
  TextareaField,
} from "@/shared/components";
import { projectKeys } from "@/features/projects";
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
    code: z.string().max(CODE_MAX_LENGTH),
    name: z.string().trim(),
    isDigitalTransformation: z.boolean(),
    provinceId: z.string(),
    taxCode: z.string().trim().optional(),
    contactName: z.string().trim().optional(),
    email: z.string().trim().optional(),
    phone: z.string().trim().optional(),
    address: z.string().trim().optional(),
    notes: z.string().trim().optional(),
    status: z.enum(["ACTIVE", "INACTIVE"]),
    onboardedDate: z.string().optional(),
    industryId: z.string(),
    ownerUserId: z.string(),
  })
  .superRefine((values, ctx) => {
    if (values.isDigitalTransformation) {
      if (!values.provinceId || values.provinceId === NONE_VALUE) {
        ctx.addIssue({
          code: "custom",
          path: ["provinceId"],
          message: "Vui lòng chọn tỉnh/thành phố.",
        });
      }
      return;
    }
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
  industryId: NONE_VALUE,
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
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();
  const isEdit = Boolean(customer);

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
  const selectedProvinceId = useWatch({ control: form.control, name: "provinceId" });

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
        status: customer.status === "INACTIVE" ? "INACTIVE" : "ACTIVE",
        onboardedDate: customer.onboardedDate ?? "",
        industryId: customer.industryId ? String(customer.industryId) : NONE_VALUE,
        ownerUserId: customer.ownerUserId ? String(customer.ownerUserId) : NONE_VALUE,
      });
      return;
    }
    form.reset(emptyValues());
  }, [customer, form, open]);

  useEffect(() => {
    if (!isDigitalTransformation) return;
    const province = (provincesQuery.data ?? []).find(
      (item) => String(item.id) === selectedProvinceId,
    );
    if (!province || form.getValues("name") === province.name) return;
    form.setValue("name", province.name);
  }, [form, isDigitalTransformation, provincesQuery.data, selectedProvinceId]);

  const invalidateCustomerCaches = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
    // Form tạo dự án lấy khách từ GET /projects/lookups — phải làm mới sau CRUD CRM.
    void queryClient.invalidateQueries({ queryKey: projectKeys.lookups() });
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
      const selectedProvince = (provincesQuery.data ?? []).find(
        (province) => String(province.id) === values.provinceId,
      );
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
        name: values.isDigitalTransformation
          ? (selectedProvince?.name ?? values.name.trim())
          : values.name.trim(),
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
        industryId: toOptionalNumber(values.industryId),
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
    onSuccess: (data) => {
      invalidateCustomerCaches();
      if (isEdit && customer) {
        void queryClient.invalidateQueries({ queryKey: crmKeys.customer360(customer.id) });
      }
      onOpenChange(false);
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
      onOpenChange={onOpenChange}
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
                  industryId: form.getValues("industryId"),
                  ownerUserId: form.getValues("ownerUserId"),
                });
              }}
            >
              <Sparkles className="size-4" aria-hidden />
              {t("common.autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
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
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          <InputField
            name="code"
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
              label={t("customers.fields.province")}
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
            label={t("customers.fields.name")}
            required={!isDigitalTransformation}
            disabled={isDigitalTransformation}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField name="taxCode" label={t("customers.fields.taxCode")} />
            <SelectField
              name="status"
              label={t("customers.fields.status")}
              required
              options={[
                { value: "ACTIVE", label: t("customers.statusOptions.ACTIVE") },
                { value: "INACTIVE", label: t("customers.statusOptions.INACTIVE") },
              ]}
            />
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <InputField name="contactName" label={t("leads.fields.contactName")} />
            <InputField name="phone" label={t("leads.fields.phone")} />
          </div>
          <InputField name="email" label={t("leads.fields.email")} type="email" />
          <InputField name="address" label={t("customers.fields.address")} />
          <DatePickerField name="onboardedDate" label={t("customers.fields.onboardedDate")} />
          {industries.length > 0 && (
            <SelectField
              name="industryId"
              label={t("leads.fields.industry")}
              options={[
                { value: NONE_VALUE, label: t("common.noneOption") },
                ...industries.map((item) => ({
                  value: String(item.id),
                  label: item.label,
                })),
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
          <TextareaField name="notes" label={t("leads.fields.notes")} rows={3} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
