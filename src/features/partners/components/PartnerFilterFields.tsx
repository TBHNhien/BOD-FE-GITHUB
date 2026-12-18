"use client";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { FilterSelect } from "@/shared/components";
import { PARTNER_STATUS_PRESETS, PARTNER_TYPE_PRESETS } from "../constants/partner.constants";
import { partnerQueries } from "../queries/partner.queries";
import type { PartnerFilterDraft, PartnerFilterOption } from "../types/partner.type";

interface PartnerFilterFieldsProps {
  values: PartnerFilterDraft;
  onChange: (patch: Partial<PartnerFilterDraft>) => void;
}

const toOptions = (items: readonly PartnerFilterOption[] | undefined) =>
  (items ?? []).map((item) => ({ value: String(item.id), label: `${item.code} · ${item.name}` }));

const toProjectOptions = (items: readonly PartnerFilterOption[] | undefined) =>
  (items ?? []).map((item) => ({ value: String(item.id), label: item.name }));

/**
 * 4 bộ lọc (loại, trạng thái, sản phẩm, dự án) → luôn nằm trong FilterDrawer theo quy ước ≥3 field.
 * Bộ lọc Sản phẩm/Dự án chỉ hiện khi tài khoản đọc được danh mục tương ứng.
 */
export const PartnerFilterFields = ({ values, onChange }: PartnerFilterFieldsProps) => {
  const tFilters = useTranslations("partners.filters");
  const tTypes = useTranslations("partners.types");
  const tStatus = useTranslations("partners.status");
  const { can } = usePermissions();
  const canFilterProducts = can("Product.ReadAll");
  const canFilterProjects = can("Project.ReadAll");

  const products = useQuery({
    ...partnerQueries.productFilterOptions(),
    enabled: canFilterProducts,
  });
  const projects = useQuery({
    ...partnerQueries.projectFilterOptions(),
    enabled: canFilterProjects,
  });

  const typeOptions = PARTNER_TYPE_PRESETS.map((value) => ({ value, label: tTypes(value) }));
  const statusOptions = PARTNER_STATUS_PRESETS.map((value) => ({
    value,
    label: tStatus(value),
  }));

  return (
    <div className="space-y-5">
      <FilterSelect
        label={tFilters("partnerType")}
        value={values.partnerType}
        onChange={(partnerType) => onChange({ partnerType })}
        options={typeOptions}
        placeholder={tFilters("partnerType")}
        allLabel={tFilters("allTypes")}
      />
      <FilterSelect
        label={tFilters("status")}
        value={values.status}
        onChange={(status) => onChange({ status })}
        options={statusOptions}
        placeholder={tFilters("status")}
        allLabel={tFilters("allStatuses")}
      />
      {canFilterProducts && (
        <FilterSelect
          label={tFilters("product")}
          value={values.productId}
          onChange={(productId) => onChange({ productId })}
          options={toOptions(products.data)}
          placeholder={tFilters("product")}
          allLabel={tFilters("allProducts")}
        />
      )}
      {canFilterProjects && (
        <FilterSelect
          label={tFilters("project")}
          value={values.projectId}
          onChange={(projectId) => onChange({ projectId })}
          options={toProjectOptions(projects.data)}
          placeholder={tFilters("project")}
          allLabel={tFilters("allProjects")}
        />
      )}
    </div>
  );
};
