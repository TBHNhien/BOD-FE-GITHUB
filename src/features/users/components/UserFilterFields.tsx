"use client";

import { useTranslations } from "next-intl";
import { FilterSelect } from "@/shared/components";
import { USER_STATUS_FILTERS } from "../constants/user.constants";

interface RoleOption {
  value: string;
  label: string;
}

interface UserFilterFieldsProps {
  layout: "inline" | "stacked";
  status: string;
  roleId: string;
  roleOptions: RoleOption[];
  showRoleFilter: boolean;
  onStatusChange: (status: string) => void;
  onRoleChange: (roleId: string) => void;
}

export const UserFilterFields = ({
  layout,
  status,
  roleId,
  roleOptions,
  showRoleFilter,
  onStatusChange,
  onRoleChange,
}: UserFilterFieldsProps) => {
  const t = useTranslations("users");
  const isInline = layout === "inline";
  const statusOptions = USER_STATUS_FILTERS.map((value) => ({
    value,
    label: t(`statusFilter.${value}`),
  }));

  return (
    <>
      <FilterSelect
        label={isInline ? undefined : t("filters.status")}
        value={status}
        onChange={onStatusChange}
        options={statusOptions}
        placeholder={t("filters.status")}
        allLabel={t("filters.allStatuses")}
        className={isInline ? "w-44" : undefined}
      />
      {showRoleFilter && (
        <FilterSelect
          label={isInline ? undefined : t("filters.role")}
          value={roleId}
          onChange={onRoleChange}
          options={roleOptions}
          placeholder={t("filters.role")}
          allLabel={t("filters.allRoles")}
          className={isInline ? "w-52" : undefined}
        />
      )}
    </>
  );
};
