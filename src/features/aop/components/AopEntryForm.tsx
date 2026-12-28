"use client";

import { ClipboardPen } from "lucide-react";
import { useTranslations } from "next-intl";
import { useFormContext, useWatch } from "react-hook-form";
import {
  MoneyField,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
  TextareaField,
} from "@/shared/components";
import { toTitleCase } from "@/shared/utils/label.utils";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import type { AopLookupsResponse } from "../types/aop-api.type";
import type { AopPlan } from "../types/aop.type";
import { AOP_REVENUE_AREAS, summarizeMonth } from "../utils/aop.utils";

export const AopEntryForm = ({
  monthIndex,
  tab,
  onTabChange,
  canWrite,
  categories,
}: {
  monthIndex: number;
  tab: string;
  onTabChange: (tab: string) => void;
  canWrite: boolean;
  categories: AopLookupsResponse["expenseCategories"];
}) => {
  const t = useTranslations("aop");
  const { control } = useFormContext<AopPlan>();
  const plan = useWatch({ control }) as AopPlan;
  const month = plan.months[monthIndex];
  const summary = summarizeMonth(month);
  return (
    <SectionCard title={t("entryTitle", { month: monthIndex + 1 })} titleIcon={ClipboardPen}>
      <div className="@container space-y-6">
        <Tabs value={tab} onValueChange={onTabChange}>
          <TabsList>
            <TabsTrigger value="expenses">{toTitleCase(t("cost"))}</TabsTrigger>
            <TabsTrigger value="revenue">{toTitleCase(t("revenue"))}</TabsTrigger>
          </TabsList>
        </Tabs>
        {tab === "expenses" && (
          <div className="@container">
            <div className="grid grid-cols-1 gap-4 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
              {categories.map((category) => (
                <MoneyField
                  key={category.id}
                  name={`months.${monthIndex}.expenses.${category.id}`}
                  label={toTitleCase(category.name)}
                  disabled={!canWrite}
                  placeholder={t("notEntered")}
                />
              ))}
            </div>
          </div>
        )}
        {tab === "revenue" && (
          <div className="grid grid-cols-1 gap-4 @min-[24rem]:grid-cols-2 @min-[40rem]:grid-cols-3">
            {AOP_REVENUE_AREAS.map((area) => (
              <MoneyField
                key={area}
                name={`months.${monthIndex}.revenues.${area}`}
                label={toTitleCase(t(`revenueAreas.${area}`))}
                disabled={!canWrite}
                placeholder={t("notEntered")}
              />
            ))}
          </div>
        )}
        <TextareaField
          name={`months.${monthIndex}.note`}
          label={toTitleCase(t("note"))}
          disabled={!canWrite}
          maxLength={2000}
        />
        <div className="border-border grid grid-cols-1 gap-4 border-t pt-4 @min-[24rem]:grid-cols-3">
          {[
            { label: toTitleCase(t("revenue")), value: summary.revenue },
            { label: toTitleCase(t("cost")), value: summary.cost },
            { label: toTitleCase(t("balance")), value: summary.balance },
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
