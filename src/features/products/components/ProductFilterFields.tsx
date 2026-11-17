"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";

interface ProductFilterFieldsProps {
  layout: "inline" | "stacked";
  layer: string;
  onChange: (nextLayer: string) => void;
}

export const ProductFilterFields = ({ layout, layer, onChange }: ProductFilterFieldsProps) => {
  const t = useTranslations("products");
  const tCommon = useTranslations("common");
  const isStacked = layout === "stacked";

  const layerOptions = [
    { value: "Common Layer", label: t("layerCommon") },
    { value: "Application Layer", label: t("layerApplication") },
  ];

  return (
    <FilterSelect
      label={isStacked ? t("layerPlaceholder") : undefined}
      value={layer}
      onChange={onChange}
      options={layerOptions}
      placeholder={t("layerPlaceholder")}
      allLabel={tCommon("all")}
      className={isStacked ? "w-full" : "w-52"}
    />
  );
};
