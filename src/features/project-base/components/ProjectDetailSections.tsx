"use client";

import { useState } from "react";
import {
  AlertTriangle,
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
  Target,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  downloadDocumentFile,
  type ProjectCostCategory,
  type ProjectOverview,
  type ProjectResourceRole,
} from "@/features/projects";
import {
  AppButton,
  ComboChart,
  ProgressBar,
  SectionCard,
  StatusBadge,
  toast,
  type StatusTone,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatBillionVnd, formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { LegendDonutCard } from "./LegendDonutCard";

const BILLION = 1_000_000_000;
type Money = number | string | null | undefined;

/** Số BE → number; để trống = null (KHÔNG quy về 0). */
const num = (value: Money): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

/** VND hiện theo tỷ như các màn khác; tiền tệ khác hiện đủ số kèm mã. */
const money = (value: Money, currency: string, empty: string): string => {
  const n = num(value);
  if (n === null) return empty;
  return currency === "VND" ? formatBillionVnd(n / BILLION) : `${formatNumber(n)} ${currency}`;
};

const ratio = (part: Money, total: Money): number | null => {
  const p = num(part);
  const t = num(total);
  return p !== null && t !== null && t > 0 ? Math.round((p / t) * 100) : null;
};

const initials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return (words[0] ?? "KH").slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
};

const ROLE_KEY: Record<ProjectResourceRole, "dev" | "ba" | "qa" | "impl" | "ops" | "pmo"> = {
  DEV: "dev",
  BA: "ba",
  QA: "qa",
  IMPLEMENTATION: "impl",
  SUPPORT_OPS: "ops",
  PMO: "pmo",
};

const COST_KEY: Record<
  ProjectCostCategory,
  "staff" | "infra" | "device" | "outsource" | "operation" | "other"
> = {
  PERSONNEL: "staff",
  INFRA_CLOUD: "infra",
  EQUIPMENT_IOT: "device",
  OUTSOURCE: "outsource",
  OPERATIONS: "operation",
  OTHER: "other",
};

/** Số tháng của năm đã có số (tháng tương lai BE trả null) — biểu đồ chỉ vẽ tới tháng chốt. */
const shownMonths = (overview: ProjectOverview) => {
  const [asOfYear, asOfMonth] = overview.asOfDate.split("-").map(Number);
  return overview.monthlyFinance.filter((m) => m.year < asOfYear || m.month <= asOfMonth);
};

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

const EmptyNote = ({ text }: { text: string }) => (
  <p className="text-muted-foreground py-6 text-center text-sm leading-relaxed">{text}</p>
);

const projectTone = (overview: ProjectOverview): StatusTone => {
  const { status, scheduleStatus } = overview.project;
  if (status === "ACCEPTED") return "info";
  if (status === "CANCELLED" || status === "ON_HOLD") return "neutral";
  if (scheduleStatus === "DELAYED") return "danger";
  return "success";
};

/** Cảnh báo dữ liệu từ BE — chỉ thông tin, không chặn xem trang. */
export const ProjectWarnings = ({ overview }: { overview: ProjectOverview }) => {
  const t = useTranslations("projectBase.detail.warnings");
  if (overview.warnings.length === 0) return null;
  return (
    <ul
      role="status"
      className="border-warning/50 bg-warning-soft/40 space-y-1 rounded-xl border px-3 py-2.5"
    >
      {overview.warnings.map((code) => (
        <li key={code} className="text-foreground flex items-start gap-1.5 text-xs">
          <AlertTriangle aria-hidden className="text-warning mt-0.5 size-3.5 shrink-0" />
          {t.has(code) ? t(code) : code}
        </li>
      ))}
    </ul>
  );
};

/**
 * Section 1 — Project 360°: hồ sơ dự án (`project`, `contract`, `salesAccounts`),
 * cơ cấu nhân sự 6 vai trò (`resourceBreakdown`), sản phẩm triển khai (`products`, rỗng thì `phases`).
 */
