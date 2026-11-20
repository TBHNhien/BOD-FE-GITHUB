"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";
import { PARTNER_STATUS_PRESETS, PARTNER_TYPE_PRESETS } from "../constants/partner.constants";
import type { PartnerFilterDraft } from "../types/partner.type";

interface PartnerFilterFieldsProps {
  layout: "inline" | "stacked";
  values: PartnerFilterDraft;
  onChange: (patch: Partial<PartnerFilterDraft>) => void;
}

/** Bộ lọc dùng chung cho toolbar (≥1024px, áp dụng ngay) và Drawer (<1024px, chờ Áp dụng). */
export const PartnerFilterFields = ({ layout, values, onChange }: PartnerFilterFieldsProps) => {
  const tFilters = useTranslations("partners.filters");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
  const isInline = layout === "inline";

  const typeOptions = PARTNER_TYPE_PRESETS.map((value) => ({ value, label: tTypes(value) }));
  const statusOptions = PARTNER_STATUS_PRESETS.map((value) => ({
    value,
    label: tStatus(value),
  }));

  return (
    <div className={isInline ? "flex items-center gap-2.5" : "space-y-5"}>
      <FilterSelect
        label={isInline ? undefined : tFilters("partnerType")}
        value={values.partnerType}
        onChange={(partnerType) => onChange({ partnerType })}
        options={typeOptions}
        placeholder={tFilters("partnerType")}
        allLabel={tFilters("allTypes")}
        className={isInline ? "w-48" : undefined}
      />
      <FilterSelect
        label={isInline ? undefined : tFilters("status")}
        value={values.status}
        onChange={(status) => onChange({ status })}
        options={statusOptions}
        placeholder={tFilters("status")}
        allLabel={tFilters("allStatuses")}
        className={isInline ? "w-44" : undefined}
      />
    </div>
  );
};
