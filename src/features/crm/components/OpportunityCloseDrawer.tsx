"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, XCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { projectKeys } from "@/features/projects";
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
import { crmKeys, useCrmLookups } from "../queries/crm.queries";
import { crmService } from "../services/crm.service";
import type { CrmCloseWonResult, CrmOpportunityDetail } from "../types/crm.type";

const NONE_VALUE = "__none__";
const todayIso = () => new Date().toISOString().slice(0, 10);

const closeWonSchema = z.object({
  finalValue: z
    .string()
    .trim()
    .refine((v) => v !== "" && Number(v) >= 0, "Vui lòng nhập giá trị chốt hợp lệ."),
  closedAt: z.string().trim().min(1, "Vui lòng chọn ngày chốt."),
  projectId: z.string(),
  projectName: z.string().trim().optional(),
  projectDescription: z.string().trim().optional(),
  projectStartDate: z.string().trim().optional(),
  managerUserId: z.string(),
  notes: z.string().trim().optional(),
});

const closeLostSchema = z.object({
  lostReason: z.string().trim().min(1, "Vui lòng nhập lý do thất bại."),
  closedAt: z.string().trim().min(1, "Vui lòng chọn ngày đóng."),
});

type CloseWonValues = z.infer<typeof closeWonSchema>;
type CloseLostValues = z.infer<typeof closeLostSchema>;

const toOptionalNumber = (value: string): number | null => {
  if (!value || value === NONE_VALUE) return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
};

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
  const tCommon = useTranslations("common");
  const router = useRouter();
  const queryClient = useQueryClient();

  const { projects, owners } = useCrmLookups({
    unlinkedProjects: mode === "won",
    owners: mode === "won",
  });

  const wonForm = useForm<CloseWonValues>({
    resolver: zodResolver(closeWonSchema),
    defaultValues: {
      finalValue: String(opportunity.expectedValue ?? 0),
      closedAt: todayIso(),
      projectId: opportunity.projectId ? String(opportunity.projectId) : NONE_VALUE,
      projectName: opportunity.name,
      projectDescription: opportunity.notes ?? "",
      projectStartDate: todayIso(),
      managerUserId: NONE_VALUE,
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

  const selectedProjectId = useWatch({ control: wonForm.control, name: "projectId" });
  const isLinkExisting = Boolean(selectedProjectId && selectedProjectId !== NONE_VALUE);

  useEffect(() => {
    if (mode === "won") {
      wonForm.reset({
        finalValue: String(opportunity.expectedValue ?? 0),
        closedAt: todayIso(),
        projectId: opportunity.projectId ? String(opportunity.projectId) : NONE_VALUE,
        projectName: opportunity.name,
        projectDescription: opportunity.notes ?? "",
        projectStartDate: todayIso(),
        managerUserId: opportunity.ownerUserId ? String(opportunity.ownerUserId) : NONE_VALUE,
        notes: "",
      });
    } else if (mode === "lost") {
      lostForm.reset({ lostReason: "", closedAt: todayIso() });
    }
  }, [lostForm, mode, opportunity, wonForm]);

  const invalidateAll = () => {
    void queryClient.invalidateQueries({ queryKey: crmKeys.opportunitiesRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.customersRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.funnelRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.statusBreakdownRoot() });
    void queryClient.invalidateQueries({ queryKey: crmKeys.lookups("projects") });
    void queryClient.invalidateQueries({ queryKey: projectKeys.all });
    void queryClient.invalidateQueries({ queryKey: projectKeys.lookups() });
    void queryClient.invalidateQueries({ queryKey: ["partners"] });
  };

  const wonAction = useFormAction<CloseWonValues, CrmCloseWonResult>({
    form: wonForm,
    action: (values) => {
      const projectId = toOptionalNumber(values.projectId);
      return crmService.closeWonOpportunity(opportunity.id, {
        finalValue: Number(values.finalValue) || 0,
        closedAt: values.closedAt,
        projectId,
        projectName: projectId ? null : values.projectName?.trim() || null,
        projectDescription: projectId ? null : values.projectDescription?.trim() || null,
        projectStartDate: projectId ? null : values.projectStartDate?.trim() || null,
        managerUserId: projectId ? null : toOptionalNumber(values.managerUserId),
        notes: values.notes?.trim() || null,
      });
    },
    onSuccess: (data) => {
      invalidateAll();
      onClose();
      if (data?.projectCreated && data.projectId) {
        toast.success(
          t("opportunities.closeWonProjectCreated", {
            name: data.projectName ?? data.projectCode ?? String(data.projectId),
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
      toast.success(
        data?.partnerCreated
          ? t("opportunities.closeWonCreated", { name: data.partnerName })
          : t("opportunities.closeWonSuccess"),
      );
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
    return (
      <FormDrawer
        open
        onOpenChange={(open) => {
          if (!open) onClose();
        }}
        title={t("opportunities.closeWonTitle")}
        description={opportunity.name}
        icon={<CheckCircle2 className="size-4" aria-hidden />}
        footer={
          <>
            <AppButton type="button" variant="outline" onClick={onClose}>
              {tCommon("cancel")}
            </AppButton>
            <AppButton type="submit" form={formId} variant="default" loading={wonAction.isPending}>
              {t("opportunities.closeWonSubmit")}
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
            <MoneyField name="finalValue" label={t("opportunities.fields.finalValue")} required />
            <DatePickerField name="closedAt" label={t("opportunities.fields.closedAt")} required />
            <p className="text-muted-foreground text-xs">
              {t("opportunities.hints.closeWonCustomer", {
                name: opportunity.partnerName ?? opportunity.leadCompanyName ?? "—",
              })}
            </p>
            <div className="space-y-1.5">
              <SelectField
                name="projectId"
                label={t("opportunities.fields.project")}
                options={[
                  { value: NONE_VALUE, label: t("opportunities.projectCreateNew") },
                  ...projects.map((item) => ({
                    value: String(item.id),
                    label: item.sublabel ? `${item.label} (${item.sublabel})` : item.label,
                  })),
                ]}
              />
              <p className="text-muted-foreground text-xs">
                {t("opportunities.hints.projectMode")}
              </p>
            </div>
            {!isLinkExisting && (
              <>
                <InputField
                  name="projectName"
                  label={t("opportunities.fields.projectName")}
                  helperText={t("opportunities.hints.projectNameDefault")}
                />
                <TextareaField
                  name="projectDescription"
                  label={t("opportunities.fields.projectDescription")}
                  rows={3}
                />
                <DatePickerField
                  name="projectStartDate"
                  label={t("opportunities.fields.projectStartDate")}
                />
                {owners.length > 0 && (
                  <SelectField
                    name="managerUserId"
                    label={t("opportunities.fields.managerUserId")}
                    options={[
                      { value: NONE_VALUE, label: t("common.noneOption") },
                      ...owners.map((item) => ({
                        value: String(item.id),
                        label: item.label,
                      })),
                    ]}
                  />
                )}
              </>
            )}
            <TextareaField name="notes" label={t("leads.fields.notes")} rows={3} />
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
              label={t("opportunities.fields.lostReason")}
              required
              rows={4}
            />
            <DatePickerField name="closedAt" label={t("opportunities.fields.closedAt")} required />
          </form>
        </FormProvider>
      </FormDrawer>
    );
  }

  return null;
};
