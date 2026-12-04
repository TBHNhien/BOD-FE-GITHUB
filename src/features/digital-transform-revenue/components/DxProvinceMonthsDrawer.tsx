"use client";

import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, EmptyState, ErrorState, FormDrawer, TruncatedText } from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { dxRevenueQueries } from "../queries/digital-transform-revenue.queries";
import type { DxRevenuePeriodParams } from "../types/digital-transform-revenue.type";

const formatPeriodLabel = (periodStart: string): string => {
  const [y, m] = periodStart.split("-");
  return `${m}/${y}`;
};

interface DxProvinceMonthsDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  provinceId: number | null;
  provinceName: string;
  periodParams: DxRevenuePeriodParams;
}

export const DxProvinceMonthsDrawer = ({
  open,
  onOpenChange,
  provinceId,
  provinceName,
  periodParams,
}: DxProvinceMonthsDrawerProps) => {
  const t = useTranslations("digitalTransformRevenue");
  const tCommon = useTranslations("common");

  const listQuery = useQuery({
    ...dxRevenueQueries.list({
      ...periodParams,
      provinceId: provinceId ?? undefined,
    }),
    enabled: open && provinceId != null,
  });

  const items = listQuery.data ?? [];

  return (
    <FormDrawer
      open={open}
      onOpenChange={onOpenChange}
      title={t("drillTitle")}
      description={provinceName || undefined}
      icon={<MapPin className="size-4" aria-hidden />}
      footer={
        <AppButton type="button" variant="outline" onClick={() => onOpenChange(false)}>
          {tCommon("close")}
        </AppButton>
      }
    >
      {listQuery.isLoading && <p className="text-muted-foreground text-sm">{tCommon("loading")}</p>}
      {Boolean(listQuery.error) && (
        <ErrorState error={listQuery.error} onRetry={() => void listQuery.refetch()} />
      )}
      {!listQuery.isLoading && !listQuery.error && items.length === 0 && (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      )}
      {!listQuery.isLoading && !listQuery.error && items.length > 0 && (
        <ul className="divide-border divide-y">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex flex-wrap items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
            >
              <div className="min-w-0 space-y-0.5">
                <p className="text-foreground text-sm font-semibold tabular-nums">
                  {formatPeriodLabel(item.periodStart)}
                </p>
                {Boolean(item.notes) && (
                  <TruncatedText
                    text={item.notes ?? ""}
                    lines={2}
                    className="text-muted-foreground text-xs"
                  />
                )}
              </div>
              <span className="text-foreground text-sm font-bold tabular-nums">
                {formatVndCurrency(item.revenue)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </FormDrawer>
  );
};
