"use client";

import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { BellRing, Pencil, Save } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppButton, FormDrawer, StatusBadge, SwitchField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { refreshAiUsage } from "../queries/ai-usage.queries";
import { updateAiAlertRules } from "../services/ai-usage.service";
import type { AiAlertRule } from "../types/ai-usage.type";

type AlertRuleFormValues = Record<string, boolean>;

const FORM_ID = "ai-alert-rules-form";

const toFormValues = (rules: AiAlertRule[]): AlertRuleFormValues =>
  Object.fromEntries(rules.map((rule) => [rule.id, rule.enabled]));

const AlertRulesForm = ({
  rules,
  onClose,
  onPendingChange,
}: {
  rules: AiAlertRule[];
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("ai.budgets.rules");
  const tRule = useTranslations("ai.alertRules");
  const queryClient = useQueryClient();
  const form = useForm<AlertRuleFormValues>({ defaultValues: toFormValues(rules) });

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      updateAiAlertRules({
        rules: rules.map((rule) => ({ id: rule.id, enabled: Boolean(values[rule.id]) })),
      }),
    successMessage: t("savedSuccess"),
    onSuccess: async () => {
      await refreshAiUsage(queryClient);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          submitForm();
        }}
        className="space-y-3"
      >
        {rules.map((rule) => (
          <SwitchField<AlertRuleFormValues>
            key={rule.id}
            name={rule.id}
            label={tRule(`${rule.kind}.title`)}
            description={tRule(`${rule.kind}.description`)}
          />
        ))}
      </form>
    </FormProvider>
  );
};

/** Quy tắc cảnh báo chi phí AI (chuông thông báo + email); sửa trong drawer. */
export const AlertRulesCard = ({ rules }: { rules: AiAlertRule[] }) => {
  const t = useTranslations("ai.budgets.rules");
  const tRule = useTranslations("ai.alertRules");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const canEdit = can("AiAgent.Update");
  const [open, setOpen] = useState(false);
  const [isPending, setPending] = useState(false);

  return (
    <section className="border-border bg-card rounded-2xl border p-6 shadow-2xs">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
          <p className="text-muted-foreground mt-0.5 text-xs">{t("subtitle")}</p>
        </div>
        {canEdit && (
          <AppButton
            type="button"
            size="sm"
            variant="outline"
            leftIcon={<Pencil className="size-3.5" />}
            onClick={() => setOpen(true)}
          >
            {tCommon("edit")}
          </AppButton>
        )}
      </div>

      <ul className="divide-border/70 border-border mt-4 divide-y border-t">
        {rules.map((rule) => (
          <li key={rule.id} className="flex items-start justify-between gap-4 py-3.5">
            <div className="space-y-0.5">
              <p className="text-foreground text-sm font-semibold">{tRule(`${rule.kind}.title`)}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">
                {tRule(`${rule.kind}.description`)}
              </p>
            </div>
            <StatusBadge tone={rule.enabled ? "success" : "neutral"} dot className="shrink-0">
              {rule.enabled ? t("enabled") : t("disabled")}
            </StatusBadge>
          </li>
        ))}
      </ul>

      <FormDrawer
        open={open}
        onOpenChange={setOpen}
        title={t("title")}
        description={t("subtitle")}
        icon={<BellRing className="size-4" />}
        footer={
          <>
            <AppButton
              type="button"
              variant="outline"
              size="lg"
              className="flex-1 sm:flex-none"
              onClick={() => setOpen(false)}
            >
              {tCommon("cancel")}
            </AppButton>
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              className="flex-1 sm:flex-none"
              leftIcon={<Save className="size-4" />}
            >
              {tCommon("save")}
            </AppButton>
          </>
        }
      >
        {open && (
          <AlertRulesForm
            rules={rules}
            onClose={() => setOpen(false)}
            onPendingChange={setPending}
          />
        )}
      </FormDrawer>
    </section>
  );
};
