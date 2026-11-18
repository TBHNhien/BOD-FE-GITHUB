"use client";

import { useQuery } from "@tanstack/react-query";
import { Mail, Network } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryState } from "nuqs";
import {
  DataCardSkeleton,
  DataListView,
  FilterToolbar,
  Page,
  StatusBadge,
} from "@/shared/components";
import { partnerQueries } from "../queries/partner.queries";

export const PartnerListView = () => {
  const t = useTranslations("partners");
  const [q, setQ] = useQueryState(
    "q",
    parseAsString.withDefault("").withOptions({
      history: "replace",
      clearOnDefault: true,
    }),
  );

  const query = useQuery(partnerQueries.list(q || undefined));
  const items = query.data ?? [];

  return (
    <Page title={t("title")} subtitle={t("subtitle")}>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<DataCardSkeleton count={6} columns={3} />}
        toolbar={<FilterToolbar searchValue={q} onSearchChange={(val) => void setQ(val)} />}
      >
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((ptn) => (
            <div
              key={ptn.id}
              className="border-border bg-card hover:border-primary/35 flex flex-col justify-between rounded-2xl border p-5 shadow-2xs transition-colors"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="bg-brand-soft text-primary flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold">
                      {ptn.shortTag}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-foreground font-bold">{ptn.name}</h3>
                      <p className="text-muted-foreground text-xs">{ptn.tier}</p>
                    </div>
                  </div>
                  <StatusBadge
                    className="shrink-0 whitespace-nowrap"
                    tone={ptn.mebiOsConnected ? "success" : "neutral"}
                    dot={ptn.mebiOsConnected}
                  >
                    {ptn.mebiOsConnected ? t("mebiOsConnected") : t("standard")}
                  </StatusBadge>
                </div>

                <div className="text-muted-foreground mt-4 space-y-1.5 text-xs">
                  <p>
                    {t("industryLabel")}{" "}
                    <span className="text-foreground font-medium">{ptn.industry}</span>
                  </p>
                  <p className="inline-flex items-center gap-1.5">
                    <Mail className="size-3.5" />
                    <span>{ptn.contactEmail}</span>
                  </p>
                </div>
              </div>

              <div className="border-border mt-4 flex items-center justify-between border-t pt-3.5 text-xs">
                <span className="text-muted-foreground inline-flex items-center gap-1.5">
                  <Network className="text-primary size-3.5" />
                  {t("ecosystemLink")}
                </span>
                <span className="bg-brand-soft text-accent-foreground rounded-full px-2.5 py-0.5 font-semibold tabular-nums">
                  {t("projectsCount", { count: ptn.connectedProjects })}
                </span>
              </div>
            </div>
          ))}
        </div>
      </DataListView>
    </Page>
  );
};
