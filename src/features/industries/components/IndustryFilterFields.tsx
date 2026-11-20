"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";
import { INDUSTRY_STATUS_FILTERS } from "../constants/industry.constants";

interface IndustryFilterFieldsProps {
  layout: "inline" | "stacked";
  status: string;
  onChange: (status: string) => void;
}

/** Lọc đang dùng / ngừng sử dụng — inline (≥1024px) và trong Drawer (<1024px). */
export const IndustryFilterFields = ({ layout, status, onChange }: IndustryFilterFieldsProps) => {
  const t = useTranslations("industries");
  const isInline = layout === "inline";
  const options = INDUSTRY_STATUS_FILTERS.map((value) => ({
    value,
    label: t(`statusFilter.${value}`),
  }));

  return (
    <FilterSelect
      label={isInline ? undefined : t("filters.status")}
      value={status}
      onChange={onChange}
      options={options}
      placeholder={t("filters.status")}
      allLabel={t("filters.allStatuses")}
      className={isInline ? "w-48" : undefined}
    />
  );
};
