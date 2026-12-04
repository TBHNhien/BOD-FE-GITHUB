"use client";

import { useState } from "react";
import {
  Boxes,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  ChartPie,
  CheckCircle2,
  Clock,
  Coins,
  Eye,
  FileSpreadsheet,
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
  AppButton,
  ComboChart,
  DetailSheet,
  ProgressBar,
  SectionCard,
  StatusBadge,
  TruncatedText,
  type StatusTone,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { PbMilestoneState, PbProjectDetail, PbStatus } from "../types/project-base.type";
import { LegendDonutCard } from "./LegendDonutCard";

const BILLION = 1_000_000_000;
const vnd = (value: number) => formatNumber(Math.round(value));
const bn = (value: number, unit: string) => `${formatDecimal(value / BILLION)} ${unit}`;
const pct = (part: number, total: number) => (total > 0 ? Math.round((part / total) * 100) : 0);

export interface ProjectResolvedFlags {
  isRealProject: boolean;
  hasRealFinance: boolean;
  hasRealPhases: boolean;
}

export interface ProjectWorkstreamDisplayItem {
  key: string;
  name: string;
  scope: string;
  /** Nguồn BE: sản phẩm gắn dự án hay giai đoạn dự án (khi chưa gắn sản phẩm). */
  kind?: "product" | "phase";
}

export interface ProjectPdfDocItem {
  id: string;
  title: string;
  fileName: string;
  codeBadge: string;
  updatedAt: string;
  countLabel: string;
  statusTone: StatusTone;
  statusLabel: string;
  summaryRows: { label: string; value: string }[];
}

const Mini = ({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) => (
  <div className="bg-muted/50 flex items-center gap-2.5 rounded-xl px-3 py-2.5">
    <Icon aria-hidden className="text-primary size-4 shrink-0" />
    <div className="min-w-0">
      <p className="text-foreground text-sm leading-tight font-bold tabular-nums sm:text-base">
        {value}
      </p>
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

/**
 * Section 1 — Project 360°:
 * Hồ sơ toàn diện dự án + Cơ cấu nhân sự + Phạm vi hạng mục / sản phẩm triển khai.
 */
export const Project360Section = ({
  detail,
  workstreams,
  isRealProject,
}: {
  detail: PbProjectDetail;
  workstreams: readonly ProjectWorkstreamDisplayItem[];
  isRealProject: boolean;
}) => {
  const t = useTranslations("projectBase.detail");
  const tStatus = useTranslations("projectBase.status");
  const totalPeople = detail.team.reduce((sum, r) => sum + r.count, 0);

  const fields: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: FileText, label: t("p360.code"), value: detail.code },
    { icon: Folder, label: t("p360.name"), value: detail.name },
    { icon: Building2, label: t("p360.client"), value: detail.client },
    { icon: UserRound, label: t("p360.pm"), value: detail.pm },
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
        mock={!isRealProject}
        className="xl:col-span-5"
        title={t("p360.cardTitle")}
        titleIcon={Folder}
      >
        <dl className="divide-border divide-y text-sm">
          {fields.map((f) => (
            <div
              key={f.label}
              className="flex flex-col gap-1 py-2.5 first:pt-0 sm:flex-row sm:items-start sm:gap-3"
            >
              <dt className="text-muted-foreground flex shrink-0 items-center gap-2 sm:w-36">
                <f.icon aria-hidden className="text-primary size-4 shrink-0" />
                {f.label}
              </dt>
              <dd className="text-foreground min-w-0 flex-1 leading-snug font-medium wrap-anywhere">
                {f.value}
              </dd>
            </div>
          ))}
          <div className="flex flex-col gap-1.5 py-2.5 last:pb-0 sm:flex-row sm:items-center sm:gap-3">
            <dt className="text-muted-foreground flex shrink-0 items-center gap-2 sm:w-36">
              <Clock aria-hidden className="text-primary size-4 shrink-0" />
              {t("p360.status")}
            </dt>
            <dd className="min-w-0 flex-1 space-y-1.5">
              <StatusBadge tone={STATUS_TONE[detail.status]} dot>
                {tStatus(detail.status)} ({detail.progress}%)
              </StatusBadge>
              <ProgressBar value={detail.progress} ariaLabel={t("p360.status")} />
            </dd>
          </div>
        </dl>
      </SectionCard>

      <div className="space-y-5 xl:col-span-7">
        {/* shortcut: BE chỉ lưu tổng headcount dự án, chưa tách cơ cấu vai trò DEV/BA/QA — tỷ lệ vai trò đang suy ra từ mẫu chuẩn. */}
        <LegendDonutCard
          mock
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

        <SectionCard mock={!isRealProject} title={t("workstream.title")} titleIcon={Boxes}>
          <div className="@container">
            {workstreams[0]?.kind === "phase" && (
              <p className="text-muted-foreground mb-3 text-xs">{t("workstream.fromPhases")}</p>
            )}
            <ul className="grid grid-cols-1 gap-3 @min-[22rem]:grid-cols-2 @min-[36rem]:grid-cols-3">
              {workstreams.length === 0 && (
                <li className="text-muted-foreground col-span-full py-4 text-center text-sm">
                  {t("workstream.empty")}
                </li>
              )}
              {workstreams.map((w) => (
                <li key={w.key} className="bg-muted/50 rounded-xl px-3 py-2.5">
                  <p className="text-foreground text-sm font-semibold">
                    {w.kind === "phase" && (
                      <span className="text-muted-foreground mr-1.5 text-xs font-medium">
                        {t("workstream.phaseTag")}
                      </span>
                    )}
                    {w.name}
                  </p>
                  <p className="text-muted-foreground mt-0.5 text-xs leading-snug">{w.scope}</p>
                </li>
              ))}
            </ul>
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

/**
 * Section 2 — Customer 360°:
 * Hồ sơ khách hàng sở hữu dự án + Quan hệ hợp tác + Cơ cấu hợp phần triển khai cho KH đó.
 */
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
      {/* shortcut: BE ProjectDetail mới trả id/code/name của khách hàng, chưa trả quy mô & danh mục hợp phần KH — bổ sung mẫu có data-mock. */}
      <SectionCard
        mock
        className="lg:col-span-2 xl:col-span-4 2xl:col-span-5"
        title={t("customer.title", { name: detail.client })}
        titleIcon={Building2}
      >
        <div className="@container">
          <div className="flex flex-col gap-4 @min-[24rem]:flex-row">
            <div className="flex shrink-0 flex-row items-center gap-3 @min-[24rem]:w-28 @min-[24rem]:flex-col @min-[24rem]:items-center @min-[24rem]:gap-2">
              <span className="border-border bg-muted/60 text-foreground flex size-16 items-center justify-center rounded-2xl border text-xl font-extrabold @min-[24rem]:size-20 @min-[24rem]:text-2xl">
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
                <li key={`${row.label}-${row.value}`} className="flex items-start gap-2">
                  <row.icon aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <span className="text-foreground min-w-0 leading-snug wrap-anywhere">
                    {Boolean(row.label) && (
                      <span className="text-muted-foreground">{row.label}: </span>
                    )}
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
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Mini icon={Boxes} value={String(c.projectCount)} label={t("relation.projects")} />
          <Mini icon={Coins} value={bn(c.totalValue, unit)} label={t("relation.totalValue")} />
          <Mini
            icon={ChartColumnIncreasing}
            value={bn(c.recognizedRevenue, unit)}
            label={t("relation.recognizedRevenue")}
          />
          <Mini icon={Wallet} value={bn(c.receivable, unit)} label={t("relation.receivable")} />
        </div>
      </SectionCard>

      <LegendDonutCard
        mock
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

/**
 * Section 3 — P&L:
 * Kết quả Lãi/Lỗ cấp dự án + Biểu đồ Doanh thu – Chi phí – Lợi nhuận + Cơ cấu chi phí.
 */
export const ProjectFinanceSection = ({ detail }: { detail: PbProjectDetail }) => {
  const t = useTranslations("projectBase.detail");
  const { pnl } = detail;
  const totalCost = detail.costs.reduce((sum, c) => sum + c.amount, 0);

  const rows: { icon: LucideIcon; label: string; value: string; strong?: boolean }[] = [
    {
      icon: Layers,
      label: t("pnl.contract"),
      value: formatBillionVnd(detail.contractValue / BILLION),
    },
    {
      icon: ChartColumnIncreasing,
      label: t("pnl.revenue"),
      value: `${formatBillionVnd(pnl.revenue / BILLION)} (${pct(pnl.revenue, detail.contractValue)}%)`,
    },
    {
      icon: Coins,
      label: t("pnl.cost"),
      value: `${formatBillionVnd(pnl.cost / BILLION)} (${pct(pnl.cost, detail.contractValue)}%)`,
    },
    {
      icon: Target,
      label: t("pnl.grossProfit"),
      value: formatBillionVnd(pnl.grossProfit / BILLION),
    },
    { icon: Receipt, label: t("pnl.margin"), value: `${formatDecimal(pnl.margin)}%`, strong: true },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      {/* shortcut: chuỗi P&L theo tháng vẫn suy ra từ mẫu (BE chưa trả theo tháng) → thẻ luôn tính là mock. */}
      <SectionCard
        mock
        className="lg:col-span-7"
        title={t("pnl.title")}
        titleIcon={ChartColumnIncreasing}
      >
        <div className="@container">
          <div className="flex flex-col gap-5 @min-[42rem]:flex-row">
            <dl className="w-full shrink-0 space-y-2 @min-[42rem]:w-[17.5rem]">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="bg-muted/50 flex items-center gap-2.5 rounded-xl px-3 py-2"
                >
                  <r.icon aria-hidden className="text-primary size-4 shrink-0" />
                  <dt className="text-muted-foreground min-w-0 flex-1 text-xs leading-snug">
                    {r.label}
                  </dt>
                  <dd
                    className={cn(
                      "text-foreground shrink-0 text-sm font-bold tabular-nums",
                      r.strong && "text-success text-base",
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
                height={210}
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
              <div className="text-muted-foreground mt-2 flex flex-nowrap items-center justify-center gap-4 overflow-x-auto text-xs whitespace-nowrap">
                {(
                  [
                    ["revenueLegend", "var(--chart-1)"],
                    ["costLegend", "var(--chart-2)"],
                    ["profitLegend", "var(--chart-4)"],
                  ] as const
                ).map(([key, color]) => (
                  <span key={key} className="inline-flex shrink-0 items-center gap-1.5">
                    <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
                    {t(`pnl.${key}`)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* shortcut: BE chưa tách chi phí cấp dự án theo 6 nhóm (Nhân sự/Cloud/IoT/Thuê ngoài...) — hiển thị cơ cấu mẫu kèm data-mock. */}
      <LegendDonutCard
        mock
        className="lg:col-span-5"
        title={`${t("costs.title")} (${formatBillionVnd(totalCost / BILLION)})`}
        titleIcon={ChartPie}
        ariaLabel={t("costs.aria")}
        rows={detail.costs.map((c) => ({
          label: t(`costs.groups.${c.code}`),
          value: c.amount,
          text: `${pct(c.amount, totalCost)}%`,
        }))}
        center={<Center value={formatBillionVnd(totalCost / BILLION)} label={t("costs.center")} />}
      />
    </div>
  );
};

const MILESTONE_STYLE: Record<PbMilestoneState, { tone: StatusTone; dot: string; line: string }> = {
  accepted: { tone: "success", dot: "bg-success text-white", line: "bg-success" },
  inProgress: { tone: "warning", dot: "bg-warning text-white", line: "bg-border" },
  pending: { tone: "neutral", dot: "bg-card border-border border-2", line: "bg-border" },
};

/**
 * Section 4 — Dòng tiền:
 * Thực thu & Thực chi dự án + Hồ sơ pháp lý PDF (HĐ, PL, SoW, BBNT/Hóa đơn) + Tiến độ các đợt nghiệm thu.
 */
export const ProjectCashflowSection = ({
  detail,
  cashInSeries,
  cashOutSeries,
  cashReceivedVnd,
  cashPaidVnd,
  pdfDocs,
  hasRealPhases,
}: {
  detail: PbProjectDetail;
  cashInSeries: readonly number[];
  cashOutSeries: readonly number[];
  cashReceivedVnd: number;
  cashPaidVnd: number;
  pdfDocs: readonly ProjectPdfDocItem[];
  hasRealPhases: boolean;
}) => {
  const t = useTranslations("projectBase.detail");
  const [selectedDoc, setSelectedDoc] = useState<ProjectPdfDocItem | null>(null);
  const remainingReceivableVnd = Math.max(0, detail.contractValue - cashReceivedVnd);

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        {/* shortcut: Chuỗi Thực thu / Thực chi từng tháng cấp dự án chưa có API BE riêng — dựng từ tỷ lệ lũy kế kèm data-mock. */}
        <SectionCard mock className="xl:col-span-7" title={t("cash.barTitle")} titleIcon={Wallet}>
          <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <div className="bg-muted/50 rounded-xl px-3 py-2.5">
              <p className="text-muted-foreground text-xs">{t("cash.actualIn")}</p>
              <p className="text-success mt-0.5 text-base font-bold tabular-nums">
                {formatBillionVnd(cashReceivedVnd / BILLION)}
              </p>
            </div>
            <div className="bg-muted/50 rounded-xl px-3 py-2.5">
              <p className="text-muted-foreground text-xs">{t("cash.actualOut")}</p>
              <p className="text-foreground mt-0.5 text-base font-bold tabular-nums">
                {formatBillionVnd(cashPaidVnd / BILLION)}
              </p>
            </div>
            <div className="bg-muted/50 rounded-xl px-3 py-2.5">
              <p className="text-muted-foreground text-xs">{t("cash.remainingIn")}</p>
              <p className="text-primary mt-0.5 text-base font-bold tabular-nums">
                {formatBillionVnd(remainingReceivableVnd / BILLION)}
              </p>
            </div>
          </div>

          <ComboChart
            xAxis="month"
            yAxis="billionVnd"
            ariaLabel={t("cash.barAria")}
            labels={detail.pnl.labels}
            height={210}
            bars={[
              {
                label: t("cash.actualIn"),
                color: "var(--chart-2)",
                values: [...cashInSeries],
              },
              {
                label: t("cash.actualOut"),
                color: "var(--chart-3)",
                values: [...cashOutSeries],
              },
            ]}
          />

          <div className="text-muted-foreground mt-2 flex flex-nowrap items-center justify-center gap-5 overflow-x-auto text-xs whitespace-nowrap">
            <span className="inline-flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-2)" }} />
              {t("cash.actualIn")}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1.5">
              <span className="size-2.5 rounded-xs" style={{ backgroundColor: "var(--chart-3)" }} />
              {t("cash.actualOut")}
            </span>
          </div>
        </SectionCard>

        <SectionCard
          mock
          className="xl:col-span-5"
          title={t("docs.title")}
          titleIcon={FileSpreadsheet}
        >
          <ul className="divide-border divide-y">
            {pdfDocs.map((doc) => (
              <li
                key={doc.id}
                className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-0 last:pb-0"
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <TruncatedText
                      text={doc.title}
                      lines={1}
                      className="text-foreground text-sm font-medium"
                    />
                    <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs tabular-nums">
                      <span>{doc.codeBadge}</span>
                      <span>{doc.countLabel}</span>
                      <span>{doc.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <StatusBadge tone={doc.statusTone} dot>
                    {doc.statusLabel}
                  </StatusBadge>
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setSelectedDoc(doc)}
                    leftIcon={<Eye className="size-3.5" />}
                  >
                    {t("docs.viewPdf")}
                  </AppButton>
                </div>
              </li>
            ))}
          </ul>
        </SectionCard>
      </div>

      <SectionCard mock={!hasRealPhases} title={t("acceptance.title")} titleIcon={CheckCircle2}>
        {detail.milestones.length === 0 && (
          <p className="text-muted-foreground py-4 text-center text-sm">{t("acceptance.empty")}</p>
        )}
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {detail.milestones.map((m, i) => (
            <li key={m.code} className="min-w-0">
              <div className="relative mb-2 hidden justify-center lg:flex">
                {i < detail.milestones.length - 1 && (
                  <span
                    aria-hidden
                    className={cn(
                      "absolute top-1/2 left-1/2 h-0.5 w-[calc(100%+1rem)] -translate-y-1/2",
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
              <div className="bg-muted/50 flex h-full flex-col justify-between rounded-xl px-3 py-3 text-center">
                <div>
                  <p className="text-foreground text-sm font-bold">{m.code}</p>
                  <p className="text-muted-foreground mt-0.5 text-xs leading-snug">{m.title}</p>
                </div>
                <div className="mt-2">
                  <p className="text-foreground text-sm font-bold tabular-nums">
                    {vnd(m.amount)} đ
                  </p>
                  <p className="text-muted-foreground text-xs tabular-nums">
                    ({m.percent}% · {m.date})
                  </p>
                  <StatusBadge tone={MILESTONE_STYLE[m.state].tone} className="mt-2">
                    {t(`acceptance.states.${m.state}`)}
                  </StatusBadge>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </SectionCard>

      <DetailSheet
        open={Boolean(selectedDoc)}
        onOpenChange={(open) => {
          if (!open) setSelectedDoc(null);
        }}
        size="half"
        title={selectedDoc?.title ?? ""}
        description={selectedDoc ? `${selectedDoc.fileName} (${selectedDoc.codeBadge})` : undefined}
      >
        {Boolean(selectedDoc) && (
          <div className="space-y-5">
            <div className="border-border flex flex-wrap items-center justify-between gap-2 border-b pb-3 text-xs">
              <span className="text-muted-foreground">
                {t("docs.updatedLabel")}:{" "}
                <strong className="text-foreground font-semibold tabular-nums">
                  {selectedDoc!.updatedAt}
                </strong>
              </span>
              <StatusBadge tone={selectedDoc!.statusTone} dot>
                {selectedDoc!.statusLabel}
              </StatusBadge>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-muted-foreground text-xs font-medium">{detail.client}</p>
                  <h3 className="text-foreground mt-0.5 text-base font-bold">
                    {selectedDoc!.title}
                  </h3>
                </div>
                <StatusBadge tone="info">{selectedDoc!.fileName}</StatusBadge>
              </div>

              <dl className="divide-border border-border divide-y border-y text-sm">
                {selectedDoc!.summaryRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="text-foreground font-bold tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="text-muted-foreground text-xs leading-relaxed">
                {t("docs.placeholderHint")}
              </p>
            </div>
          </div>
        )}
      </DetailSheet>
    </div>
  );
};
