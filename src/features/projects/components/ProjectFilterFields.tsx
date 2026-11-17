"use client";

import { useTranslations } from "next-intl";
import { FilterInput, FilterSelect } from "@/shared/components";
import {
  BUSINESS_UNIT_OPTIONS,
  DOMAIN_OPTIONS,
  PROJECT_STATUS_LIST,
} from "../constants/project.constants";
import type { ProjectFilterDraft } from "../types/project.type";

interface ProjectFilterFieldsProps {
  layout: "inline" | "stacked";
  values: ProjectFilterDraft;
  onChange: (next: ProjectFilterDraft) => void;
}

export const ProjectFilterFields = ({ layout, values, onChange }: ProjectFilterFieldsProps) => {
  const tFilters = useTranslations("projects.filters");
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");

  const statusOptions = PROJECT_STATUS_LIST.map((st) => ({
    value: st,
    label: tStatus(st),
  }));

  const isStacked = layout === "stacked";

  return (
    <div className={isStacked ? "space-y-5" : "flex flex-wrap items-center gap-2.5"}>
      <FilterSelect
        label={isStacked ? tFilters("status") : undefined}
        value={values.status}
        onChange={(status) => onChange({ ...values, status })}
        options={statusOptions}
        placeholder={tFilters("status")}
        allLabel={tCommon("all")}
        className={isStacked ? undefined : "w-44"}
      />

      <FilterSelect
        label={isStacked ? tFilters("businessUnit") : undefined}
        value={values.businessUnit}
        onChange={(businessUnit) => onChange({ ...values, businessUnit })}
        options={BUSINESS_UNIT_OPTIONS}
        placeholder={tFilters("businessUnit")}
        allLabel={tCommon("all")}
        className={isStacked ? undefined : "w-44"}
      />

      {isStacked && (
        <>
          <FilterSelect
            label={tFilters("domain")}
            value={values.domain}
            onChange={(domain) => onChange({ ...values, domain })}
            options={DOMAIN_OPTIONS}
            placeholder={tFilters("domain")}
            allLabel={tCommon("all")}
          />

          <FilterInput
            label={tFilters("minValue")}
            type="number"
            min={0}
            step="0.5"
            placeholder="0"
            value={values.minValue}
            onChange={(minValue) => onChange({ ...values, minValue })}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-3">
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
        </>
      )}
    </div>
  );
};
