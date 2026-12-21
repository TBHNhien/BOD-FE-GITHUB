"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import { Save, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { AppButton, FormDrawer, InputField } from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { refreshOrgChart } from "../queries/org-chart.queries";
import { updateOrgUnitHeadcount } from "../services/org-chart.service";
import type { OrgChartNode } from "../types/org-chart.type";
import { resolveOrgNodeLabel } from "../utils/org-chart.tree";

const FORM_ID = "org-unit-headcount-form";

const headcountSchema = z.object({
  headcount: z
    .string()
    .trim()
    .refine((value) => /^\d+$/.test(value), "Số nhân sự phải là số không âm."),
});

type HeadcountFormValues = z.infer<typeof headcountSchema>;

export interface HeadcountQuickDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  node: OrgChartNode | null;
  locale: string;
}

export const HeadcountQuickDrawer = ({
  open,
  onOpenChange,
  node,
  locale,
}: HeadcountQuickDrawerProps) => {
  const t = useTranslations("orgChart");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();

  const form = useForm<HeadcountFormValues>({
    resolver: zodResolver(headcountSchema),
    defaultValues: { headcount: String(node?.headcount ?? 0) },
  });

  useEffect(() => {
    if (node) form.reset({ headcount: String(node.headcount ?? 0) });
  }, [form, node]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) => updateOrgUnitHeadcount(node!.id, { headcount: Number(values.headcount) }),
    successMessage: t("headcountUpdatedSuccess"),
    onSuccess: async () => {
      await refreshOrgChart(queryClient);
      onOpenChange(false);
    },
  });

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("headcountTitle")}
      description={node ? resolveOrgNodeLabel(node, locale) : undefined}
      icon={<Users className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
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
      {open && node ? (
        <FormProvider {...form}>
          <form
            id={FORM_ID}
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              submitForm();
            }}
            className="space-y-5"
          >
            <p className="text-muted-foreground text-xs">
              {t("hints.headcountQuick", { subtree: node.subtreeHeadcount })}
            </p>
            <InputField<HeadcountFormValues>
              name="headcount"
              tooltip={tTip("catalog.orgHeadcount")}
              label={t("fields.headcount")}
              placeholder="0"
              required
            />
          </form>
        </FormProvider>
      ) : null}
    </FormDrawer>
  );
};
