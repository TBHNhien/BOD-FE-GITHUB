"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";
import { ROLE_STATUS_FILTERS } from "../constants/role.constants";

interface RoleFilterFieldsProps {
  layout: "inline" | "stacked";
  status: string;
  onChange: (status: string) => void;
}

export const RoleFilterFields = ({ layout, status, onChange }: RoleFilterFieldsProps) => {
  const t = useTranslations("roles");
  const isInline = layout === "inline";
  const options = ROLE_STATUS_FILTERS.map((value) => ({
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
