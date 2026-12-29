"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, XCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import { productQueries } from "@/features/products";
import {
  ProjectContactPicker,
  saveProjectContactSelection,
  projectKeys,
} from "@/features/projects";
import { saasCategoryKeys, saasCategoryQueries } from "@/features/saas-categories";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DatePickerField,
  FormDrawer,
  InputField,
  MoneyField,
  SelectField,
  TextareaField,
  toast,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useFormAction } from "@/shared/hooks/use-form-action";
import type { ApiResponse } from "@/shared/types/api.type";
import {
  CRM_CLOSE_WON_BILLING_CYCLES,
  CRM_CLOSE_WON_SAAS_STATUSES,
  normalizeLeadNeedType,
} from "../constants/crm.constants";
import { crmKeys, crmQueries, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type {
  CrmCloseWonBillingCycle,
  CrmCloseWonPayload,
  CrmCloseWonResult,
  CrmCloseWonSaasStatus,
  CrmLeadNeedType,
  CrmOpportunityDetail,
} from "../types/crm.type";

import { closeWonWithContacts, type CloseWonCheckpoint } from "../utils/close-won-contacts";

const validationFail = (message: string): ApiResponse<CrmCloseWonResult> => ({
  result: false,
  data: null as unknown as CrmCloseWonResult,
  message,
  statusCode: 400,
});

const NONE_VALUE = "__none__";
const todayIso = () => new Date().toISOString().slice(0, 10);

const closeWonSchema = z.object({
  finalValue: z
    .string()
    .trim()
    .refine((v) => v !== "" && Number(v) >= 0, "validation.crm.enterAValidClosingValue"),
  closedAt: z.string().trim().min(1, "validation.crm.selectAClosingDate"),
  projectId: z.string(),
  contactIds: z
    .array(z.number().int().positive())
    .refine((ids) => new Set(ids).size === ids.length),
  projectName: z.string().trim().optional(),
  projectDescription: z.string().trim().optional(),
  projectStartDate: z.string().trim().optional(),
  managerUserId: z.string(),
  provinceId: z.string(),
  productId: z.string(),
  saasCategoryId: z.string(),
  billingCycle: z.string(),
  mrr: z.string().optional(),
  cost: z
    .string()
    .regex(/^\d{0,15}$/)
    .optional(),
  commissionAmount: z
    .string()
    .regex(/^\d{0,15}$/)
    .optional(),
  costNote: z.string().trim().max(2000).optional(),
  saasStartDate: z.string().trim().optional(),
  saasEndDate: z.string().trim().optional(),
  saasStatus: z.string(),
  notes: z.string().trim().optional(),
});

const closeLostSchema = z.object({
  lostReason: z.string().trim().min(1, "validation.crm.enterTheReasonForTheLoss"),
  closedAt: z.string().trim().min(1, "validation.crm.selectACloseDate"),
});

type CloseWonValues = z.infer<typeof closeWonSchema>;
type CloseLostValues = z.infer<typeof closeLostSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

const toOptionalMoney = (value: string | undefined): number | null => {
  if (!value?.trim()) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const resolveNeedBranch = (opportunity: CrmOpportunityDetail): CrmLeadNeedType | null =>
  normalizeLeadNeedType(opportunity.needDescription);

interface OpportunityCloseDrawerProps {
  mode: "won" | "lost" | null;
  onClose: () => void;
  opportunity: CrmOpportunityDetail;
}

export const OpportunityCloseDrawer = ({
  mode,
  onClose,
  opportunity,
}: OpportunityCloseDrawerProps) => {
  const t = useTranslations("crm");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tFinance = useTranslations("crm.opportunities.saasCostForm");
  const tSubscription = useTranslations("dataEntry.saas.fields");
  const tBilling = useTranslations("saasCategories.billingCycle");
  const tTip = useTranslations("fieldTooltips");
  const router = useRouter();
  const queryClient = useQueryClient();
  const { can } = usePermissions();

  const checkpoint = useRef<CloseWonCheckpoint>({});
  const closeSession = useRef<string | null>(null);
  const [awaitingContacts, setAwaitingContacts] = useState(false);
  const canSaveContacts = can("Project.Read") && can("Project.Update");
  const needBranch = resolveNeedBranch(opportunity);
  const isProjectBranch = needBranch === "PROJECT" || needBranch === "DIGITAL_TRANSFORMATION";
  const isSaasBranch = needBranch === "SAAS";
  const isDxBranch = needBranch === "DIGITAL_TRANSFORMATION";

  const { projects, owners } = useCrmLookups({
    unlinkedProjects: mode === "won" && isProjectBranch,
    owners: mode === "won" && isProjectBranch,
  });

  const partnerQuery = useQuery({
    ...crmQueries.customer360(opportunity.partnerId ?? 0),
    enabled:
      mode === "won" && isDxBranch && Boolean(opportunity.partnerId) && can("CrmCustomer.Read"),
  });
  const partnerNeedsProvince =
    isDxBranch &&
    Boolean(opportunity.partnerId) &&
    partnerQuery.data?.isDigitalTransformation !== true;

  const provincesQuery = useQuery({
    ...dxRevenueQueries.provinces(),
    enabled: mode === "won" && partnerNeedsProvince,
  });

  const productsQuery = useQuery({
    ...productQueries.list({ page: 1, pageSize: 100, status: "Active" }),
    enabled: mode === "won" && isSaasBranch && can("Product.ReadAll"),
  });

  const wonForm = useForm<CloseWonValues>({
    resolver: zodResolver(closeWonSchema),
    defaultValues: {
      contactIds: [],
      finalValue: String(opportunity.expectedValue ?? 0),
      closedAt: todayIso(),
      projectId: opportunity.projectId ? String(opportunity.projectId) : NONE_VALUE,
      projectName: opportunity.name,
      projectDescription: opportunity.notes ?? "",
      projectStartDate: todayIso(),
      managerUserId: NONE_VALUE,
      provinceId: NONE_VALUE,
      productId: opportunity.saasProductId ? String(opportunity.saasProductId) : NONE_VALUE,
      saasCategoryId: opportunity.saasCategoryId ? String(opportunity.saasCategoryId) : NONE_VALUE,
      billingCycle: NONE_VALUE,
      mrr: "",
      saasStartDate: todayIso(),
      saasEndDate: "",
      saasStatus: "NEW",
      notes: "",
    },
  });

  const lostForm = useForm<CloseLostValues>({
    resolver: zodResolver(closeLostSchema),
    defaultValues: {
      lostReason: "",
      closedAt: todayIso(),
    },
  });

  const { dirtyFields } = wonForm.formState;
  const selectedProjectId = useWatch({ control: wonForm.control, name: "projectId" });
  const selectedProductId = useWatch({ control: wonForm.control, name: "productId" });
  const selectedCategoryId = useWatch({ control: wonForm.control, name: "saasCategoryId" });
  const isLinkExisting = Boolean(selectedProjectId && selectedProjectId !== NONE_VALUE);
  const productIdNum = toOptionalNumber(selectedProductId ?? NONE_VALUE);

  const categoriesQuery = useQuery({
    ...saasCategoryQueries.list({
      productId: productIdNum ?? undefined,
      isActive: true,
    }),
    enabled: mode === "won" && isSaasBranch && productIdNum != null,
  });

  useEffect(() => {
    const session = mode ? `${mode}:${opportunity.id}` : null;
    if (closeSession.current === session) return;
    closeSession.current = session;
    checkpoint.current = {};
    setAwaitingContacts(false);
    if (mode === "won") {
      wonForm.reset({
        contactIds: [],
        finalValue: String(opportunity.expectedValue ?? 0),
        closedAt: todayIso(),
        projectId: opportunity.projectId ? String(opportunity.projectId) : NONE_VALUE,
        projectName: opportunity.name,
        projectDescription: opportunity.notes ?? "",
        projectStartDate: todayIso(),
        managerUserId: opportunity.ownerUserId ? String(opportunity.ownerUserId) : NONE_VALUE,
        provinceId: NONE_VALUE,
        productId: opportunity.saasProductId ? String(opportunity.saasProductId) : NONE_VALUE,
        saasCategoryId: opportunity.saasCategoryId
          ? String(opportunity.saasCategoryId)
          : NONE_VALUE,
        billingCycle: NONE_VALUE,
        mrr: "",
        saasStartDate: todayIso(),
        saasEndDate: "",
        saasStatus: "NEW",
        notes: "",
      });
    } else if (mode === "lost") {
      lostForm.reset({ lostReason: "", closedAt: todayIso() });
    }
  }, [lostForm, mode, opportunity, wonForm]);

  useEffect(() => {
    if (!isSaasBranch) return;
    if (!selectedProductId || selectedProductId === NONE_VALUE) {
      wonForm.setValue("saasCategoryId", NONE_VALUE);
      return;
    }
    const categories = categoriesQuery.data ?? [];
    const current = selectedCategoryId;
    if (
      current &&
      current !== NONE_VALUE &&
      categories.some((item) => String(item.id) === current)
    ) {
      return;
    }
    wonForm.setValue("saasCategoryId", NONE_VALUE);
  }, [categoriesQuery.data, isSaasBranch, selectedCategoryId, selectedProductId, wonForm]);

  useEffect(() => {
    if (!isSaasBranch) return;
    const categories = categoriesQuery.data ?? [];
    const category = categories.find((item) => String(item.id) === selectedCategoryId);
    if (!category) return;
    wonForm.setValue("billingCycle", category.billingCycle);
  }, [categoriesQuery.data, isSaasBranch, selectedCategoryId, wonForm]);

  const invalidateAll = (result?: CrmCloseWonResult | null) => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.lookups("projects") });
    void queryClient.invalidateQueries({ queryKey: projectKeys.all });
    void queryClient.invalidateQueries({ queryKey: projectKeys.lookups() });
    void queryClient.invalidateQueries({ queryKey: ["partners"] });
    if (result?.saasSubscriptionCreated || result?.saasSubscriptionId) {
      void queryClient.invalidateQueries({ queryKey: ["data-entry"] });
      void queryClient.invalidateQueries({ queryKey: saasCategoryKeys.all });
      void queryClient.invalidateQueries({ queryKey: ["saas"] });
      void queryClient.invalidateQueries({ queryKey: ["saas-contracts"] });
      void queryClient.invalidateQueries({ queryKey: ["dashboard"] });
      void queryClient.invalidateQueries({ queryKey: ["company-expenses"] });
    }
    if (needBranch === "DIGITAL_TRANSFORMATION" && result?.projectCreated) {
      void queryClient.invalidateQueries({ queryKey: ["gov-dx"] });
    }
  };

  const wonAction = useFormAction<CloseWonValues, CrmCloseWonResult>({
    form: wonForm,
    showSuccess: false,
    action: async (values) => {
      const base: CrmCloseWonPayload = {
        finalValue: Number(values.finalValue) || 0,
        closedAt: values.closedAt,
        notes: values.notes?.trim() || null,
      };

      if (isProjectBranch) {
        const projectId = toOptionalNumber(values.projectId);
        const provinceId = partnerNeedsProvince ? toOptionalNumber(values.provinceId) : null;
        if (partnerNeedsProvince && !provinceId) {
          const message = t("opportunities.validation.provinceRequired");
          wonForm.setError("provinceId", { type: "manual", message });
          return Promise.resolve(validationFail(message));
        }
        const saveSelection =
          !projectId &&
          canSaveContacts &&
          (values.contactIds.length > 0 || Boolean(dirtyFields.contactIds));
        return closeWonWithContacts({
          checkpoint: checkpoint.current,
          close: () =>
            crmService.closeWonOpportunity(opportunity.id, {
              ...base,
              projectId,
              projectName: projectId ? null : values.projectName?.trim() || null,
              projectDescription: projectId ? null : values.projectDescription?.trim() || null,
              projectStartDate: projectId ? null : values.projectStartDate?.trim() || null,
              managerUserId: projectId ? null : toOptionalNumber(values.managerUserId),
              provinceId,
            }),
          saveContacts: saveProjectContactSelection,
          contactIds: values.contactIds,
          saveSelection,
          onClosed: () => setAwaitingContacts(true),
        });
      }

      if (isSaasBranch) {
        const productId = toOptionalNumber(values.productId);
        if (!productId) {
          const message = t("opportunities.validation.saasProductRequired");
          wonForm.setError("productId", { type: "manual", message });
          return Promise.resolve(validationFail(message));
        }
        const saasCategoryId = toOptionalNumber(values.saasCategoryId);
        if (!saasCategoryId) {
          const message = t("opportunities.validation.saasCategoryRequired");
          wonForm.setError("saasCategoryId", { type: "manual", message });
          return Promise.resolve(validationFail(message));
        }
        const billingCycle =
          values.billingCycle && values.billingCycle !== NONE_VALUE
            ? (values.billingCycle as CrmCloseWonBillingCycle)
            : null;
        const saasStatus =
          values.saasStatus && values.saasStatus !== NONE_VALUE
            ? (values.saasStatus as CrmCloseWonSaasStatus)
            : "NEW";
        return crmService.closeWonOpportunity(opportunity.id, {
          ...base,
          productId,
          saasCategoryId,
          billingCycle,
          mrr: toOptionalMoney(values.mrr),
          cost: toOptionalMoney(values.cost),
          costNote: values.costNote?.trim() || null,
          commissionAmount: toOptionalMoney(values.commissionAmount),
          saasStartDate: values.saasStartDate?.trim() || values.closedAt,
          saasEndDate: values.saasEndDate?.trim() || null,
          saasStatus,
        });
      }

      return crmService.closeWonOpportunity(opportunity.id, base);
    },
    onSuccess: (data) => {
      invalidateAll(data);
      onClose();

      if (data?.partnerActivated) {
        toast.success(t("opportunities.closeWonPartnerActivated", { name: data.partnerName }));
      }

      if (data?.saasSubscriptionCreated && data.saasSubscriptionId) {
        toast.success(
          t("opportunities.closeWonSaasCreated", {
            name: data.saasProductName ?? data.saasCategoryName ?? String(data.saasSubscriptionId),
          }),
        );
        if (data.partnerId) {
          router.push(PATHS.CRM.CUSTOMER_DETAIL(data.partnerId));
        }
        return;
      }

      if (data?.projectCreated && data.projectId) {
        toast.success(
          t("opportunities.closeWonProjectCreated", {
            name: data.projectName ?? String(data.projectId),
          }),
        );
        router.push(PATHS.PROJECTS.DETAIL(data.projectId));
        return;
      }

      if (data?.projectId) {
        toast.success(t("opportunities.closeWonProjectLinked"));
        router.push(PATHS.PROJECTS.DETAIL(data.projectId));
        return;
      }

      if (!data?.partnerActivated) {
        toast.success(
          data?.partnerCreated
            ? t("opportunities.closeWonCreated", { name: data.partnerName })
            : t("opportunities.closeWonSuccess"),
        );
      }

      if (data?.partnerId) {
        router.push(PATHS.CRM.CUSTOMER_DETAIL(data.partnerId));
      }
    },
  });

  const lostAction = useFormAction<CloseLostValues, null>({
    form: lostForm,
    action: (values) =>
      crmService.closeLostOpportunity(opportunity.id, {
        lostReason: values.lostReason.trim(),
        closedAt: values.closedAt,
      }),
    successMessage: t("opportunities.closeLostSuccess"),
    onSuccess: () => {
      invalidateAll();
      onClose();
    },
  });

  if (mode === "won") {
    const formId = "crm-close-won-form";
    const products = productsQuery.data?.items ?? [];
    const categories = categoriesQuery.data ?? [];
    const provinces = provincesQuery.data ?? [];

    return (
      <FormDrawer
        open
        onOpenChange={(open) => {
          if (!open && !wonAction.isPending) {
            if (awaitingContacts) invalidateAll(checkpoint.current.response?.data);
            onClose();
          }
        }}
        title={t("opportunities.closeWonTitle")}
        description={opportunity.name}
        icon={<CheckCircle2 className="size-4" aria-hidden />}
        footer={
          <>
            <AppButton
              type="button"
              variant="outline"
              disabled={wonAction.isPending}
              onClick={() => {
                if (awaitingContacts) invalidateAll(checkpoint.current.response?.data);
                onClose();
              }}
            >
              {tCommon("cancel")}
            </AppButton>
            <AppButton type="submit" form={formId} variant="default" loading={wonAction.isPending}>
              {t(awaitingContacts ? "opportunities.contactsRetry" : "opportunities.closeWonSubmit")}
            </AppButton>
          </>
        }
      >
        <FormProvider {...wonForm}>
          <form
            id={formId}
            onSubmit={(e) => {
              e.preventDefault();
              wonAction.submitForm();
            }}
            className="space-y-4"
          >
            <fieldset disabled={wonAction.isPending || awaitingContacts} className="space-y-4">
              <MoneyField
                name="finalValue"
                tooltip={t("tooltips.finalValue")}
                placeholder={tPh("money")}
                label={t("opportunities.fields.finalValue")}
                required
              />
              <DatePickerField
                name="closedAt"
                tooltip={t("tooltips.closedAt")}
                label={t("opportunities.fields.closedAt")}
                required
              />
              <p className="text-muted-foreground text-xs">
                {t("opportunities.hints.closeWonCustomer", {
                  name: opportunity.partnerName ?? opportunity.leadCompanyName ?? "—",
                })}
              </p>
              {needBranch ? (
                <p className="text-muted-foreground text-xs">
                  {t("opportunities.hints.closeWonNeed", {
                    need: opportunity.needDescriptionLabel || t(`enums.leadNeed.${needBranch}`),
                  })}
                </p>
              ) : null}

              {isProjectBranch ? (
                <>
                  <div className="space-y-1.5">
                    <SelectField
                      name="projectId"
                      tooltip={tTip("crm.closeWonProject")}
                      label={t("opportunities.fields.project")}
                      searchable
                      options={[
                        { value: NONE_VALUE, label: t("opportunities.projectCreateNew") },
                        ...projects.map((item) => ({
                          value: String(item.id),
                          label: item.label,
                        })),
                      ]}
                    />
                    <p className="text-muted-foreground text-xs">
                      {t("opportunities.hints.projectMode")}
                    </p>
                  </div>
                  {!isLinkExisting ? (
                    <>
                      <InputField
                        name="projectName"
                        tooltip={tTip("crm.closeWonProjectName")}
                        placeholder={tPh("projectName")}
                        label={t("opportunities.fields.projectName")}
                      />
                      <TextareaField
                        name="projectDescription"
                        placeholder={tPh("projectDescription")}
                        label={t("opportunities.fields.projectDescription")}
                        rows={3}
                      />
                      <DatePickerField
                        name="projectStartDate"
                        tooltip={tTip("crm.closeWonStartDate")}
                        label={t("opportunities.fields.projectStartDate")}
                      />
                      {owners.length > 0 ? (
                        <SelectField
                          name="managerUserId"
                          tooltip={tTip("crm.closeWonManager")}
                          label={t("opportunities.fields.managerUserId")}
                          searchable
                          options={[
                            { value: NONE_VALUE, label: t("common.noneOption") },
                            ...owners.map((item) => ({
                              value: String(item.id),
                              label: item.label,
                            })),
                          ]}
                        />
                      ) : null}
                    </>
                  ) : null}
                  {partnerNeedsProvince ? (
                    <SelectField
                      name="provinceId"
                      tooltip={tTip("crm.closeWonProvince")}
                      label={t("opportunities.fields.provinceId")}
                      searchable
                      required
                      options={[
                        { value: NONE_VALUE, label: t("opportunities.placeholders.province") },
                        ...provinces.map((province) => ({
                          value: String(province.id),
                          label: province.name,
                        })),
                      ]}
                    />
                  ) : null}
                </>
              ) : null}

              {isSaasBranch ? (
                <>
                  <SelectField
                    name="productId"
                    tooltip={tTip("subscription.closeWonProduct")}
                    label={t("opportunities.fields.saasProduct")}
                    required
                    options={[
                      { value: NONE_VALUE, label: t("opportunities.placeholders.saasProduct") },
                      ...products.map((item) => ({
                        value: String(item.id),
                        label: item.name,
                      })),
                    ]}
                  />
                  <SelectField
                    name="saasCategoryId"
                    tooltip={tTip("subscription.package")}
                    label={t("opportunities.fields.saasCategory")}
                    required
                    options={[
                      { value: NONE_VALUE, label: t("opportunities.placeholders.saasCategory") },
                      ...categories.map((item) => ({
                        value: String(item.id),
                        label: item.name,
                      })),
                    ]}
                  />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <SelectField
                      name="billingCycle"
                      tooltip={t("tooltips.billingCycle")}
                      label={t("opportunities.fields.billingCycle")}
                      options={[
                        { value: NONE_VALUE, label: t("opportunities.placeholders.billingCycle") },
                        ...CRM_CLOSE_WON_BILLING_CYCLES.map((cycle) => ({
                          value: cycle,
                          label: tBilling(cycle),
                        })),
                      ]}
                    />
                    <MoneyField
                      name="mrr"
                      tooltip={t("tooltips.mrr")}
                      placeholder={tPh("money")}
                      label={t("opportunities.fields.mrr")}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <DatePickerField
                      name="saasStartDate"
                      tooltip={tTip("subscription.startDate")}
                      label={t("opportunities.fields.saasStartDate")}
                    />
                    <DatePickerField
                      name="saasEndDate"
                      tooltip={tTip("subscription.endDate")}
                      label={t("opportunities.fields.saasEndDate")}
                    />
                  </div>
                  <SelectField
                    name="saasStatus"
                    tooltip={tTip("subscription.status")}
                    label={t("opportunities.fields.saasStatus")}
                    options={CRM_CLOSE_WON_SAAS_STATUSES.map((status) => ({
                      value: status,
                      label: t(`opportunities.saasStatus.${status}`),
                    }))}
                  />
                  <div className="border-border space-y-4 border-t pt-4">
                    <MoneyField<CloseWonValues>
                      name="cost"
                      tooltip={t("tooltips.implementationCost")}
                      placeholder={tPh("money")}
                      label={tFinance("amount")}
                    />
                    <TextareaField<CloseWonValues>
                      name="costNote"
                      tooltip={tTip("crm.costNote")}
                      placeholder={tPh("costNote")}
                      label={tFinance("note")}
                      rows={3}
                    />
                    <MoneyField<CloseWonValues>
                      name="commissionAmount"
                      tooltip={tTip("subscription.commissionAmount")}
                      placeholder={tPh("money")}
                      label={tSubscription("commissionAmount")}
                    />
                  </div>
                  <p className="text-muted-foreground text-xs">
                    {t("opportunities.hints.saasMode")}
                  </p>
                </>
              ) : null}

              <TextareaField
                name="notes"
                placeholder={tPh("notes")}
                label={t("leads.fields.notes")}
                rows={3}
              />
            </fieldset>
            {awaitingContacts && (
              <div
                role="status"
                className="border-warning/50 bg-warning-soft/45 rounded-2xl border p-4 text-sm"
              >
                {t("opportunities.contactsPending")}
              </div>
            )}
            {isProjectBranch &&
              !isLinkExisting &&
              (canSaveContacts ? (
                <ProjectContactPicker
                  customerId={opportunity.partnerId ?? 0}
                  disabled={wonAction.isPending}
                />
              ) : (
                <p className="text-muted-foreground text-xs">
                  {t("opportunities.contactsPermission")}
                </p>
              ))}
          </form>
        </FormProvider>
      </FormDrawer>
    );
  }

  if (mode === "lost") {
    const formId = "crm-close-lost-form";
    return (
      <FormDrawer
        open
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
        title={t("opportunities.closeLostTitle")}
        description={opportunity.name}
        icon={<XCircle className="size-4" aria-hidden />}
        footer={
          <>
            <AppButton type="button" variant="outline" onClick={onClose}>
              {tCommon("cancel")}
            </AppButton>
            <AppButton
              type="submit"
              form={formId}
              variant="destructive"
              loading={lostAction.isPending}
            >
              {t("opportunities.closeLostSubmit")}
            </AppButton>
          </>
        }
      >
        <FormProvider {...lostForm}>
          <form
            id={formId}
            onSubmit={(e) => {
              e.preventDefault();
              lostAction.submitForm();
            }}
            className="space-y-4"
          >
            <TextareaField
              name="lostReason"
              tooltip={tTip("crm.lostReason")}
              placeholder={tPh("lostReason")}
              label={t("opportunities.fields.lostReason")}
              required
              rows={4}
            />
            <DatePickerField
              name="closedAt"
              tooltip={t("tooltips.closedAt")}
              label={t("opportunities.fields.closedAt")}
              required
            />
          </form>
        </FormProvider>
      </FormDrawer>
    );
  }

  return null;
};
