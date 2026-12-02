"use client";

import {
  Boxes,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  ChartPie,
  CheckCircle2,
  CalendarClock,
  Check,
  Clock,
  Coins,
  FileText,
  Folder,
  Layers,
  Mail,
  MapPin,
  Phone,
  Receipt,
  Star,
  Target,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  ComboChart,
  ProgressBar,
  SectionCard,
  StatusBadge,
  type StatusTone,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type {
  PbCashState,
  PbMilestoneState,
  PbProjectDetail,
  PbStatus,
} from "../types/project-base.type";
import { LegendDonutCard } from "./LegendDonutCard";

const BILLION = 1_000_000_000;
const vnd = (value: number) => formatNumber(value);
/** VND → "X,X tỷ" cho ô KPI hẹp. */
const bn = (value: number, unit: string) => `${formatDecimal(value / BILLION)} ${unit}`;
const pct = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 100) : 0);

const Mini = ({
  icon: Icon,
  value,
  label,
  tint,
}: {
  icon: LucideIcon;
  value: string;
  label: string;
  tint?: string;
}) => (
  <div className={cn("bg-muted/60 flex items-center gap-2.5 rounded-xl px-3 py-2.5", tint)}>
    <Icon aria-hidden className="text-primary size-5 shrink-0" />
    <div className="min-w-0">
      <p className="text-foreground text-base leading-tight font-bold tabular-nums">{value}</p>
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
    </div>
  </div>
);

const Center = ({ value, label }: { value: string; label: string }) => (
  <>
    <span className="text-foreground text-base font-extrabold tabular-nums">{value}</span>
    <span className="text-muted-foreground text-xs">{label}</span>
  </>
);

export const STATUS_TONE: Record<PbStatus, StatusTone> = {
  inProgress: "success",
  completed: "info",
  delayed: "danger",
};

