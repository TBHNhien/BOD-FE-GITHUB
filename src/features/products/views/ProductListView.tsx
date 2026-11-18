"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Layers, Package, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import {
  DataCardSkeleton,
  DataListView,
  FilterDrawer,
  FilterToolbar,
  Page,
  StatusBadge,
} from "@/shared/components";
import { formatBillionVnd } from "@/shared/utils/format.utils";
import { ProductFilterFields } from "../components/ProductFilterFields";
import { productQueries } from "../queries/product.queries";

export const ProductListView = () => {
  const t = useTranslations("products");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draftLayer, setDraftLayer] = useState("");

  const [params, setParams] = useQueryStates(
    {
      q: parseAsString.withDefault(""),
      layer: parseAsString.withDefault(""),
    },
    { history: "replace", clearOnDefault: true },
  );

  const query = useQuery(
    productQueries.list({
      q: params.q || undefined,
      layer: params.layer || undefined,
    }),
  );

  const items = query.data ?? [];

  return (
    <Page title={t("title")} subtitle={t("subtitle")}>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<DataCardSkeleton count={6} columns={3} />}
        toolbar={
          <FilterToolbar
            searchValue={params.q}
            onSearchChange={(q) => void setParams({ q })}
            inlineFilters={
              <ProductFilterFields
                layout="inline"
                layer={params.layer}
                onChange={(layer) => void setParams({ layer })}
              />
            }
            activeFilterCount={params.layer ? 1 : 0}
            onOpenFilter={() => {
              setDraftLayer(params.layer);
              setDrawerOpen(true);
            }}
          />
        }
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((prd) => (
            <div
              key={prd.id}
              className="border-border bg-card hover:border-primary/35 flex flex-col justify-between rounded-2xl border p-5 shadow-2xs transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="bg-brand-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                      <Package className="size-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-foreground font-bold">{prd.name}</h3>
                      <p className="text-muted-foreground text-xs">{prd.category}</p>
                    </div>
                  </div>
                  <StatusBadge
                    className="shrink-0 whitespace-nowrap"
                    tone={prd.layer === "Common Layer" ? "info" : "success"}
                  >
                    {prd.layer}
                  </StatusBadge>
                </div>

                <p className="text-muted-foreground mt-3.5 text-xs leading-relaxed">
                  {prd.summary}
                </p>
              </div>

              <div className="border-border mt-5 flex items-center justify-between border-t pt-3.5 text-xs tabular-nums">
                <div className="text-muted-foreground inline-flex items-center gap-1.5">
                  <Users className="text-primary size-3.5" />
                  <span className="text-foreground font-semibold">{prd.customers}</span>
                  <span>{t("tenantsUnit")}</span>
                </div>

                <div className="inline-flex items-center gap-2">
                  <Layers className="text-muted-foreground size-3.5" />
                  <span className="text-foreground font-bold">
                    {prd.arrBillion > 0 ? formatBillionVnd(prd.arrBillion) : t("coreInfra")}
                  </span>
                  <span className="text-success font-semibold">+{prd.growthPercent}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DataListView>

      <FilterDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        hasActiveDraft={Boolean(draftLayer)}
        onClear={() => {
          setDraftLayer("");
          void setParams({ layer: "" });
        }}
        onApply={() => void setParams({ layer: draftLayer })}
      >
        <ProductFilterFields layout="stacked" layer={draftLayer} onChange={setDraftLayer} />
      </FilterDrawer>
    </Page>
  );
};
