"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleDollarSign, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useWatch } from "react-hook-form";
import { z } from "zod";
import { AppButton, InputField, MoneyField, SectionCard, StatusBadge } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { PROJECT_COST_CATEGORIES } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { saveProjectFinancialDetails } from "../services/project.service";
import type { ProjectCostBreakdownItem } from "../types/project.type";

/** 2 nhóm có chi phí đề xuất (chia từ Chi phí doanh nghiệp tháng) — ô nhập được để trống = dùng đề xuất. */
const SUGGESTED_CATEGORIES = ["INFRA_CLOUD", "OPERATIONS"] as const;
type SuggestedCategory = (typeof SUGGESTED_CATEGORIES)[number];

const amount = z.number("Nhập số tiền.").min(0, "Số tiền không được âm.");

/**
 * Nhân sự / Khác: ô số (Nhân sự khoá, BE tự đồng bộ từ phân bổ nhân sự).
 * Hạ tầng & Cloud / Vận hành: chuỗi tiền (`MoneyField`) để phân biệt `""` (để trống → `null`) với `"0"`.
 */
const costSchema = z.object({
  PERSONNEL: amount,
  INFRA_CLOUD: z.string(),
  OPERATIONS: z.string(),
  OTHER: amount,
});

type CostValues = z.infer<typeof costSchema>;

const EMPTY_COST: CostValues = {
  PERSONNEL: 0,
  INFRA_CLOUD: "",
  OPERATIONS: "",
  OTHER: 0,
};

const million = (min: number, max: number) => randomInt(min, max) * 1_000_000;

const buildCostAutofill = (): Omit<CostValues, "PERSONNEL"> => ({
  INFRA_CLOUD: String(million(10, 40)),
  OPERATIONS: String(million(5, 25)),
  OTHER: million(1, 10),
});

/** Số BE (number | chuỗi decimal | null) → number; `null` khi trống / không hợp lệ. */
const toNullableNumber = (value: number | string | null | undefined): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const toMoneyText = (value: number | null): string => (value === null ? "" : String(value));

/** `"2026-12-01"` → `"12/2026"`. */
const toMonthLabel = (periodStart: string | null | undefined): string | null => {
  const match = periodStart ? /^(\d{4})-(\d{2})/.exec(periodStart) : null;
  return match ? `${match[2]}/${match[1]}` : null;
};

/**
 * Cơ cấu chi phí cấp dự án (tab Thông tin chung) — FE_PROJECT_SUGGESTED_COST_CONTRACT.md.
 * - Ô nhập nạp từ `configuredAmount` (số người dùng tự nhập), KHÔNG từ `amount` / `suggestedAmount`: nạp số đề xuất
 *   vào ô rồi Lưu sẽ biến nó thành số nhập tay và mất khả năng tự cập nhật theo chi phí doanh nghiệp.
 * - Hạ tầng & Cloud / Vận hành để trống → gửi `amount: null` → BE áp dụng chi phí đề xuất của tháng; nhập `0` → gửi `0`.
 * - Thiết bị & IoT / Thuê ngoài không hiện trên form: gửi lại số đang lưu (chưa có thì `0`).
 * - Nhân sự gửi lại đúng số đang lưu; `null` để BE tự tính từ phân bổ nhân sự.
 */
