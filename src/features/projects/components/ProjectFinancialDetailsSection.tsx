"use client";

import { useEffect, useImperativeHandle, type Ref } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleDollarSign, Zap } from "lucide-react";
import { useTranslations } from "next-intl";
import { FormProvider, useForm, useFormState, useWatch, type UseFormReturn } from "react-hook-form";
import { z } from "zod";
import { AppButton, FormSection, InputField, MoneyField } from "@/shared/components";
import { ENV } from "@/shared/config/env";
import { useFormAction } from "@/shared/hooks/use-form-action";
import { randomInt } from "@/shared/utils/autofill.utils";
import { todayInBusinessZone } from "@/shared/utils/date.utils";
import { formatNumber, formatVndCompact } from "@/shared/utils/format.utils";
import { PROJECT_COST_CATEGORIES } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import type { ProjectFormValues } from "../schemas/project.schema";
import { saveProjectFinancialDetails } from "../services/project.service";
import type { ProjectCostBreakdownItem, ProjectSuggestedCostMonth } from "../types/project.type";
import { ProjectCommissionField } from "./form/ProjectCommissionField";
import { getDongSymbol } from "@/shared/utils/active-locale";

/** Nút "Lưu thay đổi" đầu trang chi tiết dự án gọi qua handle này; khối không còn nút lưu riêng. */
export interface ProjectCostSaveHandle {
  isDirty: () => boolean;
  save: () => Promise<boolean>;
}

/** 2 nhóm có chi phí đề xuất (chia từ Chi phí doanh nghiệp tháng) — ô nhập được để trống = dùng đề xuất. */
const SUGGESTED_CATEGORIES = ["INFRA_CLOUD", "OPERATIONS"] as const;
type SuggestedCategory = (typeof SUGGESTED_CATEGORIES)[number];

const amount = z
  .number("validation.approvalWorkflows.enterAnAmount")
  .min(0, "validation.approvalWorkflows.amountCannotBeNegative");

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

/** Ô VND không có phần lẻ: số đề xuất (BE trả tới 2 số lẻ) làm tròn đồng khi điền vào ô. */
const toSuggestedText = (value: number | null): string | null =>
  value === null ? null : String(Math.round(value));

/** `"2026-12-01"` → `"12/2026"`. */
const toMonthLabel = (periodStart: string | null | undefined): string | null => {
  const match = periodStart ? /^(\d{4})-(\d{2})/.exec(periodStart) : null;
  return match ? `${match[2]}/${match[1]}` : null;
};

/**
 * Cơ cấu chi phí cấp dự án (tab Thông tin chung) — FE_PROJECT_SUGGESTED_COST_CONTRACT.md.
 * - Hạ tầng & Cloud / Vận hành nạp `configuredAmount` (số đã tự nhập); chưa tự nhập thì nạp sẵn số đề xuất
 *   (`suggestedAmount`, làm tròn đồng) để BOD sửa được trước khi Lưu (BOD 21/12/2026). Lưu → số này thành số nhập tay,
 *   không tự đổi theo Chi phí doanh nghiệp nữa; xoá trắng ô rồi Lưu → gửi `amount: null` → BE quay về dùng đề xuất.
 * - Thiết bị & IoT / Thuê ngoài không hiện trên form: gửi lại số đang lưu (chưa có thì `0`).
 * - Hoa hồng thuộc hồ sơ dự án (`projectForm`), chỉ hiển thị trong khối này: lưu qua PUT dự án, không nằm trong `items`.
 * - Nhân sự gửi lại đúng số đang lưu; `null` để BE tự tính từ phân bổ nhân sự.
 */
