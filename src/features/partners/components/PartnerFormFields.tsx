"use client";

import { useMemo } from "react";
import { Contact, Handshake } from "lucide-react";
import { useTranslations } from "next-intl";
import { useWatch } from "react-hook-form";
import {
  FormSection,
  InputField,
  SelectField,
  TextareaField,
  type SelectOption,
} from "@/shared/components";
import { PARTNER_STATUS_PRESETS, PARTNER_TYPE_PRESETS } from "../constants/partner.constants";
import type { PartnerFormValues } from "../schemas/partner.schema";

/** Giữ giá trị BE đã lưu ngoài danh sách gợi ý để mở form không làm mất dữ liệu. */
const withStoredValue = (options: SelectOption[], stored: string | undefined): SelectOption[] =>
  stored && !options.some((option) => option.value === stored)
    ? [{ value: stored, label: stored }, ...options]
    : options;

export const PartnerFormFields = () => {
  const tSections = useTranslations("partners.sections");
  const tFields = useTranslations("partners.fields");
  const tHints = useTranslations("partners.hints");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");

  const storedType = useWatch<PartnerFormValues, "partnerType">({ name: "partnerType" });
  const storedStatus = useWatch<PartnerFormValues, "status">({ name: "status" });

  const typeOptions = useMemo(
    () =>
      withStoredValue(
        PARTNER_TYPE_PRESETS.map((value) => ({ value, label: tTypes(value) })),
        storedType,
      ),
    [storedType, tTypes],
  );

  const statusOptions = useMemo(
    () =>
      withStoredValue(
        PARTNER_STATUS_PRESETS.map((value) => ({ value, label: tStatus(value) })),
        storedStatus,
      ),
    [storedStatus, tStatus],
  );

  return (
    <div className="space-y-4">
      <FormSection
        title={tSections("generalTitle")}
        description={tSections("generalDescription")}
        icon={<Handshake className="size-5" />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <InputField<PartnerFormValues>
            name="code"
            label={tFields("code")}
            placeholder={tHints("codePlaceholder")}
            helperText={tHints("codeHelper")}
            required
          />
          <InputField<PartnerFormValues>
            name="name"
            label={tFields("name")}
            placeholder={tHints("namePlaceholder")}
            required
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <SelectField<PartnerFormValues>
            name="partnerType"
            label={tFields("partnerType")}
            options={typeOptions}
            required
          />
          <SelectField<PartnerFormValues>
            name="status"
            label={tFields("status")}
            options={statusOptions}
            required
          />
        </div>
      </FormSection>

      <FormSection
        title={tSections("contactTitle")}
        description={tSections("contactDescription")}
        icon={<Contact className="size-5" />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <InputField<PartnerFormValues>
            name="contactName"
            label={tFields("contactName")}
            placeholder={tHints("contactNamePlaceholder")}
          />
          <InputField<PartnerFormValues>
            name="email"
            type="email"
            label={tFields("email")}
            placeholder={tHints("emailPlaceholder")}
          />
          <InputField<PartnerFormValues>
            name="phone"
            type="tel"
            label={tFields("phone")}
            placeholder={tHints("phonePlaceholder")}
          />
        </div>
        <InputField<PartnerFormValues>
          name="address"
          label={tFields("address")}
          placeholder={tHints("addressPlaceholder")}
        />
        <TextareaField<PartnerFormValues>
          name="notes"
          rows={4}
          label={tFields("notes")}
          placeholder={tHints("notesPlaceholder")}
        />
      </FormSection>
    </div>
  );
};