export const Project360Section = ({ overview }: { overview: ProjectOverview }) => {
  const t = useTranslations("projectBase.detail");
  const tStatus = useTranslations("projects.status");
  const tArch = useTranslations("projects.architecture");
  const { project, contract, resourceBreakdown: team } = overview;
  const noData = t("noData");

  const start = project.actualStartDate ?? project.startDate;
  const end = project.actualEndDate ?? project.plannedEndDate;
  const days =
    start && end
      ? Math.max(1, Math.round((new Date(end).getTime() - new Date(start).getTime()) / 86_400_000))
      : null;
  const progress = num(project.progressPercent);
  const sales = overview.salesAccounts.map((s) => s.name).filter(Boolean);
  // Mã hình thức chưa có nhãn (VD IMPLEMENTATION_CUSTOM) thì hiện nguyên mã.
  const arch = project.architectureType as Parameters<typeof tArch>[0] | null;
  let archLabel = "—";
  if (arch) archLabel = tArch.has(arch) ? tArch(arch) : arch;

  const fields: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: FileText, label: t("p360.code"), value: project.code },
    { icon: Folder, label: t("p360.name"), value: project.name },
    { icon: Building2, label: t("p360.client"), value: overview.customer?.name ?? "—" },
    { icon: UserRound, label: t("p360.pm"), value: project.managerName ?? "—" },
    { icon: Users, label: t("p360.sales"), value: sales.length > 0 ? sales.join(", ") : "—" },
    { icon: Target, label: t("p360.goal"), value: project.objective || project.description || "—" },
    {
      icon: Coins,
      label: t("p360.value"),
      value: contract ? money(contract.contractValue, contract.currency, noData) : noData,
    },
    { icon: Layers, label: t("p360.form"), value: archLabel },
    {
      icon: CalendarDays,
      label: t("p360.period"),
      value:
        days === null
          ? t("p360.periodNoDays", { start: formatDisplayDate(start), end: formatDisplayDate(end) })
          : t("p360.periodValue", {
              start: formatDisplayDate(start),
              end: formatDisplayDate(end),
              days,
            }),
    },
  ];

  const products = overview.products.map((p) => ({
    key: `prod-${p.productId}`,
    name: p.name,
    scope: [p.code, p.description].filter(Boolean).join(" · "),
    kind: "product" as const,
  }));
  const phases = overview.phases.map(({ phase }) => ({
    key: `phase-${phase.id}`,
    name: phase.name,
    scope: phase.code,
    kind: "phase" as const,
  }));
  const workstreams = products.length > 0 ? products : phases;

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
      <SectionCard className="xl:col-span-5" title={t("p360.cardTitle")} titleIcon={Folder}>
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
              <StatusBadge tone={projectTone(overview)} dot>
                {tStatus(project.status)}
                {progress !== null && ` (${formatDecimal(progress)}%)`}
              </StatusBadge>
              {progress !== null && <ProgressBar value={progress} ariaLabel={t("p360.status")} />}
            </dd>
          </div>
        </dl>
      </SectionCard>

      <div className="space-y-5 xl:col-span-7">
        {team.isComplete && (team.total ?? 0) > 0 ? (
          <LegendDonutCard
            title={t("team.title", { count: team.total ?? 0 })}
            titleIcon={Users}
            ariaLabel={t("team.aria")}
            rows={team.items.map((r) => ({
              label: t(`team.roles.${ROLE_KEY[r.role]}`),
              value: r.count ?? 0,
              text: `${r.count ?? 0} (${formatDecimal(num(r.percentage) ?? 0)}%)`,
            }))}
            center={<Center value={String(team.total)} label={t("team.center")} />}
          />
        ) : (
          <SectionCard title={t("team.titleNoCount")} titleIcon={Users}>
            <EmptyNote text={t("team.incomplete", { known: team.knownTotal })} />
          </SectionCard>
        )}

        <SectionCard title={t("workstream.title")} titleIcon={Boxes}>
          <div className="@container">
            {workstreams[0]?.kind === "phase" && (
              <p className="text-muted-foreground mb-3 text-xs">{t("workstream.fromPhases")}</p>
            )}
            {workstreams.length === 0 ? (
              <EmptyNote text={t("workstream.empty")} />
            ) : (
              <ul className="grid grid-cols-1 gap-3 @min-[22rem]:grid-cols-2 @min-[36rem]:grid-cols-3">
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
                    {Boolean(w.scope) && (
                      <p className="text-muted-foreground mt-0.5 text-xs leading-snug">{w.scope}</p>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </SectionCard>
      </div>
    </div>
  );
};

/**
 * Section 2 — Customer 360°: hồ sơ khách hàng (`customer`), quan hệ hợp tác & danh mục dự án
 * của khách (`customerPortfolio`, cùng loại tiền với dự án đang xem — không cộng khác tiền tệ).
 */
export const CustomerSection = ({
  overview,
  industryName,
}: {
  overview: ProjectOverview;
  industryName: string | null;
}) => {
  const t = useTranslations("projectBase.detail");
  const c = overview.customer;
  const noData = t("noData");

  if (!c) {
    return (
      <SectionCard title={t("customer.title", { name: "—" })} titleIcon={Building2}>
        <EmptyNote text={t("customer.none")} />
      </SectionCard>
    );
  }

  const portfolio = overview.customerPortfolio;
  const currency = overview.finance.currency;
  const group =
    portfolio.byCurrency.find((g) => g.currency === currency) ?? portfolio.byCurrency[0] ?? null;
  const groupCurrency = group?.currency ?? currency;
  const total = num(group?.contractValue);
  const slices = portfolio.items.filter(
    (p) => p.currency === groupCurrency && (num(p.contractValue) ?? 0) > 0,
  );

  const rows: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Layers, label: t("customer.segment"), value: industryName ?? "—" },
    { icon: MapPin, label: t("customer.address"), value: c.address ?? "—" },
    { icon: UserRound, label: t("customer.representative"), value: c.contactName ?? "—" },
    { icon: Phone, label: "", value: c.phone ?? "—" },
    { icon: Mail, label: "", value: c.email ?? "—" },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-12">
      <SectionCard
        className="lg:col-span-2 xl:col-span-4 2xl:col-span-5"
        title={t("customer.title", { name: c.name })}
        titleIcon={Building2}
      >
        <div className="@container">
          <div className="flex flex-col gap-4 @min-[24rem]:flex-row">
            <span className="border-border bg-muted/60 text-foreground flex size-16 shrink-0 items-center justify-center rounded-2xl border text-xl font-extrabold @min-[24rem]:size-20 @min-[24rem]:text-2xl">
              {initials(c.name)}
            </span>
            <ul className="min-w-0 flex-1 space-y-1.5 text-sm">
              {rows.map((row, i) => (
                <li key={`${row.label}-${i}`} className="flex items-start gap-2">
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
        className="lg:col-span-1 xl:col-span-4 2xl:col-span-3"
        title={t("relation.title")}
        titleIcon={Layers}
      >
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Mini
            icon={Boxes}
            value={String(group?.projectCount ?? portfolio.projectCount)}
            label={t("relation.projects")}
          />
          <Mini
            icon={Coins}
            value={money(group?.contractValue, groupCurrency, noData)}
            label={t("relation.totalValue")}
          />
          <Mini
            icon={ChartColumnIncreasing}
            value={money(group?.revenue, groupCurrency, noData)}
            label={t("relation.recognizedRevenue")}
          />
          <Mini
            icon={Wallet}
            value={money(group?.accountsReceivable, groupCurrency, noData)}
            label={t("relation.receivable")}
          />
        </div>
      </SectionCard>

      {total !== null && total > 0 && slices.length > 0 ? (
        <LegendDonutCard
          className="lg:col-span-1 xl:col-span-4 2xl:col-span-4"
          title={t("clientPortfolio.title", { name: c.name })}
          titleIcon={ChartPie}
          ariaLabel={t("clientPortfolio.aria")}
          rows={slices.map((p) => ({
            label: p.name,
            value: num(p.contractValue) ?? 0,
            text: `${money(p.contractValue, groupCurrency, noData)} (${ratio(p.contractValue, total) ?? 0}%)`,
          }))}
          center={
            <Center
              value={money(total, groupCurrency, noData)}
              label={t("clientPortfolio.center")}
            />
          }
        />
      ) : (
        <SectionCard
          className="lg:col-span-1 xl:col-span-4 2xl:col-span-4"
          title={t("clientPortfolio.title", { name: c.name })}
          titleIcon={ChartPie}
        >
          <EmptyNote text={t("clientPortfolio.noData")} />
        </SectionCard>
      )}
    </div>
  );
};

/**
 * Section 3 — P&L: 5 chỉ số (`finance`), biểu đồ lũy kế theo tháng (`monthlyFinance`),
 * cơ cấu chi phí 6 nhóm (`costBreakdown`, chỉ vẽ khi BE cho `canRenderDonut`).
 */
export const ProjectFinanceSection = ({ overview }: { overview: ProjectOverview }) => {
  const t = useTranslations("projectBase.detail");
  const { finance, costBreakdown: cb } = overview;
  const noData = t("noData");
  const cur = finance.currency;

  const withShare = (value: Money) => {
    const share = ratio(value, finance.contractRevenue);
    const text = money(value, cur, noData);
    return share === null || num(value) === null ? text : `${text} (${share}%)`;
  };
  const margin = num(finance.profitMarginPercent);

  const rows: { icon: LucideIcon; label: string; value: string; strong?: boolean }[] = [
    { icon: Layers, label: t("pnl.contract"), value: money(finance.contractRevenue, cur, noData) },
    {
      icon: ChartColumnIncreasing,
      label: t("pnl.revenue"),
      value: withShare(finance.recognizedRevenueCumulative),
    },
    { icon: Coins, label: t("pnl.cost"), value: withShare(finance.actualCostCumulative) },
    { icon: Target, label: t("pnl.grossProfit"), value: money(finance.actualPnL, cur, noData) },
    {
      icon: Receipt,
      label: t("pnl.margin"),
      value: margin === null ? noData : `${formatDecimal(margin)}%`,
      strong: true,
    },
  ];

  const months = shownMonths(overview);
  const toBn = (v: Money): number | null => {
    const value = num(v);
    if (value === null) return null;
    return Math.round((value / BILLION) * 100) / 100;
  };
  const hasSeries = months.some((m) => num(m.revenue) !== null || num(m.cost) !== null);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <SectionCard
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
                      r.strong && margin !== null && "text-success text-base",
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
              {hasSeries ? (
                <>
                  <ComboChart
                    xAxis="month"
                    yAxis="billionVnd"
                    ariaLabel={t("pnl.aria")}
                    labels={months.map((m) => `T${m.month}`)}
                    height={210}
                    bars={[
                      {
                        label: t("pnl.revenueLegend"),
                        color: "var(--chart-1)",
                        values: months.map((m) => toBn(m.revenue)),
                      },
                      {
                        label: t("pnl.costLegend"),
                        color: "var(--chart-2)",
                        values: months.map((m) => toBn(m.cost)),
                      },
                    ]}
                    lines={[
                      {
                        label: t("pnl.profitLegend"),
                        color: "var(--chart-4)",
                        values: months.map((m) => toBn(m.profit)),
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
                  {(overview.unassignedPhaseCount ?? 0) > 0 && (
                    <p className="text-muted-foreground mt-2 text-center text-xs">
                      {t("pnl.unassigned", { count: overview.unassignedPhaseCount ?? 0 })}
                    </p>
                  )}
                </>
              ) : (
                <EmptyNote text={t("pnl.noData")} />
              )}
            </div>
          </div>
        </div>
      </SectionCard>

      {cb.canRenderDonut ? (
        <LegendDonutCard
          className="lg:col-span-5"
          title={`${t("costs.title")} (${money(cb.totalBreakdown, cb.currency, noData)})`}
          titleIcon={ChartPie}
          ariaLabel={t("costs.aria")}
          rows={cb.items.map((c) => ({
            label: t(`costs.groups.${COST_KEY[c.category]}`),
            value: num(c.amount) ?? 0,
            text: `${formatDecimal(num(c.percentage) ?? 0)}%`,
          }))}
          center={
            <Center
              value={money(cb.totalBreakdown, cb.currency, noData)}
              label={t("costs.center")}
            />
          }
        />
      ) : (
        <SectionCard className="lg:col-span-5" title={t("costs.title")} titleIcon={ChartPie}>
          <EmptyNote
            text={
              cb.isComplete
                ? t("costs.notReconciled", {
                    breakdown: money(cb.totalBreakdown, cb.currency, noData),
                    phase: money(cb.phaseTotalCost, cb.currency, noData),
                  })
                : t("costs.incomplete")
            }
          />
        </SectionCard>
      )}
    </div>
  );
};

const PHASE_STYLE: Record<"accepted" | "inProgress" | "pending", { dot: string; line: string }> = {
  accepted: { dot: "bg-success text-white", line: "bg-success" },
  inProgress: { dot: "bg-warning text-white", line: "bg-border" },
  pending: { dot: "bg-card border-border border-2", line: "bg-border" },
};

const PHASE_TONE: Record<ProjectOverview["phases"][number]["phase"]["status"], StatusTone> = {
  PLANNED: "neutral",
  IN_PROGRESS: "warning",
  PENDING_ACCEPTANCE: "warning",
  ACCEPTED: "success",
  ON_HOLD: "neutral",
  CANCELLED: "danger",
};

const phaseState = (status: string) => {
  if (status === "ACCEPTED") return "accepted" as const;
  if (status === "IN_PROGRESS" || status === "PENDING_ACCEPTANCE") return "inProgress" as const;
  return "pending" as const;
};

/** Mở PDF ở tab mới — mở tab trước khi tải để trình duyệt không chặn popup. */
const openPdf = async (projectId: number, fileId: number) => {
  const tab = window.open("", "_blank");
  try {
    const blob = await downloadDocumentFile(projectId, fileId);
    const url = URL.createObjectURL(new Blob([blob], { type: blob.type || "application/pdf" }));
    if (tab) tab.location.href = url;
    else window.location.assign(url);
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  } catch (error) {
    tab?.close();
    throw error;
  }
};

/**
 * Section 4 — Dòng tiền: thực thu / thực chi lũy kế (`finance`, `monthlyFinance[].finance`),
 * còn phải thu (`cashCollection`), chứng từ PDF (`documents`), nghiệm thu & thanh toán (`phases`).
 */
export const ProjectCashflowSection = ({ overview }: { overview: ProjectOverview }) => {
  const t = useTranslations("projectBase.detail");
  const tPhase = useTranslations("projects.phaseStatus");
  const tDocStatus = useTranslations("projects.dossier.status");
  // BE trả chữ tự do hoặc mã (SIGNED…); mã đã có nhãn thì dịch, còn lại hiện nguyên văn.
  const docStatusLabel = (raw: string) => {
    const key = raw as Parameters<typeof tDocStatus>[0];
    return tDocStatus.has(key) ? tDocStatus(key) : raw;
  };
  const [openingId, setOpeningId] = useState<number | null>(null);
  const { finance, cashCollection } = overview;
  const noData = t("noData");
  const cur = finance.currency;

  const months = shownMonths(overview);
  const toBn = (v: Money): number | null => {
    const value = num(v);
    if (value === null) return null;
    return Math.round((value / BILLION) * 100) / 100;
  };
  const monthReceived = (month: (typeof months)[number]) =>
    month.receivedAmount !== undefined
      ? month.receivedAmount
      : (month.finance?.receivedAmountCumulative ?? null);
  const monthPaid = (month: (typeof months)[number]) =>
    month.paidAmount !== undefined ? month.paidAmount : (month.finance?.paidCostCumulative ?? null);
  const hasCash = months.some(
    (month) => num(monthReceived(month)) !== null || num(monthPaid(month)) !== null,
  );
  const overCollected = num(cashCollection.overCollectedAmount);
  const docs = [...overview.documents].sort((a, b) =>
    (b.documentDate ?? "").localeCompare(a.documentDate ?? ""),
  );

  const onView = async (fileId: number) => {
    setOpeningId(fileId);
    try {
      await openPdf(overview.projectId, fileId);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("docs.openFailed"));
    } finally {
      setOpeningId(null);
    }
  };

  const kpis = [
    {
      label: t("cash.actualIn"),
      value: money(finance.receivedAmountCumulative, cur, noData),
      tone: "text-success",
    },
    {
      label: t("cash.actualOut"),
      value: money(finance.paidCostCumulative, cur, noData),
      tone: "text-foreground",
    },
    {
      label: t("cash.remainingIn"),
      value: money(cashCollection.remainingContractAmount, cashCollection.currency, noData),
      tone: "text-primary",
    },
  ];

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
        <SectionCard className="xl:col-span-7" title={t("cash.barTitle")} titleIcon={Wallet}>
          <div className="mb-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            {kpis.map((k) => (
              <div key={k.label} className="bg-muted/50 rounded-xl px-3 py-2.5">
                <p className="text-muted-foreground text-xs">{k.label}</p>
                <p className={cn("mt-0.5 text-base font-bold tabular-nums", k.tone)}>{k.value}</p>
              </div>
            ))}
          </div>
          {overCollected !== null && overCollected > 0 && (
            <p className="text-warning mb-3 text-xs font-medium">
              {t("cash.overCollected", { amount: money(overCollected, cur, noData) })}
            </p>
          )}

          {hasCash ? (
            <>
              <ComboChart
                xAxis="month"
                yAxis="billionVnd"
                ariaLabel={t("cash.barAria")}
                labels={months.map((m) => `T${m.month}`)}
                height={210}
                bars={[
                  {
                    label: t("cash.actualIn"),
                    color: "var(--chart-2)",
                    values: months.map((m) => toBn(monthReceived(m))),
                  },
                  {
                    label: t("cash.actualOut"),
                    color: "var(--chart-3)",
                    values: months.map((m) => toBn(monthPaid(m))),
                  },
                ]}
              />
              <div className="text-muted-foreground mt-2 flex flex-nowrap items-center justify-center gap-5 overflow-x-auto text-xs whitespace-nowrap">
                <span className="inline-flex shrink-0 items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-xs"
                    style={{ backgroundColor: "var(--chart-2)" }}
                  />
                  {t("cash.actualIn")}
                </span>
                <span className="inline-flex shrink-0 items-center gap-1.5">
                  <span
                    className="size-2.5 rounded-xs"
                    style={{ backgroundColor: "var(--chart-3)" }}
                  />
                  {t("cash.actualOut")}
                </span>
              </div>
              <p className="text-muted-foreground mt-1.5 text-center text-xs">
                {t("cash.cumulativeNote")}
              </p>
            </>
          ) : (
            <EmptyNote text={t("cash.noData")} />
          )}
        </SectionCard>

        <SectionCard className="xl:col-span-5" title={t("docs.title")} titleIcon={FileSpreadsheet}>
          {docs.length === 0 ? (
            <EmptyNote text={t("docs.empty")} />
          ) : (
            <ul className="divide-border divide-y">
              {docs.map((doc) => (
                <li
                  key={doc.id}
                  className="flex flex-wrap items-center justify-between gap-2.5 py-3 first:pt-0 last:pb-0"
                >
                  {/* Tên chứng từ và tên file luôn xuống dòng đủ chữ, không cắt "..." (họp BOD 04/12). */}
                  <div className="flex min-w-0 flex-1 basis-56 items-start gap-2.5">
                    <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-foreground text-sm font-medium wrap-break-word">
                        {doc.displayName}
                      </p>
                      <p className="text-muted-foreground mt-0.5 text-xs break-all">
                        {doc.file.fileName}
                      </p>
                      <div className="text-muted-foreground mt-0.5 flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-xs tabular-nums">
                        <span>{t(`docs.kind.${doc.type}`)}</span>
                        <span>{formatDisplayDate(doc.documentDate)}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    {Boolean(doc.documentStatus) && (
                      <StatusBadge tone="info" dot>
                        {docStatusLabel(doc.documentStatus!)}
                      </StatusBadge>
                    )}
                    <AppButton
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={openingId === doc.file.fileAttachmentId}
                      onClick={() => void onView(doc.file.fileAttachmentId)}
                      leftIcon={<Eye className="size-3.5" />}
                    >
                      {t("docs.viewPdf")}
                    </AppButton>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </SectionCard>
      </div>

      <SectionCard title={t("acceptance.title")} titleIcon={CheckCircle2}>
        {overview.phases.length === 0 ? (
          <EmptyNote text={t("acceptance.empty")} />
        ) : (
          <ol className="grid grid-cols-1 gap-4 overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
            {overview.phases.map((row, i) => {
              const { phase } = row;
              const state = phaseState(phase.status);
              const share = num(row.contractSharePercent);
              const hasRightConnector = i < overview.phases.length - 1 && (i + 1) % 4 !== 0;
              const date =
                phase.acceptedDate ??
                phase.expectedAcceptanceDate ??
                phase.plannedEndDate ??
                phase.actualEndDate ??
                null;
              return (
                <li key={phase.id} className="flex min-w-0 flex-col">
                  <div className="relative mb-2 hidden justify-center lg:flex">
                    {hasRightConnector && (
                      <span
                        aria-hidden
                        className={cn(
                          "absolute top-1/2 left-1/2 h-0.5 w-[calc(100%+1rem)] -translate-y-1/2",
                          PHASE_STYLE[state].line,
                        )}
                      />
                    )}
                    <span
                      className={cn(
                        "relative z-10 flex size-6 items-center justify-center rounded-full",
                        PHASE_STYLE[state].dot,
                      )}
                    >
                      {state === "accepted" && <CheckCircle2 aria-hidden className="size-4" />}
                      {state === "inProgress" && <Clock aria-hidden className="size-4" />}
                    </span>
                  </div>
                  <div className="bg-muted/50 flex flex-1 flex-col justify-between rounded-xl px-3 py-3 text-center">
                    <div>
                      <p className="text-foreground text-sm font-bold">{phase.code}</p>
                      <p className="text-muted-foreground mt-0.5 text-xs leading-snug">
                        {phase.name}
                      </p>
                    </div>
                    <div className="mt-2">
                      <p className="text-foreground text-sm font-bold tabular-nums">
                        {money(phase.contractValue, cur, noData)}
                      </p>
                      <p className="text-muted-foreground text-xs tabular-nums">
                        ({share === null ? "" : `${formatDecimal(share)}% · `}
                        {formatDisplayDate(date)})
                      </p>
                      {/* Công nợ RIÊNG của Phase (BE `phaseReceivableAmount`), không phải AR dự án hay AR khách hàng. */}
                      <p className="text-muted-foreground mt-1 text-xs tabular-nums">
                        {t("acceptance.receivable", {
                          amount: money(phase.phaseReceivableAmount, cur, noData),
                        })}
                      </p>
                      <div className="mt-2 flex flex-wrap justify-center gap-1.5">
                        <StatusBadge tone={PHASE_TONE[phase.status]}>
                          {tPhase(phase.status)}
                        </StatusBadge>
                        {row.paymentStatus !== "UNKNOWN" && (
                          <StatusBadge
                            tone={row.paymentStatus === "COLLECTED" ? "success" : "info"}
                          >
                            {t(`acceptance.payment.${row.paymentStatus}`)}
                          </StatusBadge>
                        )}
                        {row.isOverdue && (
                          <StatusBadge tone="danger">{t("acceptance.overdue")}</StatusBadge>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        )}
      </SectionCard>
    </div>
  );
};
