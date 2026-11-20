"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BrainCircuit, CircleDollarSign, Cpu, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, useQueryStates } from "nuqs";
import { AiSectionPage, formatUsd } from "@/features/ai-usage";
import {
  DataCardSkeleton,
  DataListView,
  FilterDrawer,
  FilterToolbar,
  StatusBadge,
  type StatusTone,
} from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { AiAgentFilterFields } from "../components/AiAgentFilterFields";
import { aiAgentQueries } from "../queries/ai-agent.queries";
import type { AiAgentItem } from "../types/ai-agent.type";

const AGENT_STATUS_TONE: Record<AiAgentItem["status"], StatusTone> = {
  running: "success",
  training: "info",
  attention: "warning",
};

export const AiAgentListView = () => {
  const t = useTranslations("aiAgents");
  const tStatus = useTranslations("aiAgents.status");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [draftProtocol, setDraftProtocol] = useState("");

  const [params, setParams] = useQueryStates(
    {
      q: parseAsString.withDefault(""),
      protocol: parseAsString.withDefault(""),
    },
    { history: "replace", clearOnDefault: true },
  );

  const query = useQuery(
    aiAgentQueries.list({
      q: params.q || undefined,
      protocol: params.protocol || undefined,
    }),
  );

  const items = query.data ?? [];

  return (
    <AiSectionPage>
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={<DataCardSkeleton count={4} columns={2} showTags />}
        toolbar={
          <FilterToolbar
            searchValue={params.q}
            onSearchChange={(q) => void setParams({ q })}
            inlineFilters={
              <AiAgentFilterFields
                layout="inline"
                protocol={params.protocol}
                onChange={(protocol) => void setParams({ protocol })}
              />
            }
            activeFilterCount={params.protocol ? 1 : 0}
            onOpenFilter={() => {
              setDraftProtocol(params.protocol);
              setDrawerOpen(true);
            }}
          />
        }
      >
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {items.map((agent) => (
            <div
              key={agent.id}
              className="border-border bg-card hover:border-primary/35 flex flex-col justify-between rounded-2xl border p-5 shadow-2xs transition-colors"
            >
              <div>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-[#f2efff] text-[#ec6f2d] dark:bg-violet-950/45 dark:text-[#ff9b73]">
                      <BrainCircuit className="size-5.5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-foreground font-bold">{agent.name}</h3>
                        <span className="text-muted-foreground font-mono text-xs">
                          {agent.code}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-xs">{agent.organizationUnit}</p>
                    </div>
                  </div>
                  <StatusBadge tone={AGENT_STATUS_TONE[agent.status]} dot>
                    {tStatus(agent.status)}
                  </StatusBadge>
                </div>

                <div className="border-border/70 mt-3.5 border-t pt-3 text-xs leading-relaxed">
                  <span className="text-foreground font-semibold">{t("personaLabel")} </span>
                  <span className="text-muted-foreground">{agent.persona}</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {agent.skills.map((skill) => (
                    <span
                      key={skill}
                      className="bg-muted text-foreground inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium"
                    >
                      <Sparkles className="text-primary size-3" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs tabular-nums">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-muted-foreground inline-flex items-center gap-1.5 font-medium">
                    <Cpu className="text-primary size-3.5" />
                    {agent.protocol}
                  </span>
                  <span className="text-muted-foreground inline-flex items-center gap-1.5 font-medium">
                    <CircleDollarSign className="text-warning size-3.5" />
                    {t("aiCost", {
                      model: agent.primaryModel,
                      cost: formatUsd(agent.monthlyAiCost),
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span>
                    {t("completionLabel")}{" "}
                    <strong className="text-primary">{formatDecimal(agent.completionRate)}%</strong>
                  </span>
                  <span>
                    {t("tasksLabel")} <strong>{formatNumber(agent.monthlyTasks)}</strong>
                  </span>
                  <span className="text-success font-semibold">
                    {t("hoursSaved", { hours: formatNumber(agent.hoursSaved) })}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </DataListView>

      <FilterDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        hasActiveDraft={Boolean(draftProtocol)}
        onClear={() => {
          setDraftProtocol("");
          void setParams({ protocol: "" });
        }}
        onApply={() => void setParams({ protocol: draftProtocol })}
      >
        <AiAgentFilterFields
          layout="stacked"
          protocol={draftProtocol}
          onChange={setDraftProtocol}
        />
      </FilterDrawer>
    </AiSectionPage>
  );
};
