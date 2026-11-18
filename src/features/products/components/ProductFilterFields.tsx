"use client";

import { useTranslations } from "next-intl";
import { FilterInput, FilterSelect } from "@/shared/components";
import {
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
} from "../constants/product.constants";
import type { ProductFilterDraft, ProductOwnerOptionsResult } from "../types/product.type";

interface ProductFilterFieldsProps {
  values: ProductFilterDraft;
  ownersData?: ProductOwnerOptionsResult;
  onChange: (next: ProductFilterDraft) => void;
}

export const ProductFilterFields = ({ values, ownersData, onChange }: ProductFilterFieldsProps) => {
  const tFilters = useTranslations("products.filters");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");
  const tCommon = useTranslations("common");

  const statusOptions = PRODUCT_STATUS_PRESETS.map((status) => ({
    value: status,
    label: tStatus(status),
  }));

  const pricingOptions = PRODUCT_PRICING_MODEL_PRESETS.map((model) => ({
    value: model,
    label: tPricing(model),
  }));

  const ownerOptions = (ownersData?.items ?? []).map((owner) => ({
    value: String(owner.id),
    label: owner.email ? `${owner.fullName} (${owner.email})` : owner.fullName,
  }));

  const canSelectOwner = Boolean(ownersData?.canListUsers && ownerOptions.length > 0);

  return (
    <div className="space-y-5">
      <FilterSelect
        label={tFilters("status")}
        value={values.status}
        onChange={(status) => onChange({ ...values, status })}
        options={statusOptions}
        placeholder={tFilters("status")}
        allLabel={tCommon("all")}
      />

      <FilterSelect
        label={tFilters("pricingModel")}
        value={values.pricingModel}
        onChange={(pricingModel) => onChange({ ...values, pricingModel })}
        options={pricingOptions}
        placeholder={tFilters("pricingModel")}
        allLabel={tCommon("all")}
      />

      {canSelectOwner ? (
        <FilterSelect
          label={tFilters("ownerUserId")}
          value={values.ownerUserId}
          onChange={(ownerUserId) => onChange({ ...values, ownerUserId })}
          options={ownerOptions}
          placeholder={tFilters("ownerUserId")}
          allLabel={tCommon("all")}
        />
      ) : (
        <FilterInput
          label={tFilters("ownerUserId")}
          type="number"
          min={1}
          step="1"
          placeholder={tFilters("ownerIdPlaceholder")}
          value={values.ownerUserId}
          onChange={(ownerUserId) => onChange({ ...values, ownerUserId })}
        />
      )}
    </div>
  );
};
