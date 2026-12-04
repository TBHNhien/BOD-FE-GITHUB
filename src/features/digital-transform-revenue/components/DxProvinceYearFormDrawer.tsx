"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { MapPin, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm } from "react-hook-form";
import { z } from "zod";
import { AppButton, FormDrawer, MoneyField, SelectField, TextareaField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { buildRandomDxProvinceYearForm } from "../autofill";
import { dxRevenueKeys, dxRevenueQueries } from "../queries/digital-transform-revenue.queries";
import { digitalTransformRevenueService } from "../services/digital-transform-revenue.service";
import type { DxRevenueBatchResult } from "../types/digital-transform-revenue.type";
import {
  emptyDxMonths,
  emptyDxNotes,
  toProvinceYearBatchItems,
  type DxProvinceYearCard,
} from "../utils/dx-province-year.utils";

const formSchema = z
  .object({
    provinceId: z.string().min(1, "Vui lòng chọn tỉnh/thành phố."),
    months: z.array(z.string()).length(12),
    notes: z.string().trim().optional(),
  })
  .superRefine((values, ctx) => {
    if (values.months.every((value) => value.trim() === "")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "required",
        path: ["months"],
      });
    }
  });

type FormValues = z.infer<typeof formSchema>;

const EMPTY_OCCUPIED: readonly number[] = [];

interface DxProvinceYearFormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Prefill khi sửa tỉnh đã có data. */
  card?: DxProvinceYearCard | null;
  defaultYear: number;
  /** provinceId đã có card trong năm — ẩn khỏi dropdown khi tạo mới. */
  occupiedProvinceIds?: readonly number[];
}

export const DxProvinceYearFormDrawer = ({
  open,
  onOpenChange,
  card,
  defaultYear,
  occupiedProvinceIds = EMPTY_OCCUPIED,
}: DxProvinceYearFormDrawerProps) => {
  const t = useTranslations("digitalTransformRevenue");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const isEdit = Boolean(card);

  const provincesQuery = useQuery({
    ...dxRevenueQueries.provinces(),
    enabled: open,
  });
  const provinces = provincesQuery.data ?? [];

  // ~34 tỉnh — map/filter rẻ; không cần useMemo / Set cache.
  const occupied = new Set(occupiedProvinceIds);
  const provinceOptions = (isEdit ? provinces : provinces.filter((p) => !occupied.has(p.id))).map(
    (p) => ({
      value: String(p.id),
      label: `${p.code} — ${p.name}`,
    }),
  );

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      provinceId: "",
      months: emptyDxMonths(),
      notes: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    if (card) {
      form.reset({
        provinceId: String(card.provinceId),
        months: [...card.months],
        notes: card.notesByMonth.find((n) => n.trim()) ?? "",
      });
      return;
    }
    form.reset({
      provinceId: "",
      months: emptyDxMonths(),
      notes: "",
    });
  }, [card, form, open]);

  const baselineMonths = card?.months ?? emptyDxMonths();
  const baselineNotes = card ? card.notesByMonth : emptyDxNotes();

  const { submitForm, isPending } = useFormAction<FormValues, DxRevenueBatchResult | null>({
    form,
    action: async (values) => {
      const sharedNotes = values.notes?.trim() || "";
      const notesByMonth = values.months.map((amount, index) => {
        if (amount.trim() === "") return "";
        if (sharedNotes) return sharedNotes;
        return baselineNotes[index] ?? "";
      });

      const items = toProvinceYearBatchItems({
        provinceId: Number(values.provinceId),
        year: defaultYear,
        months: values.months,
        notesByMonth,
        baselineMonths,
        baselineNotes,
      });

      if (items.length === 0) {
        return {
          data: null,
          result: false,
          statusCode: 400,
          message: t("noChanges"),
        };
      }

      return digitalTransformRevenueService.batchUpsert({ items });
    },
    successMessage: isEdit ? t("updateSuccess") : t("createSuccess"),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: dxRevenueKeys.listRoot() });
      void queryClient.invalidateQueries({ queryKey: dxRevenueKeys.summaryRoot() });
      onOpenChange(false);
    },
  });

  const formId = "dx-province-year-form";
  const hasMonthsError = Boolean(
    form.formState.errors.months?.message || form.formState.errors.months?.root?.message,
  );

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={isEdit ? t("editProvinceTitle") : t("addProvinceTitle")}
      description={isEdit ? card?.provinceName : t("addProvinceHint")}
      icon={<MapPin className="size-4" aria-hidden />}
      footer={
        <>
          {ENV.IS_LOCAL && !isEdit && (
            <AppButton
              type="button"
              variant="outline"
              onClick={() => {
                const sample = buildRandomDxProvinceYearForm();
                form.setValue("months", sample.months);
                form.setValue("notes", sample.notes);
                if (!form.getValues("provinceId") && provinceOptions[0]) {
                  form.setValue("provinceId", provinceOptions[0].value);
                }
              }}
            >
              <Sparkles className="size-4" aria-hidden />
              {tCommon("autofill")}
            </AppButton>
          )}
          <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
            {tCommon("cancel")}
          </AppButton>
          <AppButton type="submit" form={formId} variant="default" loading={isPending}>
            {t("saveProvinceYear")}
          </AppButton>
        </>
      }
    >
      <FormProvider {...form}>
        <form
          id={formId}
          onSubmit={(e) => {
            e.preventDefault();
            submitForm();
          }}
          className="space-y-4"
        >
          <SelectField
            name="provinceId"
            label={t("fields.province")}
            required
            disabled={isEdit}
            options={provinceOptions}
          />
          <fieldset className="@container space-y-3">
            <legend className="text-foreground text-sm font-medium">{t("fields.months")}</legend>
            <div className="grid grid-cols-1 gap-3 @min-[22rem]:grid-cols-2">
              {Array.from({ length: 12 }, (_, index) => (
                <MoneyField
                  key={index}
                  name={`months.${index}`}
                  label={t("monthShort", { month: index + 1 })}
                />
              ))}
            </div>
            {hasMonthsError && (
              <p className="text-destructive text-xs" role="alert">
                {t("monthsRequired")}
              </p>
            )}
            <p className="text-muted-foreground text-xs">{t("monthsHint")}</p>
          </fieldset>
          <TextareaField name="notes" label={t("fields.notes")} rows={2} />
        </form>
      </FormProvider>
    </FormDrawer>
  );
};
