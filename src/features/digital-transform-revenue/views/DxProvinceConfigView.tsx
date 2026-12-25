"use client";

import { useId } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  ErrorState,
  MultiSelectField,
  SectionCard,
  SettingsSectionPage,
} from "@/shared/components";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { DxProvinceConfigPageSkeleton } from "../components/skeletons/DxProvinceConfigSkeleton";
import { dxRevenueKeys, dxRevenueQueries } from "../queries/digital-transform-revenue.queries";
import { digitalTransformRevenueService } from "../services/digital-transform-revenue.service";
import type {
  DigitalTransformationProvinceConfigItem,
  UpdateDigitalTransformationProvincesRequest,
} from "../types/digital-transform-revenue.type";

const selectedProvinceIds = (provinces: DigitalTransformationProvinceConfigItem[]) =>
  provinces.filter((province) => province.isSelected).map((province) => province.provinceId);

const ProvinceConfigForm = ({
  provinces,
}: {
  provinces: DigitalTransformationProvinceConfigItem[];
}) => {
  const t = useTranslations("digitalTransformRevenue.provinceConfig");
  const tCommon = useTranslations("common");
  const { can } = usePermissions();
  const queryClient = useQueryClient();
  const formId = useId();
  const form = useForm<UpdateDigitalTransformationProvincesRequest>({
    defaultValues: { provinceIds: selectedProvinceIds(provinces) },
    disabled: !can("DigitalTransformationRevenue.Update"),
  });
  const { submitForm, isPending } = useFormAction({
    form,
    action: digitalTransformRevenueService.updateProvinceConfig,
    successMessage: t("saved"),
    onSuccess: (data) => {
      queryClient.setQueryData(dxRevenueKeys.provinceConfig(), data);
      form.reset({ provinceIds: selectedProvinceIds(data) });
      void queryClient.invalidateQueries({ queryKey: dxRevenueKeys.summaryRoot() });
      void queryClient.invalidateQueries({
        predicate: (query) => query.meta?.refreshOnDxProvinceChange === true,
      });
    },
  });

  return (
    <SettingsSectionPage
      actions={
        <Can policy="DigitalTransformationRevenue.Update">
          <AppButton
            type="button"
            variant="outline"
            disabled={isPending || !form.formState.isDirty}
            onClick={() => form.reset({ provinceIds: selectedProvinceIds(provinces) })}
          >
            {tCommon("cancel")}
          </AppButton>
          <AppButton
            type="submit"
            form={formId}
            loading={isPending}
            disabled={!form.formState.isDirty}
          >
            {tCommon("save")}
          </AppButton>
        </Can>
      }
    >
      <SectionCard title={t("title")} titleIcon={MapPin}>
        <FormProvider {...form}>
          <form
            id={formId}
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault();
              if (can("DigitalTransformationRevenue.Update") && !isPending) submitForm();
            }}
          >
            <MultiSelectField
              name="provinceIds"
              label={t("field")}
              options={provinces.map((province) => ({
                value: province.provinceId,
                label: province.provinceName,
              }))}
              placeholder={t("placeholder")}
              searchPlaceholder={t("search")}
              emptyText={t("empty")}
              helperText={t("hint")}
              disabled={isPending}
              showSelectAll
            />
            <p className="text-muted-foreground text-sm">{t("retainedHint")}</p>
          </form>
        </FormProvider>
      </SectionCard>
    </SettingsSectionPage>
  );
};

export const DxProvinceConfigView = () => {
  const { can } = usePermissions();
  const query = useQuery({
    ...dxRevenueQueries.provinceConfig(),
    enabled: can("DigitalTransformationRevenue.Read"),
  });

  if (query.isPending || (query.isFetching && !query.isFetchedAfterMount)) {
    return <DxProvinceConfigPageSkeleton />;
  }
  if (query.isError) {
    return (
      <SettingsSectionPage>
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      </SettingsSectionPage>
    );
  }
  return <ProvinceConfigForm provinces={query.data} />;
};