export const CustomerSection = ({ detail }: { detail: PbProjectDetail }) => {
  const t = useTranslations("projectBase.detail");
  const c = detail.customer;
  const tRoot = useTranslations("projectBase");
  const unit = tRoot("unit");

  const rows: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Layers, label: t("customer.segment"), value: c.segment },
    { icon: Users, label: t("customer.scale"), value: c.scale },
    { icon: MapPin, label: t("customer.address"), value: c.address },
    { icon: UserRound, label: t("customer.representative"), value: c.representative },
    { icon: Phone, label: "", value: c.phone },
    { icon: Mail, label: "", value: c.email },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
      <SectionCard
        mock
        className="lg:col-span-2 xl:col-span-4 2xl:col-span-5"
        title={t("customer.title", { name: detail.client })}
        titleIcon={Building2}
      >
        <div className="@container">
          <div className="flex flex-col gap-4 @min-[26rem]:flex-row">
            <div className="flex shrink-0 flex-col items-center gap-2 @min-[26rem]:w-28">
              <span className="bg-brand-soft text-primary flex size-20 items-center justify-center rounded-2xl text-2xl font-extrabold">
                {c.short}
              </span>
              {c.strategic && (
                <StatusBadge tone="warning">
                  <Star aria-hidden className="size-3" />
                  {t("customer.strategic")}
                </StatusBadge>
              )}
            </div>
            <ul className="min-w-0 flex-1 space-y-1.5 text-sm">
              {rows.map((row) => (
                <li key={row.value} className="flex items-start gap-2">
                  <row.icon aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <span className="text-foreground min-w-0 leading-snug wrap-anywhere">
                    {row.label && <span className="text-muted-foreground">{row.label}: </span>}
                    {row.value}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        mock
        className="lg:col-span-1 xl:col-span-4 2xl:col-span-3"
        title={t("relation.title")}
        titleIcon={Layers}
      >
        <div className="grid grid-cols-2 gap-2">
          <Mini icon={Boxes} value={String(c.projectCount)} label={t("relation.projects")} />
          <Mini
            icon={Coins}
            value={bn(c.totalValue, unit)}
            label={t("relation.totalValue")}
            tint="bg-warning-soft/70"
          />
          <Mini
            icon={ChartColumnIncreasing}
            value={bn(c.recognizedRevenue, unit)}
            label={t("relation.recognizedRevenue")}
          />
          <Mini icon={Wallet} value={bn(c.receivable, unit)} label={t("relation.receivable")} />
        </div>
      </SectionCard>

      <LegendDonutCard
        className="lg:col-span-1 xl:col-span-4 2xl:col-span-4"
        title={t("clientPortfolio.title", { name: detail.client })}
        titleIcon={ChartPie}
        ariaLabel={t("clientPortfolio.aria")}
        rows={c.projects.map((p) => ({
          label: p.name,
          value: p.value,
          text: `${bn(p.value, unit)} (${pct(p.value, c.totalValue)}%)`,
        }))}
        center={<Center value={bn(c.totalValue, unit)} label={t("clientPortfolio.center")} />}
      />
    </div>
  );
};

export const ProjectTeamSection = ({ detail }: { detail: PbProjectDetail }) => {
  const t = useTranslations("projectBase.detail");
  const tStatus = useTranslations("projectBase.status");
  const totalPeople = detail.team.reduce((sum, r) => sum + r.count, 0);

  const fields: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: FileText, label: t("p360.code"), value: detail.code },
    { icon: Folder, label: t("p360.name"), value: detail.name },
    { icon: Target, label: t("p360.goal"), value: detail.goal },
    { icon: Coins, label: t("p360.value"), value: `${vnd(detail.contractValue)} VND` },
    { icon: Layers, label: t("p360.form"), value: t(`types.${detail.type}`) },
    {
      icon: CalendarDays,
      label: t("p360.period"),
      value: t("p360.periodValue", { start: detail.start, end: detail.end, days: detail.days }),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCard
        mock
        className="xl:col-span-5"
        title={t("p360.title", { name: detail.name })}
        titleIcon={Folder}
      >
        <dl className="divide-border divide-y text-sm">
          {fields.map((f) => (
            <div key={f.label} className="flex gap-3 py-2 first:pt-0">
              <dt className="text-muted-foreground flex w-36 shrink-0 items-center gap-2">
                <f.icon aria-hidden className="text-primary size-4 shrink-0" />
                {f.label}
              </dt>
              <dd className="text-foreground min-w-0 flex-1 leading-snug font-medium">{f.value}</dd>
            </div>
          ))}
          <div className="flex items-center gap-3 py-2 last:pb-0">
            <dt className="text-muted-foreground flex w-36 shrink-0 items-center gap-2">
              <Clock aria-hidden className="text-primary size-4 shrink-0" />
              {t("p360.status")}
            </dt>
            <dd className="min-w-0 flex-1 space-y-1.5">
              <StatusBadge tone={STATUS_TONE[detail.status]}>
                {tStatus(detail.status)} ({detail.progress}%)
              </StatusBadge>
              <ProgressBar value={detail.progress} ariaLabel={t("p360.status")} />
            </dd>
          </div>
        </dl>
      </SectionCard>

      <div className="space-y-5 xl:col-span-7">
        <LegendDonutCard
          title={t("team.title", { count: totalPeople })}
          titleIcon={Users}
          ariaLabel={t("team.aria")}
          rows={detail.team.map((r) => ({
            label: t(`team.roles.${r.code}`),
            value: r.count,
            text: `${r.count} (${pct(r.count, totalPeople)}%)`,
          }))}
          center={<Center value={String(totalPeople)} label={t("team.center")} />}
        />
        <SectionCard mock title={t("workstream.title")} titleIcon={Boxes}>
          <div className="@container">
            <ul className="grid grid-cols-1 gap-3 @min-[24rem]:grid-cols-2 @min-[36rem]:grid-cols-3">
              {detail.workstreams.map((w) => (
                <li key={w.code} className="bg-muted/60 rounded-xl px-3 py-2.5">
                  <p className="text-foreground text-sm font-semibold">
                    {t(`workstream.names.${w.code}`)}
                  </p>
                  <p className="text-muted-foreground text-xs leading-snug">{w.scope}</p>
                </li>
              ))}
            </ul>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

export const ProjectFinanceSection = ({ detail }: { detail: PbProjectDetail }) => {
  const t = useTranslations("projectBase.detail");
  const { pnl } = detail;
  const totalCost = detail.costs.reduce((sum, c) => sum + c.amount, 0);

  const rows: { icon: LucideIcon; label: string; value: string; strong?: boolean }[] = [
    { icon: Layers, label: t("pnl.contract"), value: vnd(detail.contractValue) },
    {
      icon: ChartColumnIncreasing,
      label: t("pnl.revenue"),
      value: `${vnd(pnl.revenue)} (${pct(pnl.revenue, detail.contractValue)}%)`,
    },
    {
      icon: Coins,
      label: t("pnl.cost"),
      value: `${vnd(pnl.cost)} (${pct(pnl.cost, detail.contractValue)}%)`,
    },
    { icon: Target, label: t("pnl.grossProfit"), value: vnd(pnl.grossProfit) },
    { icon: Receipt, label: t("pnl.margin"), value: `${formatDecimal(pnl.margin)}%`, strong: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <SectionCard
        mock
        className="lg:col-span-7"
        title={t("pnl.title")}
        titleIcon={ChartColumnIncreasing}
      >
        <div className="@container">
          <div className="flex flex-col gap-5 @min-[40rem]:flex-row">
            <dl className="w-full shrink-0 space-y-2 @min-[40rem]:w-[18rem]">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="bg-muted/60 flex items-center gap-2.5 rounded-xl px-3 py-2"
                >
                  <r.icon aria-hidden className="text-primary size-5 shrink-0" />
                  <dt className="text-muted-foreground min-w-0 flex-1 text-xs leading-snug">
                    {r.label}
                  </dt>
                  <dd
                    className={cn(
                      "text-foreground shrink-0 text-sm font-bold tabular-nums",
                      r.strong && "text-success text-lg",
                    )}
                  >
                    {r.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="min-w-0 flex-1">
              <p className="text-foreground mb-1 text-center text-xs font-semibold">
                {t("pnl.chartTitle")}
              </p>
              <ComboChart
                xAxis="month"
                yAxis="billionVnd"
                ariaLabel={t("pnl.aria")}
                labels={pnl.labels}
                height={200}
                bars={[
                  {
                    label: t("pnl.revenueLegend"),
                    color: "var(--chart-1)",
                    values: pnl.revenueSeries,
                  },
                  { label: t("pnl.costLegend"), color: "var(--chart-2)", values: pnl.costSeries },
                ]}
                lines={[
                  {
                    label: t("pnl.profitLegend"),
                    color: "var(--chart-4)",
                    values: pnl.profitSeries,
                  },
                ]}
              />
              <p className="text-muted-foreground mt-1 flex flex-wrap justify-center gap-x-4 text-xs">
                {(
                  [
                    ["revenueLegend", "var(--chart-1)"],
                    ["costLegend", "var(--chart-2)"],
                    ["profitLegend", "var(--chart-4)"],
                  ] as const
                ).map(([key, color]) => (
                  <span key={key} className="inline-flex items-center gap-1.5">
                    <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
                    {t(`pnl.${key}`)}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </SectionCard>

      <LegendDonutCard
        className="lg:col-span-5"
        title={`${t("costs.title")} (${vnd(totalCost)})`}
        titleIcon={ChartPie}
        ariaLabel={t("costs.aria")}
        rows={detail.costs.map((c) => ({
          label: t(`costs.groups.${c.code}`),
          value: c.amount,
          text: `${pct(c.amount, totalCost)}%`,
        }))}
        center={
          <Center
            value={`${formatNumber(Math.round(totalCost / 1_000_000))} tr`}
            label={t("costs.center")}
          />
        }
      />
    </div>
  );
};

const MILESTONE_STYLE: Record<PbMilestoneState, { tone: StatusTone; dot: string; line: string }> = {
  accepted: { tone: "success", dot: "bg-success text-white", line: "bg-success" },
  inProgress: { tone: "warning", dot: "bg-warning text-white", line: "bg-border" },
  pending: { tone: "neutral", dot: "bg-card border-border border-2", line: "bg-border" },
};

const CASH_STYLE: Record<
  PbCashState,
  { dot: string; line: string; text: string; icon: LucideIcon; tint: string }
> = {
  received: {
    dot: "bg-success",
    line: "bg-success",
    text: "text-success",
    icon: CheckCircle2,
    tint: "bg-success-soft/70",
  },
  upcoming: {
    dot: "bg-chart-4",
    line: "bg-chart-4",
    text: "text-chart-4",
    icon: CalendarClock,
    tint: "bg-chart-4/10",
  },
  remaining: {
    dot: "bg-muted-foreground/50",
    line: "bg-border",
    text: "text-muted-foreground",
    icon: Clock,
    tint: "bg-muted/60",
  },
};

export const ProjectPaymentSection = ({ detail }: { detail: PbProjectDetail }) => {
  const t = useTranslations("projectBase.detail");

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <SectionCard
        mock
        className="lg:col-span-12 2xl:col-span-5"
        title={t("acceptance.title")}
        titleIcon={CheckCircle2}
      >
        <ol className="grid grid-cols-2 gap-x-2.5 gap-y-5 md:grid-cols-4 md:gap-y-0">
          {detail.milestones.map((m, i) => (
            <li key={m.code} className="min-w-0">
              <div className="relative mb-2 flex justify-center">
                {i < detail.milestones.length - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-1/2 hidden h-0.5 w-[calc(100%+0.625rem)] -translate-y-1/2 md:block",
                      MILESTONE_STYLE[m.state].line,
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 flex size-6 items-center justify-center rounded-full",
                    MILESTONE_STYLE[m.state].dot,
                  )}
                >
                  {m.state === "accepted" && <CheckCircle2 aria-hidden className="size-4" />}
                  {m.state === "inProgress" && <Clock aria-hidden className="size-4" />}
                </span>
              </div>
              <div className="bg-muted/60 h-full rounded-xl px-2 py-3 text-center">
                <p className="text-foreground text-sm font-bold">{m.code}</p>
                <p className="text-muted-foreground min-h-8 text-xs leading-snug">{m.title}</p>
                <p className="text-foreground mt-1 text-xs font-bold tabular-nums">
                  {vnd(m.amount)}
                </p>
                <p className="text-muted-foreground text-xs tabular-nums">({m.percent}%)</p>
                <p className="text-muted-foreground mt-1 text-xs tabular-nums">{m.date}</p>
                <StatusBadge tone={MILESTONE_STYLE[m.state].tone} className="mt-1.5">
                  {t(`acceptance.states.${m.state}`)}
                </StatusBadge>
              </div>
            </li>
          ))}
        </ol>
      </SectionCard>

      <SectionCard
        mock
        className="lg:col-span-7 2xl:col-span-4"
        title={t("cash.title")}
        titleIcon={Wallet}
      >
        <p className="bg-success-soft/70 text-foreground mb-3 flex items-center justify-center gap-2 rounded-full px-3 py-1.5 text-sm">
          <Layers aria-hidden className="text-success size-4 shrink-0" />
          {t("cash.total")}:{" "}
          <span className="text-success font-bold tabular-nums">
            {vnd(detail.contractValue)} VND
          </span>
        </p>
        <ul className="grid grid-cols-3 gap-2">
          {detail.cashflow.items.map((item) => {
            const style = CASH_STYLE[item.code];
            return (
              <li key={item.code} className={cn("rounded-xl px-2 py-2 text-center", style.tint)}>
                <style.icon aria-hidden className={cn("mx-auto size-5", style.text)} />
                <p className="text-muted-foreground mt-0.5 text-xs">
                  {t(`cash.states.${item.code}`)}
                </p>
                <p className="text-foreground text-xs font-bold tabular-nums">{vnd(item.amount)}</p>
                <p className="text-muted-foreground text-xs tabular-nums">({item.percent}%)</p>
              </li>
            );
          })}
        </ul>
        <ol className="mt-4 flex items-start">
          {detail.cashflow.timeline.map((point, i) => (
            <li key={point.label} className="flex flex-1 flex-col items-center gap-1 text-center">
              <div className="relative flex w-full justify-center">
                {i < detail.cashflow.timeline.length - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-1/2 h-0.5 w-full -translate-y-1/2",
                      CASH_STYLE[point.state].line,
                    )}
                  />
                )}
                <span
                  className={cn(
                    "relative z-10 flex size-5 items-center justify-center rounded-full text-white",
                    point.state === "remaining" ? "bg-card border-border border-2" : "",
                    point.state !== "remaining" && CASH_STYLE[point.state].dot,
                  )}
                >
                  {point.state !== "remaining" && <Check aria-hidden className="size-3.5" />}
                </span>
              </div>
              <span className="text-foreground text-xs font-bold">{point.label}</span>
              {point.amount > 0 && (
                <>
                  <span
                    className={cn(
                      "text-xs font-semibold tabular-nums",
                      CASH_STYLE[point.state].text,
                    )}
                  >
                    {formatNumber(Math.round(point.amount / 1_000_000))} tr
                  </span>
                  <span className={cn("text-xs font-semibold", CASH_STYLE[point.state].text)}>
                    {t(`cash.states.${point.state}`)}
                  </span>
                </>
              )}
            </li>
          ))}
        </ol>
      </SectionCard>

      <SectionCard
        mock
        className="lg:col-span-5 2xl:col-span-3"
        title={t("docs.title")}
        titleIcon={FileText}
      >
        <ul className="grid grid-cols-2 gap-3">
          {detail.documents.map((d) => (
            <li key={d.code} className="bg-muted/60 rounded-xl px-3 py-3 text-center">
              <FileText aria-hidden className="text-primary mx-auto size-5" />
              <p className="text-foreground mt-1 text-sm font-semibold">
                {t(`docs.types.${d.code}`)}
              </p>
              <p className="text-primary text-lg font-bold tabular-nums">{d.count}</p>
            </li>
          ))}
        </ul>
      </SectionCard>
    </div>
  );
};
