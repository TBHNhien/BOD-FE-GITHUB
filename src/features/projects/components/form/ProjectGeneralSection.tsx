"use client";

import { useQuery } from "@tanstack/react-query";
import { Info, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  AppButton,
  ChipMultiSelectField,
  FormSection,
  InputField,
  SelectField,
  StatusBadge,
  TextareaField,
} from "@/shared/components";
import { LIFECYCLE_TONE } from "../../configs/project.columns";
import { projectQueries } from "../../queries/project.queries";
import type { ProjectFormValues } from "../../schemas/project.schema";
import type { ProjectDetail } from "../../types/project.type";
import type { ProjectFormMode } from "./project-form.types";

export const ProjectGeneralSection = ({
  mode,
  project,
}: {
  mode: ProjectFormMode;
  project?: ProjectDetail;
}) => {
  const tSections = useTranslations("projects.sections");
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");
  const tFields = useTranslations("projects.fields");
  const tHints = useTranslations("projects.hints");
  const lookups = useQuery(projectQueries.lookups());

  const managerOptions = [
    { value: "none", label: tHints("noManager") },
    ...(lookups.data?.managers ?? []).map((manager) => ({
      value: String(manager.id),
      label: manager.name,
    })),
  ];

  // Lĩnh vực đang liên kết luôn có nhãn, kể cả khi danh mục rỗng hoặc tải lỗi — không tự gỡ.
  const catalog = lookups.data?.industries ?? [];
  const catalogIds = new Set(catalog.map((industry) => industry.id));
  const industryOptions = [
    ...catalog,
    ...(project?.industries ?? []).filter((industry) => !catalogIds.has(industry.id)),
  ].map((industry) => ({ value: industry.id, label: industry.name }));
  const industryHelper = (() => {
    if (lookups.isError) return tHints("industriesLoadError");
    if (lookups.isSuccess && catalog.length === 0) return tHints("noIndustries");
    return undefined;
  })();

  return (
    <FormSection
      title={tSections("generalTitle")}
      description={tSections("generalDescription")}
      icon={<Info className="size-5" />}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField<ProjectFormValues>
          name="code"
          label={tFields("code")}
          placeholder="VD: MEBI-CRM-40"
          required
          disabled={mode === "edit"}
        />
        <InputField<ProjectFormValues>
          name="name"
          label={tFields("name")}
          placeholder="VD: Nền tảng MebiCRM Đa Ngành"
          required
        />
      </div>

      <TextareaField<ProjectFormValues>
        name="description"
        label={tFields("description")}
        rows={3}
        placeholder={tHints("descriptionPlaceholder")}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SelectField<ProjectFormValues>
          name="managerUserId"
          label={tFields("manager")}
          options={managerOptions}
        />
        <div className="space-y-2">
          <ChipMultiSelectField<ProjectFormValues>
            name="industryIds"
            label={tFields("industries")}
            options={industryOptions}
            loading={lookups.isLoading}
            helperText={industryOptions.length > 0 ? industryHelper : undefined}
            emptyText={industryHelper ?? tHints("noIndustrySelected")}
          />
          {lookups.isError && (
            <AppButton
              type="button"
              size="sm"
              variant="outline"
              loading={lookups.isFetching}
              leftIcon={<RotateCcw className="size-3.5" />}
              onClick={() => void lookups.refetch()}
            >
              {tCommon("retry")}
            </AppButton>
          )}
        </div>
      </div>

      {Boolean(project) && (
        <div className="space-y-1.5">
          <p className="text-foreground text-sm font-medium">{tFields("lifecycleStatus")}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge tone={LIFECYCLE_TONE[project!.status]} className="whitespace-nowrap">
              {tStatus(project!.status)}
            </StatusBadge>
            <span className="text-muted-foreground text-xs">{tHints("lifecycleReadOnly")}</span>
          </div>
        </div>
      )}
    </FormSection>
  );
};
