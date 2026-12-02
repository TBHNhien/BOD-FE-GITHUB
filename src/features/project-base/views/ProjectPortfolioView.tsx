"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  CalendarDays,
  ChartColumnIncreasing,
  ChartPie,
  CheckCircle2,
  CircleAlert,
  Clock,
  Coins,
  FolderKanban,
  Layers,
  Target,
  TrendingUp,
  Users,
  Activity,
  Building2,
  Percent,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ComboChart,
  DashboardSkeleton,
  ErrorState,
  FilterPillSelect,
  KpiTile,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal } from "@/shared/utils/format.utils";
import { LegendDonutCard } from "../components/LegendDonutCard";
import { PortfolioProjectCard } from "../components/PortfolioProjectCard";
import { pbQueries } from "../queries/project-base.queries";
import type { PbSector, PbStatus } from "../types/project-base.type";

const ALL = "all";
const HEALTH_COLOR = {
  onTrack: "var(--chart-1)",
  atRisk: "var(--chart-2)",
  delayed: "var(--destructive)",
} as const;

const FinanceRow = ({
  icon: Icon,
  label,
  value,
  tint,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tint?: string;
}) => (
  <div className={cn("bg-muted/60 flex items-center gap-3 rounded-xl px-3 py-2.5", tint)}>
    <Icon aria-hidden className="text-primary size-6 shrink-0" />
    <div className="min-w-0">
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
      <p className="text-foreground text-base font-bold tabular-nums">{value}</p>
    </div>
  </div>
);

