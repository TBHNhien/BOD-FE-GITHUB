"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";
import { RESOURCE_ROLE_STATUS_FILTERS } from "../constants/resource-role.constants";

interface ResourceRoleFilterFieldsProps {
  layout: "inline" | "stacked";
  status: string;
  onChange: (status: string) => void;
}

/** Lọc đang dùng / ngừng sử dụng — inline (≥1024px) và trong Drawer (<1024px). */
export const ResourceRoleFilterFields = ({
  layout,
  status,
  onChange,
}: ResourceRoleFilterFieldsProps) => {
  const t = useTranslations("resourceRoles");
  const isInline = layout === "inline";
  const options = RESOURCE_ROLE_STATUS_FILTERS.map((value) => ({
    value,
    label: t(`status.${value}`),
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