export const ProjectFinancialDetailsSection = ({
  ref,
  projectId,
  projectRevision,
  canUpdate,
  projectForm,
  contractValue,
  onSave,
}: {
  ref?: Ref<ProjectCostSaveHandle>;
  projectId: string;
  projectRevision: number;
  canUpdate: boolean;
  projectForm: UseFormReturn<ProjectFormValues>;
  /** Giá trị hợp đồng chưa thuế, mốc tính % hoa hồng; `null` = chưa có hợp đồng. */
  contractValue: string | null;
  /** Lưu cả hồ sơ dự án và chi phí, giống nút Lưu đầu trang (nhấn Enter trong khối này). */
  onSave: () => void;
}) => {
  const t = useTranslations("projects.financialDetails");
  const tPh = useTranslations("placeholders");
  const tCommon = useTranslations("common");
  const tTip = useTranslations("fieldTooltips");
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
    const item = (category: string) => items.find((row) => row.category === category);
    const configured = (category: string) => toNullableNumber(item(category)?.configuredAmount);
    // Chưa tự nhập → nạp sẵn số đề xuất vào ô (vẫn sửa được trước khi gửi).
    const withSuggestion = (category: SuggestedCategory) =>
      toMoneyText(configured(category)) ||
      (toSuggestedText(toNullableNumber(item(category)?.suggestedAmount)) ?? "");
    costForm.reset(
      {
        PERSONNEL: configured("PERSONNEL") ?? 0,
        INFRA_CLOUD: withSuggestion("INFRA_CLOUD"),
        OPERATIONS: withSuggestion("OPERATIONS"),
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
        // Lưu hồ sơ / giai đoạn / hợp đồng cũng tăng revision: đọc cache (vừa lưu hồ sơ ngay trước thì props còn cũ).
        expectedProjectRevision: Math.max(
          queryClient.getQueryData(projectQueries.financialDetails(projectId).queryKey)
            ?.projectRevision ?? 0,
          queryClient.getQueryData(projectQueries.detail(projectId).queryKey)?.projectRevision ?? 0,
          projectRevision,
        ),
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

  const isDirty = costForm.formState.isDirty;
  const { submitFormAsync } = costAction;
  useImperativeHandle(ref, () => ({ isDirty: () => isDirty, save: submitFormAsync }), [
    isDirty,
    submitFormAsync,
  ]);

  const costValues = useWatch({ control: costForm.control });
  const monthLabel = toMonthLabel(breakdown?.suggestedPeriodStart);
  const endMonthLabel = toMonthLabel(breakdown?.suggestedPeriodEnd);
  const suggestedMonths = breakdown?.suggestedMonthlyBreakdown ?? [];
  const activeCount = breakdown?.activeProjectCount ?? 0;

  // Hoa hồng đang sửa: BE chỉ cộng vào tổng khi đã tới Ngày khởi động, bản xem trước theo đúng quy tắc đó.
  const [commissionAmount, startDate] = useWatch({
    control: projectForm.control,
    name: ["commissionAmount", "startDate"],
  });
  const { dirtyFields } = useFormState({ control: projectForm.control });
  const isCommissionDirty = Boolean(dirtyFields.commissionAmount);
  const isCommissionDue = startDate !== "" && startDate <= todayInBusinessZone();
  const typedCommission = isCommissionDue ? (toNullableNumber(commissionAmount) ?? 0) : 0;
  const isPreview = isDirty || isCommissionDirty;

  // Tổng cơ cấu: chưa sửa → số BE (`totalBreakdown`, thiếu nhóm thì `knownSubtotal`).
  // Đang sửa → XEM TRƯỚC trên FE = Σ (số đang nhập ?? số đề xuất); BE tính lại khi lưu.
  const beTotal = toNullableNumber(breakdown?.totalBreakdown);
  const previewTotal =
    (costValues.PERSONNEL ?? 0) +
    (costValues.OTHER ?? 0) +
    (configuredOf("EQUIPMENT_IOT") ?? 0) +
    (configuredOf("OUTSOURCE") ?? 0) +
    (isCommissionDirty ? typedCommission : (configuredOf("COMMISSION") ?? 0)) +
    SUGGESTED_CATEGORIES.reduce(
      (sum, category) =>
        sum + (toNullableNumber(costValues[category]) ?? suggestedOf(category) ?? 0),
      0,
    );
  const shownTotal = isPreview
    ? previewTotal
    : (beTotal ?? toNullableNumber(breakdown?.knownSubtotal) ?? 0);
  const totalIncomplete = !isPreview && beTotal === null;

  // Cùng một năm thì chỉ ghi năm một lần: "06–12/2026"; khác năm thì ghi đủ "11/2025–02/2026".
  const isOneYear = monthLabel?.slice(-4) === endMonthLabel?.slice(-4);
  const toPeriodText = (from: string, to: string) => {
    if (from === to) return from;
    return isOneYear ? `${from.slice(0, 2)}–${to}` : `${from}–${to}`;
  };
  /** Một dòng diễn giải cho MỘT tháng (không gộp tháng); mọi số đều do BE trả, FE chỉ ghép chữ. */
  const toFormulaLine = (month: ProjectSuggestedCostMonth, category: SuggestedCategory) => {
    const isInfra = category === "INFRA_CLOUD";
    const expense = toNullableNumber(
      isInfra ? month.infraCloudCompanyExpense : month.operationsCompanyExpense,
    );
    const label = toMonthLabel(month.periodStart) ?? month.periodStart;
    const projectDays = month.projectActiveDays ?? null;
    const totalDays = month.totalActiveDays ?? null;
    const values = {
      period: isOneYear ? label.slice(0, 2) : label,
      expense: formatVndCompact(expense),
      count: month.activeProjectCount,
      projectDays: projectDays ?? 0,
      totalDays: totalDays ?? 0,
      result: formatVndCompact(
        toNullableNumber(isInfra ? month.infraCloudSuggested : month.operationsSuggested),
      ),
    };
    if (expense === null) return t("suggestedFormulaNoExpense", values);
    // BE bản cũ chưa trả cặp ngày: diễn giải chia theo số dự án cho khớp số đang hiện.
    if (projectDays === null || totalDays === null)
      return t("suggestedFormulaMonthByCount", values);
    return t("suggestedFormulaMonth", values);
  };

  const suggestedField = (category: SuggestedCategory) => {
    const suggested = suggestedOf(category);
    const suggestedText = toSuggestedText(suggested);
    let helperText: string | undefined;
    // Công thức từng tháng nằm trong phần giải thích (dấu ?) cạnh nhãn, viết đầy đủ (BOD 23/12/2026).
    let formulaText: string | undefined;
    if (monthLabel && endMonthLabel && suggestedMonths.length > 0) {
      const period = toPeriodText(monthLabel, endMonthLabel);
      // BE bản cũ chưa trả cặp ngày: giữ lời diễn giải chia theo số dự án cho khớp số đang hiện.
      const byDays = suggestedMonths.some((month) => typeof month.projectActiveDays === "number");
      if (suggested === null) {
        helperText = t("suggestedMissing", { month: period });
      } else {
        formulaText = [
          t(byDays ? "suggestedFormula" : "suggestedFormulaByCount", {
            period,
            months: suggestedMonths.length,
          }),
          ...suggestedMonths.map((month) => toFormulaLine(month, category)),
        ].join("\n");
      }
    } else if (monthLabel && suggested !== null) {
      // BE bản cũ chưa trả chi tiết từng tháng.
      helperText = t("suggestedHint", {
        month: monthLabel,
        value: formatVndCompact(suggested),
        count: activeCount,
      });
    } else if (monthLabel) {
      helperText = t("suggestedMissing", { month: monthLabel });
    } else if (startDate === "") {
      helperText = t("suggestedNeedStartDate");
    }

    return (
      <MoneyField<CostValues>
        key={category}
        name={category}
        tooltip={[
          tTip(category === "INFRA_CLOUD" ? "project.infraCloudCost" : "project.operationsCost"),
          formulaText,
        ]
          .filter(Boolean)
          .join("\n\n")}
        label={t(`categories.${category}`)}
        placeholder={suggested !== null ? formatVndCompact(suggested) : undefined}
        helperText={helperText}
        labelAddon={
          <>
            {suggestedText !== null && (
              // Số tiền đề xuất đầy đủ (làm tròn đồng) cạnh nhãn, thay cho tag "Đang dùng đề xuất" (BOD 21/12/2026).
              <span className="text-muted-foreground text-xs font-medium tabular-nums">
                {t("suggestedAmount", {
                  value: `${formatNumber(Number(suggestedText))} ${getDongSymbol()}`,
                })}
              </span>
            )}
            {canUpdate && suggestedText !== null && costValues[category] !== suggestedText && (
              <AppButton
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  // Đưa ô về lại số đề xuất sau khi đã sửa; Lưu thì thành số nhập tay.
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
    <FormSection
      title={t("costTitle")}
      icon={<CircleDollarSign className="size-5" />}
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
            if (canUpdate) onSave();
          }}
        >
          <p className="text-muted-foreground text-xs">
            {t(totalIncomplete ? "breakdownTotalIncomplete" : "breakdownTotal", {
              value: formatVndCompact(shownTotal),
            })}
          </p>
          {/* Hàng nhãn cao bằng nút "Dùng đề xuất" (h-8) để các ô nhập cùng hàng thẳng nhau. */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:[&_[data-field]>:first-child]:min-h-8">
            <InputField<CostValues>
              name="PERSONNEL"
              tooltip={tTip("project.personnelCost")}
              label={t("categories.PERSONNEL")}
              type="number"
              min={0}
              unit={getDongSymbol()}
              disabled
              className="disabled:bg-muted disabled:text-muted-foreground caret-transparent select-none disabled:border-solid"
            />
            {suggestedField("INFRA_CLOUD")}
            {suggestedField("OPERATIONS")}
            <InputField<CostValues>
              name="OTHER"
              tooltip={tTip("project.otherCost")}
              placeholder={tPh("money")}
              label={t("categories.OTHER")}
              type="number"
              min={0}
              unit={getDongSymbol()}
            />
            <FormProvider {...projectForm}>
              <ProjectCommissionField contractValue={contractValue} />
            </FormProvider>
          </div>
        </form>
      </FormProvider>
    </FormSection>
  );
};
