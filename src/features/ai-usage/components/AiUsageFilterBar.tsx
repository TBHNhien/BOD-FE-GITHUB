"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { FilterDrawer, FilterSelect, FilterToolbar } from "@/shared/components";
import {
  AI_CUSTOMER_STAGES,
  AI_PROVIDERS,
  AI_USAGE_PERIODS,
} from "../constants/ai-usage.constants";
import type { AiUsageSearchParams, SetAiUsageSearchParams } from "../hooks/useAiUsageSearchParams";
import { aiUsageQueries } from "../queries/ai-usage.queries";
import type { AiCustomerStage, AiProvider } from "../types/ai-usage.type";

export type AiUsageFilterField = "stage" | "product" | "provider";

interface FilterDraft {
  stage: string;
  productId: string;
  provider: string;
}

interface AiUsageFilterBarProps {
  params: AiUsageSearchParams;
  setParams: SetAiUsageSearchParams;
  /** Tối đa 2 trường để giữ quy tắc lọc inline của `FilterToolbar`. */
  fields: readonly AiUsageFilterField[];
  searchPlaceholder: string;
}

const isStage = (value: string): value is AiCustomerStage =>
  AI_CUSTOMER_STAGES.some((stage) => stage === value);
const isProvider = (value: string): value is AiProvider =>
  AI_PROVIDERS.some((provider) => provider === value);

const toDraft = (params: AiUsageSearchParams): FilterDraft => ({
  stage: params.stage ?? "",
  productId: params.productId,
  provider: params.provider ?? "",
});

/** Thanh lọc chung cho các màn AI: kỳ thời gian + tìm kiếm + giai đoạn/sản phẩm/nhà cung cấp. */
export const AiUsageFilterBar = ({
  params,
  setParams,
  fields,
  searchPlaceholder,
}: AiUsageFilterBarProps) => {
  const t = useTranslations("ai.filters");
  const tPeriods = useTranslations("ai.periods");
  const tStages = useTranslations("ai.stages");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draft, setDraft] = useState<FilterDraft>(() => toDraft(params));

  const productOptionsQuery = useQuery({
    ...aiUsageQueries.products({ period: "month" }),
    enabled: fields.includes("product"),
  });

  const apply = (next: FilterDraft) =>
    void setParams({
      stage: isStage(next.stage) ? next.stage : null,
      productId: next.productId,
      provider: isProvider(next.provider) ? next.provider : null,
    });

  const renderFields = (
    layout: "inline" | "stacked",
    values: FilterDraft,
    onChange: (next: FilterDraft) => void,
  ) => {
    const isStacked = layout === "stacked";
    const widthClass = isStacked ? "w-full" : "w-48";
    return fields.map((field) => {
      if (field === "stage") {
        return (
          <FilterSelect
            key={field}
            label={isStacked ? t("stage") : undefined}
            value={values.stage}
            onChange={(stage) => onChange({ ...values, stage })}
            options={AI_CUSTOMER_STAGES.map((stage) => ({ value: stage, label: tStages(stage) }))}
            placeholder={t("stage")}
            allLabel={t("allStages")}
            className={widthClass}
          />
        );
      }
      if (field === "provider") {
        return (
          <FilterSelect
            key={field}
            label={isStacked ? t("provider") : undefined}
            value={values.provider}
            onChange={(provider) => onChange({ ...values, provider })}
            options={AI_PROVIDERS.map((provider) => ({ value: provider, label: provider }))}
            placeholder={t("provider")}
            allLabel={t("allProviders")}
            className={widthClass}
          />
        );
      }
      return (
        <FilterSelect
          key={field}
          label={isStacked ? t("product") : undefined}
          value={values.productId}
          onChange={(productId) => onChange({ ...values, productId })}
          options={(productOptionsQuery.data ?? []).map((product) => ({
            value: product.productId,
            label: product.name,
          }))}
          placeholder={t("product")}
          allLabel={t("allProducts")}
          className={widthClass}
        />
      );
    });
  };

  const activeFilterCount = [
    fields.includes("stage") && params.stage,
    fields.includes("product") && params.productId,
    fields.includes("provider") && params.provider,
  ].filter(Boolean).length;
  const current = toDraft(params);

  return (
    <>
      <FilterToolbar
        start={
          <FilterSelect
            value={params.period}
            onChange={(period) =>
              void setParams({
                period: AI_USAGE_PERIODS.find((item) => item === period) ?? "month",
              })
            }
            options={AI_USAGE_PERIODS.map((period) => ({ value: period, label: tPeriods(period) }))}
            showAllOption={false}
            className="w-52"
          />
        }
        searchValue={params.q}
        searchPlaceholder={searchPlaceholder}
        onSearchChange={(q) => void setParams({ q })}
        inlineFilters={fields.length > 0 ? renderFields("inline", current, apply) : undefined}
        activeFilterCount={activeFilterCount}
        onOpenFilter={
          fields.length > 0
            ? () => {
                setDraft(current);
                setDrawerOpen(true);
              }
            : undefined
        }
      />

      {fields.length > 0 && (
        <FilterDrawer
          open={drawerOpen}
          onOpenChange={setDrawerOpen}
          hasActiveDraft={Boolean(draft.stage || draft.productId || draft.provider)}
          onClear={() => {
            const empty = { stage: "", productId: "", provider: "" };
            setDraft(empty);
            apply(empty);
          }}
          onApply={() => apply(draft)}
        >
          {renderFields("stacked", draft, setDraft)}
        </FilterDrawer>
      )}
    </>
  );
};
