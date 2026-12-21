"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { FileText, Plus, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DatePickerField,
  EmptyState,
  ErrorState,
  FormSection,
  InputField,
  MoneyField,
  SelectField,
  Skeleton,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import {
  isContractStatus,
  PROJECT_CONTRACT_STATUS_LIST,
  type ProjectContractStatus,
} from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import {
  CONTRACT_FORM_DEFAULTS,
  CONTRACT_FORM_FIELD_MAP,
  contractSchema,
  toContractFormValues,
  toContractWrite,
  type ContractFormValues,
} from "../schemas/project.schema";
import { getProjectById, upsertProjectContract } from "../services/project.service";
import type { ProjectDetail } from "../types/project.type";
import { buildContractAutofillValues } from "../utils/project-dossier.autofill";

export const ProjectContractTab = ({
  project,
  canUpdate,
}: {
  project: ProjectDetail;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.contract");
  const tPh = useTranslations("placeholders");
  const tStatus = useTranslations("projects.contractStatus");
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const { can } = usePermissions();
  const queryClient = useQueryClient();
  const projectId = String(project.id);
  const [isComposing, setIsComposing] = useState(false);

  const contractQuery = useQuery(projectQueries.contract(projectId));
  const lookupsQuery = useQuery({
    ...projectQueries.lookups({}),
    enabled: can("Project.ReadAll") || canUpdate,
  });
  const canEdit = canUpdate;

  const form = useForm<ContractFormValues>({
    resolver: zodResolver(contractSchema),
    disabled: !canEdit,
    defaultValues: CONTRACT_FORM_DEFAULTS,
  });

  const [status, currency] = useWatch({
    control: form.control,
    name: ["status", "currency"],
  });

  useEffect(() => {
    if (contractQuery.isSuccess && contractQuery.data) {
      form.reset(toContractFormValues(contractQuery.data), { keepDirtyValues: true });
    }
  }, [contractQuery.data, contractQuery.isSuccess, form]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: async (values) => {
      // Lấy revision mới nhất: hồ sơ dự án hoặc giai đoạn có thể vừa được lưu, revision đã tăng.
      const fresh = await getProjectById(projectId);
      const revision =
        fresh.data?.projectRevision ??
        contractQuery.data?.projectRevision ??
        project.projectRevision ??
        0;
      return upsertProjectContract(projectId, toContractWrite(values, revision));
    },
    fieldMapping: CONTRACT_FORM_FIELD_MAP,
    successMessage: tProjects("contractSaved"),
    onSuccess: async (saved) => {
      form.reset(toContractFormValues(saved));
      setIsComposing(false);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.contract(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.finances(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.financeLatest(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
        queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) }),
        queryClient.invalidateQueries({ queryKey: ["project-base"] }),
      ]);
    },
  });

  const lookupStatuses = (lookupsQuery.data?.projectContractStatuses ?? []).filter(
    isContractStatus,
  );
  const statusCodes: ProjectContractStatus[] = [
    ...(lookupStatuses.length > 0 ? lookupStatuses : PROJECT_CONTRACT_STATUS_LIST),
  ];
  if (status && isContractStatus(status) && !statusCodes.includes(status)) {
    statusCodes.push(status);
  }
  const statusOptions = statusCodes.map((code) => ({
    value: code,
    label: tStatus.has(code) ? tStatus(code) : code,
  }));

  const currencyLocked = Boolean(project.latestFinance);
  if (contractQuery.isPending) {
    return <Skeleton className="h-64 w-full rounded-2xl" />;
  }

  if (contractQuery.isError) {
    return <ErrorState error={contractQuery.error} onRetry={() => void contractQuery.refetch()} />;
  }

  // Khi đã có hợp đồng từ BE thì luôn hiện form; isComposing chỉ dùng lúc thêm mới.
  const showForm = contractQuery.data !== null || isComposing;

  if (!showForm) {
    return (
      <EmptyState
        title={t("emptyTitle")}
        description={t("emptyDescription")}
        action={
          canUpdate ? (
            <AppButton
              type="button"
              leftIcon={<Plus className="size-4" />}
              onClick={() => {
                form.reset({
                  ...CONTRACT_FORM_DEFAULTS,
                  name: project.name,
                  currency: "VND",
                });
                setIsComposing(true);
              }}
            >
              {t("add")}
            </AppButton>
          ) : undefined
        }
      />
    );
  }

  return (
    <>
      <FormProvider {...form}>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canEdit) submitForm();
          }}
        >
          <FormSection title={t("formTitle")} icon={<FileText className="size-5" />}>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <InputField<ContractFormValues>
                name="contractNumber"
                placeholder={tPh("contractNumber")}
                label={t("fields.contractNumber")}
                required
              />
              <InputField<ContractFormValues>
                name="name"
                placeholder={tPh("contractName")}
                label={t("fields.name")}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <MoneyField<ContractFormValues>
                name="contractValue"
                tooltip={tTip("project.contractValue")}
                placeholder={tPh("money")}
                label={t("fields.contractValue")}
                currency={currency || "VND"}
                required
              />
              <InputField<ContractFormValues>
                name="currency"
                placeholder={tPh("currency")}
                label={t("fields.currency")}
                disabled={currencyLocked || !canEdit}
                required
              />
              <SelectField<ContractFormValues>
                name="status"
                label={t("fields.status")}
                options={statusOptions}
                disabled={!canEdit}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <DatePickerField<ContractFormValues>
                name="signedDate"
                tooltip={tTip("project.signedDate")}
                label={t("fields.signedDate")}
                required={status !== "DRAFT"}
              />
              <DatePickerField<ContractFormValues>
                name="effectiveDate"
                label={t("fields.effectiveDate")}
                required={status === "EFFECTIVE"}
              />
            </div>

            {canEdit && (
              <div className="border-border flex flex-wrap items-center justify-end gap-2 border-t pt-4">
                <AppButton
                  type="button"
                  variant="outline"
                  leftIcon={<Zap className="text-warning size-4" />}
                  onClick={() => form.reset(buildContractAutofillValues(project.name))}
                >
                  {tCommon("autofill")}
                </AppButton>
                {isComposing && contractQuery.data === null && (
                  <AppButton
                    type="button"
                    variant="outline"
                    onClick={() => {
                      form.reset(CONTRACT_FORM_DEFAULTS);
                      setIsComposing(false);
                    }}
                  >
                    {tCommon("cancel")}
                  </AppButton>
                )}
                <AppButton type="submit" loading={isPending} leftIcon={<Save className="size-4" />}>
                  {t("save")}
                </AppButton>
              </div>
            )}
          </FormSection>
        </form>
      </FormProvider>
    </>
  );
};
