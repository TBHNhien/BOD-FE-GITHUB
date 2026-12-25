"use client";

import { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Network, Save, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  FormDrawer,
  InputField,
  SelectField,
  Skeleton,
  SwitchField,
  type SelectOption,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { formatNumber } from "@/shared/utils/format.utils";
import { orgChartQueries, refreshOrgChart } from "../queries/org-chart.queries";
import {
  ORG_UNIT_FORM_DEFAULTS,
  ORG_UNIT_FORM_FIELD_MAP,
  ORG_UNIT_PARENT_ROOT,
  orgUnitSchema,
  toCreateOrgUnitPayload,
  toOrgUnitFormValues,
  toUpdateOrgUnitPayload,
  type OrgUnitFormValues,
} from "../schemas/org-unit.schema";
import { createOrgUnit, updateOrgUnit } from "../services/org-chart.service";
import type { OrgChartNode, OrgUnitItem } from "../types/org-chart.type";
import { buildOrgUnitAutofillValues } from "../utils/org-unit.autofill";
import {
  collectSelfAndDescendantIds,
  findOrgNode,
  flattenOrgNodes,
  resolveOrgNodeLabel,
} from "../utils/org-chart.tree";

const FORM_ID = "org-unit-form";

export interface OrgUnitFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  record: OrgUnitItem | null;
  tree: readonly OrgChartNode[];
  locale: string;
}