/** 2.1 Project Portfolio – Danh mục dự án (ảnh 1-project, 01/12/2026) — toàn bộ là dữ liệu mẫu, BE chưa có API. */
export const ProjectPortfolioView = () => {
  const t = useTranslations("projectBase");
  const tSector = useTranslations("projectBase.sectors");
  const tStatus = useTranslations("projectBase.status");
  const tHealth = useTranslations("projectBase.health");
  const query = useQuery(pbQueries.portfolio());
  const data = query.data;

  const [status, setStatus] = useState<PbStatus | typeof ALL>(ALL);
  const [sector, setSector] = useState<PbSector | typeof ALL>(ALL);

  const projects = (data?.projects ?? []).filter(
    (p) => (status === ALL || p.status === status) && (sector === ALL || p.sector === sector),
  );

  const allOption = { value: ALL, label: t("allValue") };
  const unit = t("unit");
  const money = (value: number) => `${formatDecimal(value)} ${unit}`;

  return (
    <Page
      titleIcon={FolderKanban}
      title={t("portfolio.title")}
      subtitle={t("portfolio.subtitle")}
      actions={
        <div className="flex flex-wrap items-center gap-3">
          <FilterPillSelect
            icon={CalendarDays}
            label={t("portfolio.filters.time")}
            value="year"
            options={[{ value: "year", label: t("portfolio.filters.year") }]}
          />
          <FilterPillSelect
            icon={Layers}
            label={t("portfolio.filters.sector")}
            value={sector}
            onChange={(next) => setSector(next as PbSector | typeof ALL)}
            options={[
              allOption,
              ...(["digital", "aiot", "infra", "agri", "other"] as const).map((code) => ({
                value: code,
                label: tSector(code),
              })),
            ]}
          />
          <FilterPillSelect
            icon={Building2}
            label={t("portfolio.filters.client")}
            value={ALL}
            options={[allOption]}
          />
          <FilterPillSelect
            icon={Users}
            label={t("portfolio.filters.pm")}
            value={ALL}
            options={[allOption]}
          />
        </div>
      }
    >
      {query.isLoading && <DashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div className="space-y-5">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
            <KpiTile
              mock
              icon={<FolderKanban className="size-5" />}
              label={t("portfolio.kpi.total")}
              value={String(data!.kpis.total)}
            />
            <KpiTile
              mock
              icon={<Clock className="size-5" />}
              label={t("portfolio.kpi.inProgress")}
              value={String(data!.kpis.inProgress)}
            />
            <KpiTile
              mock
              icon={<CheckCircle2 className="size-5" />}
              label={t("portfolio.kpi.completed")}
              value={String(data!.kpis.completed)}
            />
            <KpiTile
              mock
              icon={<CircleAlert className="size-5" />}
              label={t("portfolio.kpi.delayed")}
              value={String(data!.kpis.delayed)}
              accent="warning"
            />
            <KpiTile
              mock
              icon={<Target className="size-5" />}
              label={t("portfolio.kpi.avgMargin")}
              value={`${formatDecimal(data!.kpis.avgMargin)}%`}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <LegendDonutCard
              className="lg:col-span-5"
              title={t("portfolio.sectorCard.title")}
              titleIcon={ChartPie}
              ariaLabel={t("portfolio.sectorCard.aria")}
              rows={data!.sectors.map((s) => ({
                label: tSector(s.code),
                value: s.count,
                text: `${Math.round((s.count / data!.kpis.total) * 100)}%`,
              }))}
              center={
                <>
                  <span className="text-foreground text-2xl font-extrabold tabular-nums">
                    {data!.kpis.total}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {t("portfolio.sectorCard.center")}
                  </span>
                </>
              }
            />

            <SectionCard
              mock
              className="lg:col-span-7"
              title={t("portfolio.progressCard.title")}
              titleIcon={TrendingUp}
            >
              <div className="@container">
                <div className="flex flex-col gap-4 @min-[34rem]:flex-row @min-[34rem]:items-center">
                  <div className="min-w-0 flex-1">
                    <ComboChart
                      xAxis="month"
                      yAxis="progress"
                      ariaLabel={t("portfolio.progressCard.aria")}
                      labels={data!.progress.labels}
                      formatTick={(v) => `${Math.round(v)}%`}
                      height={200}
                      lines={[
                        {
                          label: t("portfolio.progressCard.plan"),
                          color: "var(--chart-1)",
                          values: data!.progress.plan,
                        },
                        {
                          label: t("portfolio.progressCard.actual"),
                          color: "var(--chart-2)",
                          values: data!.progress.actual,
                        },
                      ]}
                    />
                    <p className="text-muted-foreground mt-1 flex justify-center gap-5 text-xs">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="bg-chart-1 h-0.5 w-4 rounded-full" />
                        {t("portfolio.progressCard.plan")}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <span className="bg-chart-2 h-0.5 w-4 rounded-full" />
                        {t("portfolio.progressCard.actual")}
                      </span>
                    </p>
                  </div>
                  <dl className="grid shrink-0 grid-cols-3 gap-2 @min-[34rem]:grid-cols-1">
                    {[
                      {
                        label: t("portfolio.progressCard.avg"),
                        value: `${data!.progress.avgActual}%`,
                        tone: "text-success",
                      },
                      {
                        label: t("portfolio.progressCard.plan"),
                        value: `${data!.progress.avgPlan}%`,
                        tone: "text-success",
                      },
                      {
                        label: t("portfolio.progressCard.variance"),
                        value: `${data!.progress.avgActual - data!.progress.avgPlan}%`,
                        tone: "text-destructive",
                      },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="bg-muted/60 rounded-xl px-4 py-2 text-center"
                      >
                        <dt className="text-muted-foreground text-xs">{item.label}</dt>
                        <dd className={cn("text-2xl font-bold tabular-nums", item.tone)}>
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </SectionCard>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-[minmax(0,3.4fr)_minmax(0,4.8fr)_minmax(0,3.8fr)] 2xl:grid-cols-12">
            <SectionCard
              mock
              className="lg:col-span-1 2xl:col-span-3"
              title={t("portfolio.financeCard.title")}
              titleIcon={Coins}
            >
              <div className="space-y-2">
                <FinanceRow
                  icon={Layers}
                  label={t("portfolio.financeCard.contract")}
                  value={money(data!.finance.contractValue)}
                />
                <FinanceRow
                  icon={ChartColumnIncreasing}
                  label={t("portfolio.financeCard.revenue")}
                  value={money(data!.finance.revenue)}
                />
                <FinanceRow
                  icon={Coins}
                  label={t("portfolio.financeCard.cost")}
                  value={money(data!.finance.cost)}
                  tint="bg-warning-soft/70"
                />
                <FinanceRow
                  icon={Percent}
                  label={t("portfolio.financeCard.grossProfit")}
                  value={`${money(data!.finance.grossProfit)} (${formatDecimal(data!.finance.margin)}%)`}
                />
              </div>
            </SectionCard>

            <SectionCard
              mock
              className="lg:order-last lg:col-span-2 xl:order-none xl:col-span-1 2xl:col-span-5"
              title={t("portfolio.pnlCard.title")}
              titleIcon={ChartColumnIncreasing}
              subtitle={t("chartUnit")}
            >
              <ComboChart
                xAxis="month"
                yAxis="billionVnd"
                ariaLabel={t("portfolio.pnlCard.aria")}
                labels={data!.monthly.labels}
                height={210}
                bars={[
                  {
                    label: t("portfolio.pnlCard.revenue"),
                    color: "var(--chart-1)",
                    values: data!.monthly.revenue,
                  },
                  {
                    label: t("portfolio.pnlCard.cost"),
                    color: "var(--chart-2)",
                    values: data!.monthly.cost,
                  },
                ]}
                lines={[
                  {
                    label: t("portfolio.pnlCard.profit"),
                    color: "var(--chart-4)",
                    values: data!.monthly.profit,
                  },
                ]}
              />
              <p className="text-muted-foreground mt-1 flex flex-nowrap justify-center gap-x-5 overflow-x-auto text-xs whitespace-nowrap">
                {(
                  [
                    ["revenue", "var(--chart-1)"],
                    ["cost", "var(--chart-2)"],
                    ["profit", "var(--chart-4)"],
                  ] as const
                ).map(([key, color]) => (
                  <span key={key} className="inline-flex shrink-0 items-center gap-1.5">
                    <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
                    {t(`portfolio.pnlCard.${key}`)}
                  </span>
                ))}
              </p>
            </SectionCard>

            <LegendDonutCard
              className="lg:col-span-1 2xl:col-span-4"
              title={t("portfolio.statusCard.title")}
              titleIcon={Activity}
              ariaLabel={t("portfolio.statusCard.aria")}
              rows={data!.statusMix.map((s) => ({
                label: tHealth(s.code),
                value: s.count,
                color: HEALTH_COLOR[s.code],
                text: `${Math.round((s.count / data!.kpis.total) * 100)}%`,
              }))}
              center={
                <>
                  <span className="text-foreground text-2xl font-extrabold tabular-nums">
                    {data!.kpis.total}
                  </span>
                  <span className="text-muted-foreground text-xs">
                    {t("portfolio.statusCard.center")}
                  </span>
                </>
              }
            />
          </div>

          <SectionCard
            mock
            title={t("portfolio.list.title")}
            titleIcon={FolderKanban}
            headerRight={
              <Tabs value={status} onValueChange={(v) => setStatus(v as PbStatus | typeof ALL)}>
                <TabsList>
                  <TabsTrigger value={ALL}>
                    {t("portfolio.list.tabAll")} ({data!.kpis.total})
                  </TabsTrigger>
                  <TabsTrigger value="inProgress">
                    {tStatus("inProgress")} ({data!.kpis.inProgress})
                  </TabsTrigger>
                  <TabsTrigger value="completed">
                    {tStatus("completed")} ({data!.kpis.completed})
                  </TabsTrigger>
                  <TabsTrigger value="delayed">
                    {tStatus("delayed")} ({data!.kpis.delayed})
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            }
          >
            {projects.length === 0 ? (
              <p className="text-muted-foreground py-6 text-center text-sm">
                {t("portfolio.list.empty")}
              </p>
            ) : (
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {projects.map((project) => (
                  <PortfolioProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </SectionCard>
        </div>
      )}
    </Page>
  );
};
