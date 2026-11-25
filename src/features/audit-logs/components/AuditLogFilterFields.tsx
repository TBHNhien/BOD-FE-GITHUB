"use client";

import { useTranslations } from "next-intl";
import { AppButton, FilterInput, FilterSelect } from "@/shared/components";
import { joinCsv } from "../utils/audit-log.display";

export interface AuditLogFilterValues {
  category: string;
  actions: string;
  entityTables: string;
  entityId: string;
  fieldName: string;
  ipAddress: string;
  from: string;
  to: string;
  sortDir: string;
}

interface AuditLogFilterFieldsProps {
  layout: "inline" | "stacked";
  values: AuditLogFilterValues;
  actionOptions: readonly string[];
  entityTableOptions: readonly string[];
  onChange: (next: AuditLogFilterValues) => void;
  actionLabel: (action: string) => string;
  entityLabel: (table: string) => string;
}

const toggleCsvValue = (csv: string, value: string): string => {
  const set = new Set(
    csv
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean),
  );
  if (set.has(value)) set.delete(value);
  else set.add(value);
  return joinCsv([...set]);
};

export const AuditLogFilterFields = ({
  layout,
  values,
  actionOptions,
  entityTableOptions,
  onChange,
  actionLabel,
  entityLabel,
}: AuditLogFilterFieldsProps) => {
  const t = useTranslations("audits");
  const isInline = layout === "inline";

  if (isInline) {
    return (
      <FilterSelect
        value={values.category === "all" ? "" : values.category}
        onChange={(category) => onChange({ ...values, category: category || "all" })}
        options={[
          { value: "auth", label: t("categories.auth") },
          { value: "data", label: t("categories.data") },
        ]}
        placeholder={t("filters.category")}
        allLabel={t("categories.all")}
        className="w-48"
      />
    );
  }

  const selectedActions = new Set(
    values.actions
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean),
  );
  const selectedTables = new Set(
    values.entityTables
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean),
  );

  return (
    <div className="space-y-5">
      <FilterSelect
        label={t("filters.category")}
        value={values.category === "all" ? "" : values.category}
        onChange={(category) => onChange({ ...values, category: category || "all" })}
        options={[
          { value: "auth", label: t("categories.auth") },
          { value: "data", label: t("categories.data") },
        ]}
        placeholder={t("filters.category")}
        allLabel={t("categories.all")}
      />

      <div className="space-y-2">
        <p className="text-foreground text-xs font-semibold">{t("filters.actions")}</p>
        <div className="flex flex-wrap gap-2">
          {actionOptions.map((action) => (
            <AppButton
              key={action}
              type="button"
              size="sm"
              variant={selectedActions.has(action) ? "default" : "outline"}
              onClick={() =>
                onChange({ ...values, actions: toggleCsvValue(values.actions, action) })
              }
            >
              {actionLabel(action)}
            </AppButton>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-foreground text-xs font-semibold">{t("filters.entityTables")}</p>
        <div className="flex flex-wrap gap-2">
          {entityTableOptions.map((table) => (
            <AppButton
              key={table}
              type="button"
              size="sm"
              variant={selectedTables.has(table) ? "default" : "outline"}
              onClick={() =>
                onChange({
                  ...values,
                  entityTables: toggleCsvValue(values.entityTables, table),
                })
              }
            >
              {entityLabel(table)}
            </AppButton>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FilterInput
          label={t("filters.from")}
          type="date"
          value={values.from}
          onChange={(from) => onChange({ ...values, from })}
        />
        <FilterInput
          label={t("filters.to")}
          type="date"
          value={values.to}
          onChange={(to) => onChange({ ...values, to })}
        />
      </div>

      <FilterInput
        label={t("filters.entityId")}
        value={values.entityId}
        onChange={(entityId) => onChange({ ...values, entityId })}
        placeholder={t("placeholders.entityId")}
      />
      <FilterInput
        label={t("filters.fieldName")}
        value={values.fieldName}
        onChange={(fieldName) => onChange({ ...values, fieldName })}
        placeholder={t("placeholders.fieldName")}
      />
      <FilterInput
        label={t("filters.ipAddress")}
        value={values.ipAddress}
        onChange={(ipAddress) => onChange({ ...values, ipAddress })}
        placeholder={t("placeholders.ipAddress")}
      />
      <FilterSelect
        label={t("filters.sortDir")}
        value={values.sortDir === "desc" ? "" : values.sortDir}
        onChange={(sortDir) => onChange({ ...values, sortDir: sortDir || "desc" })}
        options={[{ value: "asc", label: t("sort.asc") }]}
        placeholder={t("filters.sortDir")}
        allLabel={t("sort.desc")}
      />
    </div>
  );
};