const OrgUnitFormBody = ({
  record,
  canEdit,
  tree,
  locale,
  onClose,
  onPendingChange,
}: {
  record: OrgUnitItem | null;
  canEdit: boolean;
  tree: readonly OrgChartNode[];
  locale: string;
  onClose: () => void;
  onPendingChange: (pending: boolean) => void;
}) => {
  const t = useTranslations("orgChart");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
  const queryClient = useQueryClient();
  const isEdit = record !== null;
  const { can } = usePermissions();

  const detail = useQuery({
    ...orgChartQueries.detail(String(record?.id ?? "")),
    enabled: isEdit && can("OrgUnit.Read"),
  });
  const source = detail.data ?? record;

  const form = useForm<OrgUnitFormValues>({
    resolver: zodResolver(orgUnitSchema),
    disabled: !canEdit,
    defaultValues: source ? toOrgUnitFormValues(source) : ORG_UNIT_FORM_DEFAULTS,
  });

  useEffect(() => {
    if (detail.data) {
      form.reset(toOrgUnitFormValues(detail.data), { keepDirtyValues: true });
    }
  }, [detail.data, form]);

  const parentOptions = useMemo((): SelectOption[] => {
    const blocked = new Set<number>();
    if (isEdit && record) {
      const node = findOrgNode(tree, record.id);
      if (node) {
        for (const id of collectSelfAndDescendantIds(node)) blocked.add(id);
      } else {
        blocked.add(record.id);
      }
    }
    const options: SelectOption[] = [
      { value: ORG_UNIT_PARENT_ROOT, label: t("fields.parentRoot") },
    ];
    for (const node of flattenOrgNodes(tree)) {
      if (blocked.has(node.id)) continue;
      options.push({
        value: String(node.id),
        label: `${resolveOrgNodeLabel(node, locale)} (${node.code})`,
      });
    }
    return options;
  }, [isEdit, locale, record, t, tree]);

  const { submitForm, isPending } = useFormAction({
    form,
    action: (values) =>
      isEdit
        ? updateOrgUnit(record.id, toUpdateOrgUnitPayload(values, source?.headcount ?? 0))
        : createOrgUnit(toCreateOrgUnitPayload(values)),
    fieldMapping: ORG_UNIT_FORM_FIELD_MAP,
    successMessage: isEdit ? t("updatedSuccess") : t("createdSuccess"),
    onSuccess: async () => {
      await refreshOrgChart(queryClient);
      onClose();
    },
  });

  useEffect(() => onPendingChange(isPending), [isPending, onPendingChange]);

  if (isEdit && detail.isError && !record) {
    return <ErrorState error={detail.error} onRetry={() => void detail.refetch()} />;
  }

  return (
    <FormProvider {...form}>
      <form
        id={FORM_ID}
        onSubmit={(event) => {
          event.preventDefault();
          event.stopPropagation();
          if (canEdit) submitForm();
        }}
        className="space-y-5"
      >
        {Boolean(isEdit && detail.isPending && detail.fetchStatus === "fetching") && (
          <Skeleton className="h-1 w-full rounded-full" />
        )}
        {isEdit ? (
          <div className="space-y-1.5">
            <p className="text-foreground text-sm font-medium">{t("fields.code")}</p>
            <p className="text-muted-foreground font-mono text-sm">{source?.code ?? "—"}</p>
          </div>
        ) : (
          <InputField<OrgUnitFormValues>
            name="code"
            tooltip={tTip("catalog.orgCode")}
            label={t("fields.code")}
            placeholder={t("placeholders.code")}
          />
        )}
        <InputField<OrgUnitFormValues>
          name="name"
          label={t("fields.name")}
          placeholder={t("placeholders.name")}
          required
        />
        <InputField<OrgUnitFormValues>
          name="nameEn"
          label={t("fields.nameEn")}
          placeholder={t("placeholders.nameEn")}
        />
        <SelectField<OrgUnitFormValues>
          name="parentId"
          tooltip={tTip("catalog.orgParent")}
          label={t("fields.parentId")}
          placeholder={t("placeholders.parentId")}
          options={parentOptions}
        />
        {isEdit && (
          <div className="space-y-1.5">
            <p className="text-foreground text-sm font-medium">{t("fields.headcount")}</p>
            <p className="text-foreground text-sm tabular-nums">
              {formatNumber(source?.headcount ?? 0)}
            </p>
            <p className="text-muted-foreground text-xs">{t("hints.headcount")}</p>
          </div>
        )}
        <InputField<OrgUnitFormValues>
          name="displayOrder"
          tooltip={tTip("catalog.sortOrder")}
          label={t("fields.displayOrder")}
          placeholder="0"
        />
        <SwitchField<OrgUnitFormValues>
          name="isActive"
          label={t("fields.isActive")}
          description={t("hints.isActive")}
        />
        {Boolean(canEdit && !isEdit) && (
          <AppButton
            type="button"
            variant="outline"
            leftIcon={<Zap className="size-4" />}
            onClick={() =>
              form.reset(
                buildOrgUnitAutofillValues({
                  parentId: form.getValues("parentId") || ORG_UNIT_PARENT_ROOT,
                }),
              )
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )}
      </form>
    </FormProvider>
  );
};

export const OrgUnitFormDrawer = ({
  open,
  onOpenChange,
  record,
  tree,
  locale,
}: OrgUnitFormDrawerProps) => {
  const t = useTranslations("orgChart");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const isEdit = record !== null;
  const canEdit = isEdit ? can("OrgUnit.Update") : can("OrgUnit.Create");
  const [isPending, setPending] = useState(false);

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editTitle") : t("createTitle")}
      description={isEdit ? (record.code ?? undefined) : t("createDescription")}
      icon={<Network className="size-4" />}
      footer={
        <>
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 sm:flex-none"
            onClick={() => onOpenChange(false)}
          >
            {canEdit ? tCommon("cancel") : tCommon("close")}
          </AppButton>
          {canEdit && (
            <AppButton
              type="submit"
              form={FORM_ID}
              size="lg"
              loading={isPending}
              className="flex-1 sm:flex-none"
              leftIcon={<Save className="size-4" />}
            >
              {isEdit ? tCommon("save") : tCommon("createSubmit")}
            </AppButton>
          )}
        </>
      }
    >
      {open && (
        <OrgUnitFormBody
          key={record?.id ?? "create"}
          record={record}
          canEdit={canEdit}
          tree={tree}
          locale={locale}
          onClose={() => onOpenChange(false)}
          onPendingChange={setPending}
        />
      )}
    </FormDrawer>
  );
};
