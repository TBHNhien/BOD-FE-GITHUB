"use client";

import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Calendar, MapPin, Pencil, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsInteger, parseAsString, useQueryStates } from "nuqs";
import { Can } from "@/shared/auth/Can";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DataCardSkeleton,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  FilterToolbar,
  SettingsSectionPage,
  toast,
  useConfirm,
} from "@/shared/components";
import { formatVndCurrency } from "@/shared/utils/format.utils";
import { DxProvinceYearFormDrawer } from "../components/DxProvinceYearFormDrawer";
import { dxRevenueKeys, dxRevenueQueries } from "../queries/digital-transform-revenue.queries";
import { digitalTransformRevenueService } from "../services/digital-transform-revenue.service";
import { yearPeriodParams } from "../utils/dx-period.utils";
import {
  groupRecordsByProvince,
  toProvinceYearBatchItems,
  type DxProvinceYearCard,
} from "../utils/dx-province-year.utils";
import type { DxRevenueItem } from "../types/digital-transform-revenue.type";

const CURRENT_YEAR = new Date().getFullYear();
const EMPTY_RECORDS: DxRevenueItem[] = [];
const YEAR_OPTIONS = [CURRENT_YEAR, CURRENT_YEAR - 1, CURRENT_YEAR - 2].map((y) => ({
  value: String(y),
  label: String(y),
}));

const PARSERS = {
  q: parseAsString.withDefault(""),
  year: parseAsInteger.withDefault(CURRENT_YEAR),
};

export const DxRevenueListView = () => {
  const t = useTranslations("digitalTransformRevenue");
  const tCommon = useTranslations("common");
  const queryClient = useQueryClient();
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const [params, setParams] = useQueryStates(PARSERS, {
    history: "replace",
    clearOnDefault: true,
  });
  const [createOpen, setCreateOpen] = useState(false);
  const [editCard, setEditCard] = useState<DxProvinceYearCard | null>(null);

  const year = params.year || CURRENT_YEAR;
  const canUpdate = can("DigitalTransformationRevenue.Update");

  const listQuery = useQuery(dxRevenueQueries.list(yearPeriodParams(year)));
  const records = listQuery.data ?? EMPTY_RECORDS;

  // ~vài chục bản ghi/năm — group + filter rẻ; không cần useMemo.
  const cards = groupRecordsByProvince(year, records);
  const q = params.q.trim().toLowerCase();
  const visibleCards = q
    ? cards.filter(
        (card) =>
          card.provinceName.toLowerCase().includes(q) ||
          card.provinceCode.toLowerCase().includes(q) ||
          card.notesByMonth.some((note) => note.toLowerCase().includes(q)),
      )
    : cards;
  const occupiedProvinceIds = cards.map((c) => c.provinceId);

  const handleDeleteProvince = (card: DxProvinceYearCard) => {
    confirmDestructive({
      title: t("deleteProvinceTitle"),
      description: t("deleteProvinceDescription", {
        province: card.provinceName,
        year,
      }),
      confirmText: tCommon("delete"),
      onConfirm: async () => {
        const items = toProvinceYearBatchItems({
          provinceId: card.provinceId,
          year,
          months: Array.from({ length: 12 }, () => ""),
          notesByMonth: Array.from({ length: 12 }, () => ""),
          baselineMonths: card.months,
          baselineNotes: card.notesByMonth,
        });
        if (items.length === 0) return;
        const res = await digitalTransformRevenueService.batchUpsert({ items });
        if (res.result) {
          toast.success(t("deleteProvinceSuccess"));
          void queryClient.invalidateQueries({ queryKey: dxRevenueKeys.listRoot() });
          void queryClient.invalidateQueries({ queryKey: dxRevenueKeys.summaryRoot() });
        } else {
          toast.error(res.message || tCommon("errorDescription"));
        }
      },
    });
  };

  const createAction = (
    <Can policy="DigitalTransformationRevenue.Update">
      <AppButton variant="default" onClick={() => setCreateOpen(true)}>
        <Plus className="size-4" aria-hidden />
        {t("addProvinceButton")}
      </AppButton>
    </Can>
  );

  return (
    <SettingsSectionPage actions={createAction}>
      <div className="space-y-6">
        <div className="flex items-center gap-2">
          <MapPin className="text-primary size-4" aria-hidden />
          <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
        </div>

        <FilterToolbar
          searchValue={params.q}
          onSearchChange={(next) => void setParams({ q: next || null })}
          searchPlaceholder={t("searchPlaceholder")}
          inlineFilters={
            <FilterPillSelect
              compact
              icon={Calendar}
              label={t("fields.year")}
              value={String(year)}
              onChange={(val) => void setParams({ year: Number(val) || CURRENT_YEAR })}
              options={YEAR_OPTIONS}
            />
          }
        />

        {listQuery.isLoading && <DataCardSkeleton count={4} columns={2} />}
        {Boolean(listQuery.error) && (
          <ErrorState error={listQuery.error} onRetry={() => void listQuery.refetch()} />
        )}

        {!listQuery.isLoading && !listQuery.error && visibleCards.length === 0 && (
          <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
        )}

        {!listQuery.isLoading && !listQuery.error && visibleCards.length > 0 && (
          <section aria-label={t("title")} className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {visibleCards.map((card) => (
              <article
                key={card.provinceId}
                className="border-border bg-card space-y-3 rounded-2xl border p-5 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <button
                    type="button"
                    className="min-w-0 flex-1 cursor-pointer text-left"
                    onClick={() => {
                      if (canUpdate) setEditCard(card);
                    }}
                    disabled={!canUpdate}
                  >
                    <p className="text-muted-foreground font-mono text-xs font-medium">
                      {card.provinceCode} · {year}
                    </p>
                    <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                      {card.provinceName}
                    </h3>
                    <p className="text-muted-foreground mt-1 text-xs">
                      {t("monthCountLabel", { count: card.monthCount })}
                    </p>
                  </button>
                  <div className="flex shrink-0 gap-2">
                    <Can policy="DigitalTransformationRevenue.Update">
                      <AppButton size="sm" variant="outline" onClick={() => setEditCard(card)}>
                        <Pencil className="size-3.5" aria-hidden />
                        {tCommon("edit")}
                      </AppButton>
                    </Can>
                    <Can policy="DigitalTransformationRevenue.Update">
                      <AppButton
                        size="sm"
                        variant="outline"
                        onClick={() => handleDeleteProvince(card)}
                        aria-label={tCommon("delete")}
                      >
                        <Trash2 className="size-3.5" aria-hidden />
                      </AppButton>
                    </Can>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-muted-foreground text-xs font-medium">
                    {t("fields.revenue")}
                  </span>
                  <span className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">
                    {formatVndCurrency(card.totalRevenue)}
                  </span>
                </div>
              </article>
            ))}
          </section>
        )}
      </div>

      <DxProvinceYearFormDrawer
        open={createOpen}
        onOpenChange={setCreateOpen}
        defaultYear={year}
        occupiedProvinceIds={occupiedProvinceIds}
      />
      <DxProvinceYearFormDrawer
        open={Boolean(editCard)}
        onOpenChange={(open) => {
          if (!open) setEditCard(null);
        }}
        card={editCard}
        defaultYear={year}
      />
    </SettingsSectionPage>
  );
};
