"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Info, Layers, Plus, RotateCcw } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext } from "react-hook-form";
import {
  AppButton,
  FieldLabel,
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
import { ProjectContactsField } from "./ProjectContactsField";
import { tm } from "@/shared/utils/message.utils";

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
  const tTips = useTranslations("projects.tooltips");
  const tTip = useTranslations("fieldTooltips");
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
  const selectedCustomerId = Number(watch("customerPartnerId"));
  const selectedCustomer =
    lookups.data?.customers?.find((customer) => customer.id === selectedCustomerId) ??
    (selectedCustomerId === project?.customerPartnerId ? project.customer : null);
  const selectedIndustryId = watch("industryId");
  const hasLegacyMultiIndustry = selectedIndustryId === LEGACY_MULTI_INDUSTRY;
  const needsStatusReason =
    Boolean(project) &&
    isClosedLifecycleStatus(project!.status) &&
    selectedStatus !== project!.status;

  // Mỗi khách hàng Chuyển Đổi Số là một option theo `id` (nhiều khách hàng có thể cùng tên, cùng tỉnh): hiện "Tên — Tỉnh/Thành".
  const catalogCustomers = (lookups.data?.customers ?? []).map((customer) => ({
    value: String(customer.id),
    label:
      isDx && customer.provinceName ? `${customer.name} — ${customer.provinceName}` : customer.name,
  }));
  const hasLinkedCustomer =
    project?.customerPartnerId != null &&
    !catalogCustomers.some((customer) => customer.value === String(project.customerPartnerId));
  const linkedCustomerOption = (() => {
    if (!hasLinkedCustomer || project?.customerPartnerId == null) return null;
    if (project.customer) {
      return {
        value: String(project.customerPartnerId),
        label: project.customer.name,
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
    <FormSection title={tSections("generalTitle")} icon={<Info className="size-5" />}>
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
      {/* Lưới 1 → 2 → 3 cột: ô ngắn đứng cạnh nhau để không bỏ trống nửa hàng. */}
      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2 xl:grid-cols-3">
        <InputField<ProjectFormValues>
          name="name"
          label={tFields("name")}
          placeholder={tm("labels.projects.eGMebicrmMultiIndustryPlatform")}
          required
        />
        {Boolean(project) && (
          <SelectField<ProjectFormValues>
            name="status"
            tooltip={tTip("project.status")}
            label={tFields("lifecycleStatus")}
            options={PROJECT_LIFECYCLE_LIST.map((status) => ({
              value: status,
              label: tStatus(status),
            }))}
            required
          />
        )}
        <SelectField<ProjectFormValues>
          name="customerPartnerId"
          tooltip={tTip("project.customer")}
          label={isDx ? tFields("dxCustomer") : tFields("customer")}
          options={customerOptions}
          onValueChange={() =>
            setValue("contactIds", [], { shouldDirty: true, shouldValidate: true })
          }
          disabled={isReadOnly}
          required={isDx}
        />
        <div className="space-y-1.5">
          <FieldLabel
            htmlFor="customer-representative"
            label={tFields("customerRepresentative")}
            tooltip={tTips("customerRepresentative")}
          />
          <output
            id="customer-representative"
            className="text-foreground block py-2 text-sm font-semibold wrap-anywhere"
          >
            {selectedCustomer?.representativeName || "—"}
          </output>
        </div>
        <ProjectContactsField project={project} />
        <MultiSelectField<ProjectFormValues>
          name="salesUserIds"
          label={tFields("sales")}
          tooltip={tTips("sales")}
          options={(lookups.data?.salesAccounts ?? []).map((account) => ({
            value: account.id,
            label: formatUserDisplayName({
              fullName: account.name,
              salutation: account.salutation,
            }),
          }))}
          loading={lookups.isLoading}
          placeholder={tHints("salesPlaceholder")}
          searchPlaceholder={tHints("salesSearch")}
          emptyText={tHints("noSales")}
        />
        <div className="space-y-2">
          <SelectField<ProjectFormValues>
            name="industryId"
            label={tFields("industries")}
            tooltip={tTips("industry")}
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
      </div>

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

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <TextareaField<ProjectFormValues>
          name="description"
          tooltip={tTip("project.description")}
          label={tFields("description")}
          rows={3}
          placeholder={tHints("descriptionPlaceholder")}
        />
        <TextareaField<ProjectFormValues>
          name="objective"
          tooltip={tTip("project.objective")}
          label={tFields("objective")}
          rows={3}
          placeholder={tHints("objectivePlaceholder")}
        />
      </div>

      <IndustryFormDrawer
        open={isIndustryDrawerOpen}
        onOpenChange={setIndustryDrawerOpen}
        record={null}
      />
    </FormSection>
  );
};
