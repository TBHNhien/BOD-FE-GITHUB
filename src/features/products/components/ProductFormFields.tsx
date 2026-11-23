"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Globe, Package, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import { IndustryFormDrawer } from "@/features/industries";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  FormSection,
  MultiSelectField,
  InputField,
  SelectField,
  TextareaField,
  type SelectOption,
} from "@/shared/components";
import {
  NONE_SELECT_VALUE,
  PRODUCT_PRICING_MODEL_PRESETS,
  PRODUCT_STATUS_PRESETS,
} from "../constants/product.constants";
import { productQueries } from "../queries/product.queries";
import type { ProductFormValues } from "../schemas/product.schema";
import type { ProductIndustry, ProductOwnerOptionsResult } from "../types/product.type";

interface ProductFormFieldsProps {
  mode?: "create" | "edit";
  ownersData?: ProductOwnerOptionsResult;
  linkedIndustries?: readonly ProductIndustry[];
}

export const ProductFormFields = ({
  mode = "create",
  ownersData,
  linkedIndustries = [],
}: ProductFormFieldsProps) => {
  const tSections = useTranslations("products.sections");
  const tFields = useTranslations("products.fields");
  const tHints = useTranslations("products.hints");
  const tCommon = useTranslations("common");
  const tStatus = useTranslations("products.status");
  const tPricing = useTranslations("products.pricing");

  const { can } = usePermissions();
  const canReadIndustries = can("Industry.ReadAll");
  const [isIndustryDrawerOpen, setIndustryDrawerOpen] = useState(false);
  const { formState } = useFormContext<ProductFormValues>();
  const isReadOnly = Boolean(formState.disabled);
  // GET /api/industries cần Industry.ReadAll — thiếu quyền thì không gọi để tránh lỗi 403.
  const industriesQuery = useQuery({ ...productQueries.industries(), enabled: canReadIndustries });
  const industryOptions = useMemo(() => {
    const catalog = (industriesQuery.data ?? []).map((industry) => ({
      value: industry.id,
      label: industry.name,
      inactive: !industry.isActive,
    }));
    const known = new Set(catalog.map((option) => option.value));
    const linked = linkedIndustries
      .filter((industry) => !known.has(industry.id))
      .map((industry) => ({ value: industry.id, label: industry.name }));
    return [...catalog, ...linked];
  }, [industriesQuery.data, linkedIndustries]);
  const industryHelper = (() => {
    if (!canReadIndustries) return tHints("industriesNoPermission");
    if (industriesQuery.isError) return tHints("industriesLoadError");
    return tHints("industriesHelper");
  })();

  const watchedStatus = useWatch<ProductFormValues, "status">({ name: "status" });
  const watchedPricing = useWatch<ProductFormValues, "pricingModel">({ name: "pricingModel" });
  const watchedOwnerId = useWatch<ProductFormValues, "ownerUserId">({ name: "ownerUserId" });

  const statusOptions = useMemo<SelectOption[]>(() => {
    const base: SelectOption[] = PRODUCT_STATUS_PRESETS.map((st) => ({
      value: st,
      label: tStatus(st),
    }));
    if (watchedStatus && !(PRODUCT_STATUS_PRESETS as readonly string[]).includes(watchedStatus)) {
      base.unshift({ value: watchedStatus, label: watchedStatus });
    }
    return base;
  }, [tStatus, watchedStatus]);

  const pricingOptions = useMemo<SelectOption[]>(() => {
    const base: SelectOption[] = [
      { value: NONE_SELECT_VALUE, label: tHints("notSet") },
      ...PRODUCT_PRICING_MODEL_PRESETS.map((pm) => ({
        value: pm,
        label: tPricing(pm),
      })),
    ];
    if (
      watchedPricing &&
      watchedPricing !== NONE_SELECT_VALUE &&
      !(PRODUCT_PRICING_MODEL_PRESETS as readonly string[]).includes(watchedPricing)
    ) {
      base.push({ value: watchedPricing, label: watchedPricing });
    }
    return base;
  }, [tHints, tPricing, watchedPricing]);

  const ownerSelectOptions = useMemo<SelectOption[]>(() => {
    const base: SelectOption[] = [{ value: NONE_SELECT_VALUE, label: tHints("noOwner") }];
    const knownIds = new Set<string>();
    for (const owner of ownersData?.items ?? []) {
      const idStr = String(owner.id);
      knownIds.add(idStr);
      base.push({
        value: idStr,
        label: owner.email ? `${owner.fullName} (${owner.email})` : owner.fullName,
      });
    }
    if (watchedOwnerId && watchedOwnerId !== NONE_SELECT_VALUE && !knownIds.has(watchedOwnerId)) {
      base.push({
        value: watchedOwnerId,
        label: `#${watchedOwnerId}`,
      });
    }
    return base;
  }, [ownersData?.items, tHints, watchedOwnerId]);

  const canSelectOwner = Boolean(ownersData?.canListUsers);

  return (
    <div className="space-y-4">
      <FormSection
        title={tSections("generalTitle")}
        description={tSections("generalDescription")}
        icon={<Package className="size-5" />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {mode === "edit" ? (
            <InputField<ProductFormValues>
              name="code"
              label={tFields("code")}
              helperText={tCommon("codeReadOnly")}
              disabled
            />
          ) : (
            <div className="space-y-1.5">
              <p className="text-foreground text-sm font-medium">{tFields("code")}</p>
              <p className="text-muted-foreground text-sm">{tCommon("codeAutoGenerated")}</p>
            </div>
          )}
          <InputField<ProductFormValues>
            name="name"
            label={tFields("name")}
            placeholder={tHints("namePlaceholder")}
            required
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <SelectField<ProductFormValues>
            name="status"
            label={tFields("status")}
            options={statusOptions}
            required
          />
          <SelectField<ProductFormValues>
            name="pricingModel"
            label={tFields("pricingModel")}
            options={pricingOptions}
          />
          {canSelectOwner ? (
            <SelectField<ProductFormValues>
              name="ownerUserId"
              label={tFields("ownerUserId")}
              options={ownerSelectOptions}
            />
          ) : (
            <InputField<ProductFormValues>
              name="ownerUserId"
              label={tFields("ownerUserId")}
              placeholder={tHints("ownerIdPlaceholder")}
            />
          )}
        </div>

        <div className="space-y-2">
          <MultiSelectField<ProductFormValues>
            name="industryIds"
            label={tFields("industries")}
            options={industryOptions}
            loading={industriesQuery.isLoading}
            placeholder={tHints("industryPlaceholder")}
            searchPlaceholder={tHints("industrySearch")}
            helperText={industryHelper}
            emptyText={tHints("noIndustries")}
            inactiveLabel={tHints("industryInactive")}
          />
          <Can policy="Industry.Create" when={!isReadOnly}>
            <AppButton
              type="button"
              size="sm"
              variant="outline"
              leftIcon={<Plus className="size-3.5" />}
              onClick={() => setIndustryDrawerOpen(true)}
            >
              {tHints("addIndustry")}
            </AppButton>
          </Can>
          <IndustryFormDrawer
            open={isIndustryDrawerOpen}
            onOpenChange={setIndustryDrawerOpen}
            record={null}
          />
        </div>
      </FormSection>

      <FormSection
        title={tSections("detailsTitle")}
        description={tSections("detailsDescription")}
        icon={<Globe className="size-5" />}
      >
        <InputField<ProductFormValues>
          name="demoUrl"
          type="url"
          label={tFields("demoUrl")}
          placeholder={tHints("demoUrlPlaceholder")}
          helperText={tHints("demoUrlHelper")}
        />

        <TextareaField<ProductFormValues>
          name="description"
          rows={4}
          label={tFields("description")}
          placeholder={tHints("descriptionPlaceholder")}
        />
      </FormSection>
    </div>
  );
};
