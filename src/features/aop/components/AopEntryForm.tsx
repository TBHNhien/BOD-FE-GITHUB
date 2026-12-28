"use client";

import { ClipboardPen, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFieldArray, useFormContext, useWatch } from "react-hook-form";
import {
  AppButton,
  InputField,
  MoneyField,
  SectionCard,
  SelectField,
  Tabs,
  TabsList,
  TabsTrigger,
  TextareaField,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopPlan, AopPrice } from "../types/aop.type";
import { aopCategories, summarizeMonth } from "../utils/aop.utils";

export const AopEntryForm = ({
  monthIndex,
  tab,
  onTabChange,
  prices,
  canWrite,
}: {
  monthIndex: number;
  tab: string;
  onTabChange: (tab: string) => void;
  prices: AopPrice[];
  canWrite: boolean;
}) => {
  const t = useTranslations("aop");
  const { control, setValue } = useFormContext<AopPlan>();
  const plan = useWatch({ control }) as AopPlan;
  const month = plan.months[monthIndex];
  const rows = useFieldArray({
    control,
    name: `months.${monthIndex}.revenues`,
    keyName: "fieldKey",
  });
  const summary = summarizeMonth(month);
  const addRevenue = () => {
    const first = prices[0];
    if (first)
      rows.append({
        id: crypto.randomUUID(),
        priceId: first.id,
        quantity: 1,
        unitPrice: String(first.unitPrice),
      });
  };
  return (
    <SectionCard
      mock
      highlightMock={false}
      title={t("entryTitle", { month: monthIndex + 1 })}
      titleIcon={ClipboardPen}
    >
      <div className="@container space-y-6">
        <Tabs value={tab} onValueChange={onTabChange}>
          <TabsList>
            <TabsTrigger value="expenses">{t("cost")}</TabsTrigger>
            <TabsTrigger value="revenue">{t("revenue")}</TabsTrigger>
          </TabsList>
        </Tabs>
        {tab === "expenses" && (
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
              {aopCategories().map((category) => (
                <MoneyField
                  key={category}
                  name={`months.${monthIndex}.expenses.${category}`}
                  label={t(`categories.${category}`)}
                  disabled={!canWrite}
                  placeholder={t("notEntered")}
                />
              ))}
            </div>
          </div>
        )}
        {tab === "revenue" && (
          <div className="space-y-4">
            {rows.fields.length === 0 && (
              <p className="text-muted-foreground py-4 text-sm">{t("noRevenue")}</p>
            )}
            <div className="divide-border divide-y">
              {rows.fields.map((row, index) => {
                const price = prices.find((item) => item.id === month.revenues[index]?.priceId);
                const current = month.revenues.find((item) => item.id === row.id) ?? row;
                return (
                  <div key={row.fieldKey} className="space-y-3 py-4">
                    <div className="grid grid-cols-1 items-start gap-4 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
                      <SelectField
                        name={`months.${monthIndex}.revenues.${index}.priceId`}
                        label={t("product")}
                        options={prices.map((item) => ({ value: item.id, label: item.name }))}
                        disabled={!canWrite}
                        onValueChange={(value) => {
                          const selected = prices.find((item) => item.id === value);
                          if (selected)
                            setValue(
                              `months.${monthIndex}.revenues.${index}.unitPrice`,
                              String(selected.unitPrice),
                              { shouldDirty: true, shouldValidate: true },
                            );
                        }}
                      />
                      <InputField
                        name={`months.${monthIndex}.revenues.${index}.quantity`}
                        type="number"
                        min={0}
                        max={1_000_000}
                        label={t("quantity")}
                        helperText={price?.unit}
                        disabled={!canWrite}
                      />
                      <MoneyField
                        name={`months.${monthIndex}.revenues.${index}.unitPrice`}
                        label={t("unitPrice")}
                        disabled={!canWrite}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm tabular-nums">
                        {t("lineTotal")}:{" "}
                        <strong>
                          {formatVndCurrency(current.quantity * Number(current.unitPrice || 0))}
                        </strong>
                      </p>
                      {canWrite && (
                        <AppButton
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => rows.remove(index)}
                          leftIcon={<Trash2 className="size-4" />}
                        >
                          {t("removeLine")}
                        </AppButton>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            {canWrite && (
              <AppButton
                type="button"
                variant="outline"
                onClick={addRevenue}
                leftIcon={<Plus className="size-4" />}
              >
                {t("addRevenue")}
              </AppButton>
            )}
          </div>
        )}
        <TextareaField
          name={`months.${monthIndex}.note`}
          label={t("note")}
          disabled={!canWrite}
          maxLength={2000}
        />
        <div className="border-border grid grid-cols-1 gap-4 border-t pt-4 @min-[24rem]:grid-cols-3">
          {[
            { label: t("revenue"), value: summary.revenue },
            { label: t("cost"), value: summary.cost },
            { label: t("balance"), value: summary.balance },
          ].map((item) => (
            <div key={item.label}>
              <p className="text-muted-foreground text-xs">{item.label}</p>
              <p className="mt-1 text-sm font-semibold tabular-nums">
                {formatVndCurrency(item.value)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
};
