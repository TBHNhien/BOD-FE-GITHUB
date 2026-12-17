"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Info, Layers, Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import {
  AppButton,
  FormSection,
  getProjectLogoUrl,
  InputField,
  LogoUploadField,
  MultiSelectField,
  SelectField,
  TextareaField,
} from "@/shared/components";
import { handleApiResponse } from "@/shared/api/handle-api";
import { IndustryFormDrawer } from "@/features/industries";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import { isClosedLifecycleStatus, PROJECT_LIFECYCLE_LIST } from "../../constants/project.constants";
import { useProjectScope } from "../../context/project-scope";
import { projectKeys, projectQueries } from "../../queries/project.queries";
import { LEGACY_MULTI_INDUSTRY, type ProjectFormValues } from "../../schemas/project.schema";
import { deleteProjectLogo, uploadProjectLogo } from "../../services/project.service";
import type { ProjectDetail } from "../../types/project.type";

interface ProjectGeneralSectionProps {
  project?: ProjectDetail;
  pendingLogoFile?: File | null;
  onPendingLogoChange?: (file: File | null) => void;
}

export const ProjectGeneralSection = ({
  project,
  pendingLogoFile = null,
  onPendingLogoChange,
}: ProjectGeneralSectionProps) => {
  const queryClient = useQueryClient();
  const tSections = useTranslations("projects.sections");
  const tStatus = useTranslations("projects.status");
  const tCommon = useTranslations("common");
  const tFields = useTranslations("projects.fields");
  const tHints = useTranslations("projects.hints");
  const { can } = usePermissions();
  // `/api/projects/lookups` cần Project.ReadAll; thiếu quyền thì dùng dữ liệu đã có trong chi tiết dự án.
  const { isDx, isDigitalTransformation } = useProjectScope();
  // Mỗi mục chỉ đưa khách hàng của nhóm mình vào dropdown (bỏ cờ nhóm = cả hai nhóm).
  const lookups = useQuery({
    ...projectQueries.lookups({ isDigitalTransformation }),
    enabled: can("Project.ReadAll"),
  });
  const [isIndustryDrawerOpen, setIndustryDrawerOpen] = useState(false);
  const [logoBusy, setLogoBusy] = useState(false);
  const { formState, setValue, watch } = useFormContext<ProjectFormValues>();
  const isReadOnly = Boolean(formState.disabled);

  const projectLogoUrl = project ? getProjectLogoUrl(project.id, project.logoFileId) : null;

  const invalidateProjectLogo = async () => {
    await Promise.all([
      queryClient.invalidateQueries({ queryKey: projectKeys.all }),
      queryClient.invalidateQueries({ queryKey: ["project-base"] }),
    ]);
  };

  const handleSelectLogo = async (file: File) => {
    if (!project) {
      onPendingLogoChange?.(file);
      return;
    }
    setLogoBusy(true);
    try {
      const res = await uploadProjectLogo(project.id, file);
      if (handleApiResponse(res)) {
        await invalidateProjectLogo();
      }
    } finally {
      setLogoBusy(false);
    }
  };

  const handleRemoveLogo = async () => {
    if (!project) {
      onPendingLogoChange?.(null);
      return;
    }
    setLogoBusy(true);
    try {
      const res = await deleteProjectLogo(project.id);
      if (handleApiResponse(res)) {
        await invalidateProjectLogo();
      }
    } finally {
      setLogoBusy(false);
    }
  };
  const selectedStatus = watch("status");
  const selectedIndustryId = watch("industryId");
  const hasLegacyMultiIndustry = selectedIndustryId === LEGACY_MULTI_INDUSTRY;
  const needsStatusReason =
    Boolean(project) &&
    isClosedLifecycleStatus(project!.status) &&
    selectedStatus !== project!.status;

  const catalogManagers = (lookups.data?.managers ?? []).map((manager) => ({
    value: String(manager.id),
    label: manager.name,
  }));
  const hasLinkedManager =
    project?.managerUserId != null &&
    !catalogManagers.some((manager) => manager.value === String(project.managerUserId));
  const managerOptions = [
    { value: "none", label: tHints("noManager") },
    ...catalogManagers,
    ...(hasLinkedManager
      ? [
          {
            value: String(project!.managerUserId),
            label: project!.managerName ?? `#${project!.managerUserId}`,
          },
        ]
      : []),
  ];

  // Mỗi khách hàng Chuyển Đổi Số là một option theo `id` (nhiều khách hàng có thể cùng tên, cùng tỉnh): hiện "Tên — Tỉnh/Thành".
  const catalogCustomers = (lookups.data?.customers ?? []).map((customer) => ({
    value: String(customer.id),
    label:
      isDx && customer.provinceName
        ? `${customer.name} — ${customer.provinceName}`
        : `${customer.code} — ${customer.name}`,
  }));
  const hasLinkedCustomer =
    project?.customerPartnerId != null &&
    !catalogCustomers.some((customer) => customer.value === String(project.customerPartnerId));
  const linkedCustomerOption = (() => {
    if (!hasLinkedCustomer || project?.customerPartnerId == null) return null;
    if (project.customer) {
      return {
        value: String(project.customerPartnerId),
        label: `${project.customer.code} — ${project.customer.name}`,
      };
    }
    return {
      value: String(project.customerPartnerId),
      label: `#${project.customerPartnerId}`,
    };
  })();
  const customerOptions = [
    { value: "none", label: tHints("noCustomer") },
    ...catalogCustomers,
    ...(linkedCustomerOption ? [linkedCustomerOption] : []),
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
      <div className="mb-4">
        <LogoUploadField
          label={tCommon("logo.projectLabel")}
          hint={
            project && !project.logoFileId && project.customerLogoFileId
              ? tCommon("logo.projectFallbackHint")
              : tCommon("logo.hint")
          }
          currentUrl={projectLogoUrl}
          pendingFile={project ? null : pendingLogoFile}
          fallbackIcon={Layers}
          alt={project?.name ?? tCommon("logo.projectLabel")}
          disabled={isReadOnly}
          loading={logoBusy}
          uploadLabel={tCommon("logo.upload")}
          replaceLabel={tCommon("logo.replace")}
          removeLabel={tCommon("logo.remove")}
          invalidTypeMessage={tCommon("logo.invalidType")}
          tooLargeMessage={tCommon("logo.tooLarge")}
          onSelectFile={handleSelectLogo}
          onRemove={handleRemoveLogo}
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <InputField<ProjectFormValues>
          name="code"
          label={tFields("code")}
          placeholder="VD: BOD-2026-01"
          required
          helperText={tHints("codeOptional")}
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

      <TextareaField<ProjectFormValues>
        name="objective"
        label={tFields("objective")}
        rows={3}
        placeholder={tHints("objectivePlaceholder")}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <SelectField<ProjectFormValues>
          name="customerPartnerId"
          label={isDx ? tFields("dxCustomer") : tFields("customer")}
          options={customerOptions}
          disabled={isReadOnly}
          required={isDx}
        />
        <SelectField<ProjectFormValues>
          name="managerUserId"
          label={tFields("manager")}
          options={managerOptions}
        />
      </div>

      <InputField<ProjectFormValues>
        name="customerRepresentativeName"
        label={tFields("customerRepresentative")}
        placeholder={tHints("customerRepresentativePlaceholder")}
        maxLength={200}
      />

      <MultiSelectField<ProjectFormValues>
        name="salesUserIds"
        label={tFields("sales")}
        options={(lookups.data?.salesAccounts ?? []).map((account) => ({
          value: account.id,
          label: account.name,
        }))}
        loading={lookups.isLoading}
        placeholder={tHints("salesPlaceholder")}
        searchPlaceholder={tHints("salesSearch")}
        emptyText={tHints("noSales")}
      />

      {/* Mục Chuyển đổi số không có ô lĩnh vực: BE xếp vào nhóm Chưa phân loại. */}
      {!isDx && (
        <div className="space-y-2">
          <SelectField<ProjectFormValues>
            name="industryId"
            label={tFields("industries")}
            placeholder={tHints("industryPlaceholder")}
            disabled={isReadOnly || lookups.isLoading}
            options={[
              { value: "none", label: tHints("noIndustry") },
              ...industryOptions.map((opt) => ({
                value: String(opt.value),
                label: opt.label,
              })),
            ]}
          />
          {hasLegacyMultiIndustry && (project?.industries.length ?? 0) > 1 && (
            <div className="border-warning/60 bg-warning-soft/35 text-foreground space-y-2 rounded-xl border px-3 py-2.5 text-xs">
              <p className="leading-relaxed font-medium">
                {tHints("multiIndustryWarning", {
                  names: project!.industries.map((ind) => ind.name).join(", "),
                })}
              </p>
              {!isReadOnly && (
                <div className="flex flex-wrap gap-1.5">
                  {project!.industries.map((ind) => (
                    <AppButton
                      key={ind.id}
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() =>
                        setValue("industryId", String(ind.id), {
                          shouldDirty: true,
                          shouldValidate: true,
                        })
                      }
                    >
                      {ind.name}
                    </AppButton>
                  ))}
                </div>
              )}
            </div>
          )}
          {Boolean(industryHelper) && (
            <p className="text-muted-foreground text-xs">{industryHelper}</p>
          )}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Can policy="Industry.Create" when={!isReadOnly}>
              <AppButton
                type="button"
                size="sm"
                variant="outline"
                leftIcon={<Plus className="size-3.5" />}
                onClick={() => setIndustryDrawerOpen(true)}
              >
                {tHints("addIndustry")}
              </AppButton>
            </Can>
          </div>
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
      )}

      <IndustryFormDrawer
        open={isIndustryDrawerOpen}
        onOpenChange={setIndustryDrawerOpen}
        record={null}
      />

      {Boolean(project) && (
        <div className="space-y-4">
          <SelectField<ProjectFormValues>
            name="status"
            label={tFields("lifecycleStatus")}
            options={PROJECT_LIFECYCLE_LIST.map((status) => ({
              value: status,
              label: tStatus(status),
            }))}
            required
          />
          {needsStatusReason && (
            <div className="space-y-1.5">
              <TextareaField<ProjectFormValues>
                name="statusChangeReason"
                label={tFields("statusChangeReason")}
                rows={3}
                placeholder={tHints("statusChangeReasonPlaceholder")}
                required
              />
              <p className="text-muted-foreground text-xs">
                {can("Project.DocumentCorrect")
                  ? tHints("statusChangeReasonHint")
                  : tHints("statusChangeReasonNeedCorrect")}
              </p>
            </div>
          )}
        </div>
      )}
    </FormSection>
  );
};