export const ProjectFinancialDetailsSection = ({
  projectId,
  projectRevision,
  canUpdate,
}: {
  projectId: string;
  projectRevision: number;
  canUpdate: boolean;
}) => {
  const t = useTranslations("projects.financialDetails");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const detailsQuery = useQuery(projectQueries.financialDetails(projectId));
  const breakdown = detailsQuery.data?.costBreakdown ?? null;

  const itemOf = (category: string): ProjectCostBreakdownItem | undefined =>
    breakdown?.items?.find((item) => item.category === category);
  const configuredOf = (category: string) => toNullableNumber(itemOf(category)?.configuredAmount);
  const suggestedOf = (category: string) => toNullableNumber(itemOf(category)?.suggestedAmount);

  const costForm = useForm<CostValues>({
    resolver: zodResolver(costSchema),
    disabled: !canUpdate,
    defaultValues: EMPTY_COST,
  });

  useEffect(() => {
    const items = detailsQuery.data?.costBreakdown?.items ?? [];
    const configured = (category: string) =>
      toNullableNumber(items.find((item) => item.category === category)?.configuredAmount);
    costForm.reset(
      {
        PERSONNEL: configured("PERSONNEL") ?? 0,
        INFRA_CLOUD: toMoneyText(configured("INFRA_CLOUD")),
        OPERATIONS: toMoneyText(configured("OPERATIONS")),
        OTHER: configured("OTHER") ?? 0,
      },
      { keepDirtyValues: true },
    );
  }, [costForm, detailsQuery.data]);

  const costAction = useFormAction({
    form: costForm,
    action: async (values) => {
      const valueOf = (category: string): number | null => {
        switch (category) {
          case "PERSONNEL":
            return configuredOf("PERSONNEL");
          case "INFRA_CLOUD":
          case "OPERATIONS":
            return toNullableNumber(values[category]);
          case "OTHER":
            return values.OTHER;
          default:
            return configuredOf(category) ?? 0;
        }
      };
      const res = await saveProjectFinancialDetails(projectId, {
        // Lưu hồ sơ / giai đoạn / hợp đồng cũng tăng revision: lấy số mới nhất đang có.
        expectedProjectRevision: Math.max(detailsQuery.data?.projectRevision ?? 0, projectRevision),
        costBreakdown: {
          notes: breakdown?.notes ?? null,
          items: PROJECT_COST_CATEGORIES.map((category) => ({
            category,
            amount: valueOf(category),
          })),
        },
      });
      if (!res.result && res.statusCode === 409) {
        // Revision cũ: tải lại (giữ ô đang sửa nhờ `keepDirtyValues`) rồi người dùng bấm Lưu lại.
        void queryClient.invalidateQueries({ queryKey: projectKeys.financialDetails(projectId) });
        void queryClient.invalidateQueries({
          queryKey: projectKeys.detail(projectId),
          exact: true,
        });
      }
      return res;
    },
    successMessage: t("costSaved"),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.financialDetails(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true }),
        queryClient.invalidateQueries({ queryKey: projectKeys.overview(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
        // Chi phí áp dụng đi vào P&L dự án, dashboard dự án / CĐS / điều hành.
        queryClient.invalidateQueries({ queryKey: ["project-base"] }),
        queryClient.invalidateQueries({ queryKey: ["dashboard"] }),
      ]);
    },
  });

  const costValues = useWatch({ control: costForm.control });
  const monthLabel = toMonthLabel(breakdown?.suggestedPeriodStart);
  const activeCount = breakdown?.activeProjectCount ?? 0;

  // Tổng cơ cấu: chưa sửa → số BE (`totalBreakdown`, thiếu nhóm thì `knownSubtotal`).
  // Đang sửa → XEM TRƯỚC trên FE = Σ (số đang nhập ?? số đề xuất); BE tính lại khi lưu.
  const isDirty = costForm.formState.isDirty;
  const beTotal = toNullableNumber(breakdown?.totalBreakdown);
  const previewTotal =
    (costValues.PERSONNEL ?? 0) +
    (costValues.OTHER ?? 0) +
    (configuredOf("EQUIPMENT_IOT") ?? 0) +
    (configuredOf("OUTSOURCE") ?? 0) +
    SUGGESTED_CATEGORIES.reduce(
      (sum, category) =>
        sum + (toNullableNumber(costValues[category]) ?? suggestedOf(category) ?? 0),
      0,
    );
  const shownTotal = isDirty
    ? previewTotal
    : (beTotal ?? toNullableNumber(breakdown?.knownSubtotal) ?? 0);
  const totalIncomplete = !isDirty && beTotal === null;

  const suggestedField = (category: SuggestedCategory) => {
    const suggested = suggestedOf(category);
    const isEmpty = !costValues[category];
    const usingSuggestion = isEmpty && suggested !== null;
    // Ô VND không có phần lẻ: làm tròn số đề xuất (BE trả tới 2 số lẻ) khi điền vào ô.
    const suggestedText = suggested !== null ? String(Math.round(suggested)) : null;
    let helperText: string | undefined;
    if (monthLabel && suggested !== null) {
      helperText = t("suggestedHint", {
        month: monthLabel,
        value: formatVndCurrency(suggested),
        count: activeCount,
      });
    } else if (monthLabel) {
      helperText = t("suggestedMissing", { month: monthLabel });
    }

    return (
      <MoneyField<CostValues>
        key={category}
        name={category}
        label={t(`categories.${category}`)}
        placeholder={suggested !== null ? formatVndCurrency(suggested) : undefined}
        helperText={helperText}
        labelAddon={
          <>
            {usingSuggestion && <StatusBadge tone="info">{t("usingSuggested")}</StatusBadge>}
            {canUpdate && suggestedText !== null && costValues[category] !== suggestedText && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  // Điền luôn số đề xuất vào ô (theo yêu cầu): sau khi Lưu là số nhập tay, không tự đổi theo
                  // Chi phí doanh nghiệp nữa — muốn tự cập nhật thì xoá trắng ô.
                  costForm.setValue(category, suggestedText, {
                    shouldDirty: true,
                    shouldValidate: true,
                  })
                }
              >
                {t("useSuggested")}
              </AppButton>
            )}
          </>
        }
      />
    );
  };

  return (
    <SectionCard
      title={t("costTitle")}
      titleIcon={CircleDollarSign}
      headerRight={
        canUpdate &&
        ENV.IS_LOCAL && (
          <AppButton
            type="button"
            variant="outline"
            size="sm"
            leftIcon={<Zap className="text-warning size-3.5" />}
            onClick={() =>
              costForm.reset(
                { ...buildCostAutofill(), PERSONNEL: costForm.getValues("PERSONNEL") },
                { keepDefaultValues: true },
              )
            }
          >
            {tCommon("autofill")}
          </AppButton>
        )
      }
    >
      <FormProvider {...costForm}>
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            if (canUpdate) costAction.submitForm();
          }}
        >
          <p className="text-muted-foreground text-xs">
            {t(totalIncomplete ? "breakdownTotalIncomplete" : "breakdownTotal", {
              value: formatVndCurrency(shownTotal),
            })}
          </p>
          {/* Hàng nhãn cao bằng nút "Dùng đề xuất" (h-8) để các ô nhập cùng hàng thẳng nhau. */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:[&_[data-field]>:first-child]:min-h-8">
            <InputField<CostValues>
              name="PERSONNEL"
              label={t("categories.PERSONNEL")}
              type="number"
              min={0}
              disabled
              className="disabled:bg-muted disabled:text-muted-foreground caret-transparent select-none disabled:border-solid"
            />
            {suggestedField("INFRA_CLOUD")}
            {suggestedField("OPERATIONS")}
            <InputField<CostValues>
              name="OTHER"
              label={t("categories.OTHER")}
              type="number"
              min={0}
            />
          </div>
          {canUpdate && (
            <AppButton type="submit" loading={costAction.isPending}>
              {tCommon("save")}
            </AppButton>
          )}
        </form>
      </FormProvider>
    </SectionCard>
  );
};
