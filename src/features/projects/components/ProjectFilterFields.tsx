"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useQuery } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import { FilterInput, FilterSelect } from "@/shared/components";
import { PROJECT_LIFECYCLE_LIST, PROJECT_SCHEDULE_LIST } from "../constants/project.constants";
import { useProjectScope } from "../context/project-scope";
import { projectQueries } from "../queries/project.queries";
import type { ProjectFilterDraft } from "../types/project.type";
import { getDongSymbol } from "@/shared/utils/active-locale";

interface ProjectFilterFieldsProps {
  values: ProjectFilterDraft;
  onChange: (next: ProjectFilterDraft) => void;
}

export const ProjectFilterFields = ({ values, onChange }: ProjectFilterFieldsProps) => {
  const tFilters = useTranslations("projects.filters");
  const tStatus = useTranslations("projects.status");
  const tSchedule = useTranslations("projects.schedule");
  const tCommon = useTranslations("common");
  const { isDx, isDigitalTransformation } = useProjectScope();
  const lookups = useQuery(projectQueries.lookups({ isDigitalTransformation }));
  // Tỉnh chỉ để lọc ở mục Chuyển đổi số (khách hàng Chuyển Đổi Số có tỉnh).
  const provinces = useQuery({ ...dxRevenueQueries.provinces(), enabled: isDx });

  const statusOptions = PROJECT_LIFECYCLE_LIST.map((status) => ({
    value: status,
    label: tStatus(status),
  }));
  const scheduleOptions = PROJECT_SCHEDULE_LIST.map((status) => ({
    value: status,
    label: tSchedule(status),
  }));
  const industryOptions = (lookups.data?.industries ?? []).map((industry) => ({
    value: String(industry.id),
    label: industry.name,
  }));
  const provinceOptions = (provinces.data ?? []).map((province) => ({
    value: String(province.id),
    label: province.name,
  }));
  const managerOptions = (lookups.data?.managers ?? []).map((manager) => ({
    value: String(manager.id),
    label: formatUserDisplayName({ fullName: manager.name, salutation: manager.salutation }),
  }));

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
        label={tFilters("schedule")}
        value={values.scheduleStatus}
        onChange={(scheduleStatus) => onChange({ ...values, scheduleStatus })}
        options={scheduleOptions}
        placeholder={tFilters("schedule")}
        allLabel={tCommon("all")}
      />
      {isDx ? (
        <FilterSelect
          label={tFilters("province")}
          value={values.provinceId}
          onChange={(provinceId) => onChange({ ...values, provinceId })}
          options={provinceOptions}
          placeholder={tFilters("province")}
          allLabel={tCommon("all")}
        />
      ) : (
        <FilterSelect
          label={tFilters("industry")}
          value={values.industryId}
          onChange={(industryId) => onChange({ ...values, industryId })}
          options={industryOptions}
          placeholder={tFilters("industry")}
          allLabel={tCommon("all")}
        />
      )}
      <FilterSelect
        label={tFilters("manager")}
        value={values.managerUserId}
        onChange={(managerUserId) => onChange({ ...values, managerUserId })}
        options={managerOptions}
        placeholder={tFilters("manager")}
        allLabel={tCommon("all")}
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FilterInput
          label={tFilters("minRevenue")}
          type="number"
          min={0}
          unit={getDongSymbol()}
          placeholder="0"
          value={values.minRevenue}
          onChange={(minRevenue) => onChange({ ...values, minRevenue })}
        />
        <FilterInput
          label={tFilters("maxRevenue")}
          type="number"
          min={0}
          unit={getDongSymbol()}
          placeholder="0"
          value={values.maxRevenue}
          onChange={(maxRevenue) => onChange({ ...values, maxRevenue })}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FilterInput
          label={tFilters("startFrom")}
          type="date"
          value={values.from}
          onChange={(from) => onChange({ ...values, from })}
        />
        <FilterInput
          label={tFilters("startTo")}
          type="date"
          value={values.to}
          onChange={(to) => onChange({ ...values, to })}
        />
      </div>
    </div>
  );
};
