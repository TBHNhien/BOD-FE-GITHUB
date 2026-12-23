"use client";

import { Fragment, useState } from "react";
import {
  AlertTriangle,
  Boxes,
  Building2,
  CalendarDays,
  ChartColumnIncreasing,
  ChartPie,
  ChevronRight,
  CircleDot,
  Coins,
  Download,
  Eye,
  FileText,
  Folder,
  FolderOpen,
  Layers,
  ListChecks,
  Mail,
  MapPin,
  Phone,
  Target,
  UserRound,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  downloadDocumentFile,
  type ProjectOverview,
  type ProjectCostCategory,
  isKnownProjectDocumentKind,
  PROJECT_MILESTONE_KEY,
  PROJECT_MILESTONE_STATUS_KEY,
  PROJECT_MILESTONE_TYPES,
  useProjectPhaseMilestones,
  useProjectScope,
} from "@/features/projects";
import { AppButton, SectionCard, StatusBadge, toast, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatBillionVnd, formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { LegendDonutCard } from "./LegendDonutCard";
import { ProjectCumulativeChart } from "./ProjectCumulativeChart";
import { type MilestoneStep } from "./ProjectMilestoneTimeline";
import { ProjectPhaseArrowTimeline } from "./ProjectPhaseArrowTimeline";

const BILLION = 1_000_000_000;
type ProjectDocumentItem = ProjectOverview["documents"][number];
const NO_VALUE = "—";
type Money = number | string | null | undefined;

/** Số BE → number; để trống = null (KHÔNG quy về 0). */
const num = (value: Money): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

/** VND quy về đơn vị Tỷ (tối đa 3 số lẻ — biên bản BOD 16/12); tiền tệ khác hiện đủ số kèm mã. */
const money = (value: Money, currency: string): string => {
  const n = num(value);
  if (n === null) return NO_VALUE;
  return currency === "VND" ? formatBillionVnd(n / BILLION) : `${formatNumber(n)} ${currency}`;
};

const toBillion = (value: Money): number | null => {
  const n = num(value);
  return n === null ? null : n / BILLION;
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

const COST_KEY: Record<
  ProjectCostCategory,
  "staff" | "infra" | "device" | "outsource" | "operation" | "commission" | "other"
> = {
  PERSONNEL: "staff",
  INFRA_CLOUD: "infra",
  EQUIPMENT_IOT: "device",
  OUTSOURCE: "outsource",
  OPERATIONS: "operation",
  COMMISSION: "commission",
  OTHER: "other",
};

/** Tháng của năm đã có số (tháng tương lai BE trả null) — biểu đồ chỉ vẽ tới tháng chốt. */
const shownMonths = (overview: ProjectOverview) => {
  const [asOfYear, asOfMonth] = overview.asOfDate.split("-").map(Number);
  return overview.monthlyFinance.filter((m) => m.year < asOfYear || m.month <= asOfMonth);
};

const ValueTile = ({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
}) => (
  <div className="bg-muted/50 flex items-center gap-2.5 rounded-xl px-3 py-2.5">
    <Icon aria-hidden className="text-primary size-4 shrink-0" />
    <div className="min-w-0">
      <p className="text-muted-foreground text-xs leading-snug">{label}</p>
      <p className="text-foreground text-base leading-tight font-bold tabular-nums">{value}</p>
    </div>
  </div>
);

const Center = ({ value, label }: { value: string; label: string }) => (
  <>
    <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
      {value}
    </span>
    <span className="text-muted-foreground text-xs">{label}</span>
  </>
);

const EmptyNote = ({ text }: { text: string }) => (
  <p className="text-muted-foreground py-6 text-center text-sm leading-relaxed">{text}</p>
);

/** `done` = Hoàn Thành · `current` = Đang Thực Hiện · `pending` = Chưa Bắt Đầu. */
type StepState = "done" | "current" | "pending";

const STEP_CARD_CLASS: Record<StepState, string> = {
  done: "border-success/70 bg-success-soft/40 border-solid",
  // Tông `info` (không dùng `warning` — `warning` mang nghĩa "Cần theo dõi" theo design system).
  current: "border-chart-4/60 bg-chart-4/8 border-solid",
  pending: "border-muted-foreground/40 border-dashed",
};

const STEP_TITLE_CLASS: Record<StepState, string> = {
  done: "text-success",
  current: "text-chart-4",
  pending: "text-muted-foreground",
};

const STEP_BADGE_TONE: Record<StepState, StatusTone> = {
  done: "success",
  current: "info",
  pending: "neutral",
};

/**
 * Một mốc trong chuỗi mũi tên (Tiến Trình / Giai Đoạn Dự Án): đã xong = xanh nét liền,
 * đang thực hiện = xanh dương nét liền, chưa bắt đầu = xám nét đứt (biên bản BOD 16/12).
 */
const StepCard = ({
  title,
  lines,
  state,
  stateLabel,
}: {
  title: string;
  lines: readonly string[];
  state: StepState;
  /** Nhãn trạng thái chữ — không để BOD đoán nghĩa chỉ qua màu. */
  stateLabel?: string;
}) => (
  <div
    className={cn(
      "flex h-full min-w-0 flex-1 flex-col items-center justify-center rounded-xl border px-3 py-2.5 text-center",
      STEP_CARD_CLASS[state],
    )}
  >
    <p
      className={cn("text-sm leading-snug font-semibold wrap-break-word", STEP_TITLE_CLASS[state])}
    >
      {title}
    </p>
    {Boolean(stateLabel) && (
      <StatusBadge tone={STEP_BADGE_TONE[state]} className="mt-1 whitespace-nowrap">
        {stateLabel}
      </StatusBadge>
    )}
    {lines.map((line, i) => (
      <p
        key={`${i}-${line}`}
        className="text-muted-foreground mt-0.5 text-xs leading-snug tabular-nums"
      >
        {line}
      </p>
    ))}
  </div>
);

/** Chuỗi mốc nối mũi tên: hàng ngang khi thẻ đủ rộng, xếp dọc trên thẻ hẹp (điện thoại). */
const StepChain = ({
  steps,
  ariaLabel,
}: {
  steps: readonly {
    key: string;
    title: string;
    lines: readonly string[];
    state: StepState;
    stateLabel?: string;
  }[];
  ariaLabel: string;
}) => (
  <div className="@container">
    {/* Xếp dọc: mọi ô rộng bằng ô dài nhất. Hàng ngang: các ô chia đều bề rộng và cao bằng nhau. */}
    <ol
      aria-label={ariaLabel}
      className="mx-auto flex w-fit max-w-full min-w-44 flex-col items-stretch gap-1.5 @min-[34rem]:w-full @min-[34rem]:flex-row"
    >
      {steps.map((step, i) => (
        <Fragment key={step.key}>
          <li className="flex min-w-0 flex-col @min-[34rem]:flex-1">
            <StepCard
              title={step.title}
              lines={step.lines}
              state={step.state}
              stateLabel={step.stateLabel}
            />
          </li>
          {i < steps.length - 1 && (
            <li aria-hidden className="flex shrink-0 items-center justify-center">
              <ChevronRight className="text-muted-foreground size-4 rotate-90 @min-[34rem]:rotate-0" />
            </li>
          )}
        </Fragment>
      ))}
    </ol>
  </div>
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
 * Project 360°: 9 trường thông tin (biên bản BOD 16/12) · hàng dưới 1:2: Cơ cấu nhân sự | Tiến Trình 5 mốc.
 * Tiến Trình theo giai đoạn (FE_PROJECT_PHASE_MILESTONES_CONTRACT.md): mặc định giai đoạn `milestonePhaseId`,
 * chọn giai đoạn khác thì GET Tiến Trình của giai đoạn đó. Trạng thái từng mốc lấy thẳng `milestones[].status` BE
 * (1 Chưa Bắt Đầu · 2 Đang Thực Hiện · 3 Hoàn Thành). Thiếu mốc nào thì coi như chưa nhập.
 */
export const Project360Section = ({
  overview,
  overviewUpdatedAt,
}: {
  overview: ProjectOverview;
  overviewUpdatedAt?: number;
}) => {
  const t = useTranslations("projectBase.detail");
  const tStatus = useTranslations("projects.status");
  const { project, contract, resourceBreakdown: team } = overview;
  const milestoneTimeline = useProjectPhaseMilestones(
    String(overview.projectId),
    overview,
    overviewUpdatedAt,
  );

  const start = project.actualStartDate ?? project.startDate;
  const end = project.actualEndDate ?? project.plannedEndDate;
  const sales = overview.salesAccounts.map((s) => s.name).filter(Boolean);

  const fields: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: Folder, label: t("p360.name"), value: project.name },
    // BE trả `industry = null` khi dự án có 0 hoặc nhiều lĩnh vực → "—" (không lấy lĩnh vực khách hàng thế vào).
    { icon: Layers, label: t("p360.industry"), value: project.industry?.name ?? NO_VALUE },
    { icon: Building2, label: t("p360.client"), value: overview.customer?.name ?? NO_VALUE },
    { icon: Users, label: t("p360.sales"), value: sales.length > 0 ? sales.join(", ") : NO_VALUE },
    {
      icon: UserRound,
      label: t("p360.representative"),
      value: project.customerRepresentativeName ?? NO_VALUE,
    },
    {
      icon: Coins,
      label: t("p360.value"),
      value: contract ? money(contract.contractValue, contract.currency) : NO_VALUE,
    },
    {
      icon: CalendarDays,
      label: t("p360.period"),
      value: t("p360.periodNoDays", {
        start: formatDisplayDate(start),
        end: formatDisplayDate(end),
      }),
    },
    {
      icon: Target,
      label: t("p360.goal"),
      value: project.objective || project.description || NO_VALUE,
    },
  ];

  const steps: MilestoneStep[] = PROJECT_MILESTONE_TYPES.map((type) => {
    const milestone = milestoneTimeline.timeline?.milestones.find((m) => m.type === type);
    const key = PROJECT_MILESTONE_KEY[type];
    return {
      key,
      title: t(`progress.steps.${key}`),
      planned: milestone?.plannedDate ?? null,
      actual: milestone?.actualDate ?? null,
      // Trạng thái lấy thẳng `status` BE (1/2/3); thiếu mốc hoặc mã lạ → Chưa Bắt Đầu.
      state: (milestone && PROJECT_MILESTONE_STATUS_KEY[milestone.status]) ?? "pending",
    };
  });

  return (
    <div className="space-y-5">
      <SectionCard title={t("p360.cardTitle")} titleIcon={Folder}>
        <div className="@container">
          <dl className="grid grid-cols-1 gap-x-6 @min-[40rem]:grid-cols-2">
            {fields.map((f) => (
              <div
                key={f.label}
                className="border-border flex flex-col gap-1 border-b py-2.5 @min-[24rem]:flex-row @min-[24rem]:items-start @min-[24rem]:gap-3"
              >
                <dt className="text-muted-foreground flex shrink-0 items-center gap-2 text-sm @min-[24rem]:w-44">
                  <f.icon aria-hidden className="text-primary size-4 shrink-0" />
                  {f.label}
                </dt>
                <dd className="text-foreground min-w-0 flex-1 text-sm leading-snug font-medium wrap-anywhere">
                  {f.value}
                </dd>
              </div>
            ))}
            <div className="border-border flex flex-col gap-1 border-b py-2.5 @min-[24rem]:flex-row @min-[24rem]:items-center @min-[24rem]:gap-3">
              <dt className="text-muted-foreground flex shrink-0 items-center gap-2 text-sm @min-[24rem]:w-44">
                <CircleDot aria-hidden className="text-primary size-4 shrink-0" />
                {t("p360.status")}
              </dt>
              <dd className="min-w-0 flex-1">
                <StatusBadge tone={projectTone(overview)} dot>
                  {tStatus(project.status)}
                </StatusBadge>
              </dd>
            </div>
          </dl>
        </div>
      </SectionCard>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {team.isComplete && (team.total ?? 0) > 0 ? (
          <LegendDonutCard
            title={t("team.titleNoCount")}
            titleIcon={Users}
            ariaLabel={t("team.aria")}
            rows={team.items.map((r) => ({
              // Vai trò động theo danh mục (DASHBO-186): nhãn = tên BE trả, dữ liệu cũ thiếu tên thì dùng mã.
              label: r.roleName || r.role,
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

        <SectionCard
          centerBody
          className="min-w-0 lg:col-span-2"
          title={t("progress.title")}
          titleIcon={ListChecks}
        >
          <ProjectPhaseArrowTimeline
            phases={milestoneTimeline.phases}
            selectedPhaseId={milestoneTimeline.selectedPhaseId}
            onSelect={milestoneTimeline.selectPhase}
            steps={steps}
            isLoading={milestoneTimeline.isLoading}
            ariaLabel={t("progress.aria")}
          />
        </SectionCard>
      </div>
    </div>
  );
};

/**
 * Customer 360°: Thông tin khách hàng · 4 tổng theo khách hàng · Dự án của khách hàng (donut).
 * 4 tổng lấy thẳng `customerPortfolio.byCurrency[]` (Giá Trị · Đã Thu · Chi Phí · Lợi Nhuận = Đã Thu − Chi Phí, BE tính);
 * nhiều loại tiền → mỗi loại một bộ 4 ô. `null` (thiếu số ở ít nhất 1 dự án) hiện "—".
 */
export const CustomerSection = ({
  overview,
  industryName,
}: {
  overview: ProjectOverview;
  industryName: string | null;
}) => {
  const t = useTranslations("projectBase.detail");
  const { isDx } = useProjectScope();
  const c = overview.customer;

  if (!c) {
    return (
      <SectionCard title={t("customer.title")} titleIcon={Building2}>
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
    // Chuyển đổi số không có lĩnh vực: thay bằng Tỉnh/Thành của khách hàng.
    isDx
      ? { icon: MapPin, label: t("customer.province"), value: c.provinceName ?? NO_VALUE }
      : { icon: Layers, label: t("customer.segment"), value: industryName ?? NO_VALUE },
    { icon: MapPin, label: t("customer.address"), value: c.address ?? NO_VALUE },
    { icon: UserRound, label: t("customer.representative"), value: c.contactName ?? NO_VALUE },
    { icon: Phone, label: "", value: c.phone ?? NO_VALUE },
    { icon: Mail, label: "", value: c.email ?? NO_VALUE },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
      <SectionCard title={t("customer.title")} titleIcon={Building2}>
        <div className="flex items-start gap-4">
          <span className="border-border bg-muted/60 text-foreground flex size-14 shrink-0 items-center justify-center rounded-2xl border text-lg font-extrabold">
            {initials(c.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-foreground text-sm font-bold wrap-break-word">{c.name}</p>
            <ul className="mt-2 space-y-1.5 text-sm">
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

      <SectionCard title={t("relation.title")} titleIcon={Layers}>
        <div className="space-y-3">
          {(portfolio.byCurrency.length > 0 ? portfolio.byCurrency : [null]).map((g) => {
            const gCur = g?.currency ?? currency;
            return (
              <div key={gCur}>
                {portfolio.byCurrency.length > 1 && (
                  <p className="text-muted-foreground mb-1.5 text-xs font-semibold">{gCur}</p>
                )}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <ValueTile
                    icon={Boxes}
                    label={t("relation.totalValue")}
                    value={money(g?.contractValue, gCur)}
                  />
                  <ValueTile
                    icon={ChartColumnIncreasing}
                    label={t("relation.totalCollected")}
                    value={money(g?.receivedAmount, gCur)}
                  />
                  <ValueTile
                    icon={Coins}
                    label={t("relation.totalCost")}
                    value={money(g?.cost, gCur)}
                  />
                  <ValueTile
                    icon={Wallet}
                    label={t("relation.totalProfit")}
                    value={money(g?.profit, gCur)}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </SectionCard>

      {total !== null && total > 0 && slices.length > 0 ? (
        <LegendDonutCard
          className="lg:col-span-2 xl:col-span-1"
          title={t("clientPortfolio.title")}
          titleIcon={ChartPie}
          ariaLabel={t("clientPortfolio.aria")}
          rows={slices.map((p) => ({
            label: p.name,
            value: num(p.contractValue) ?? 0,
            text: `${money(p.contractValue, groupCurrency)} (${ratio(p.contractValue, total) ?? 0}%)`,
          }))}
          center={
            <Center value={money(total, groupCurrency)} label={t("clientPortfolio.center")} />
          }
        />
      ) : (
        <SectionCard
          className="lg:col-span-2 xl:col-span-1"
          title={t("clientPortfolio.title")}
          titleIcon={ChartPie}
        >
          <EmptyNote text={t("clientPortfolio.noData")} />
        </SectionCard>
      )}
    </div>
  );
};

/**
 * Finance 360°: Tổng Quan (4 số `finance`) · Hiệu Quả (cột chồng lũy kế `monthlyFinance`) ·
 * Cơ Cấu Chi Phí (`costBreakdown`, chỉ vẽ khi BE cho `canRenderDonut`).
 */
export const ProjectFinanceSection = ({ overview }: { overview: ProjectOverview }) => {
  const t = useTranslations("projectBase.detail");
  const { finance, costBreakdown: cb } = overview;
  const cur = finance.currency;

  const months = shownMonths(overview);
  // `monthlyFinance` là số LŨY KẾ (isCumulative): Chi Phí = `cost`, Đã Thu = `receivedAmount` (không phải `revenue`).
  const points = months.map((m) => ({
    label: `T${m.month}`,
    cost: toBillion(m.cost),
    collected: toBillion(m.receivedAmount),
  }));
  const hasSeries = points.some((p) => p.cost !== null || p.collected !== null);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
      <SectionCard
        className="lg:col-span-4 xl:col-span-3"
        title={t("finance.overviewTitle")}
        titleIcon={Coins}
      >
        <div className="space-y-2">
          <ValueTile
            icon={Layers}
            label={t("finance.value")}
            value={money(finance.contractRevenue, cur)}
          />
          <ValueTile
            icon={ChartColumnIncreasing}
            label={t("finance.collected")}
            value={money(finance.recognizedRevenueCumulative, cur)}
          />
          <ValueTile
            icon={Coins}
            label={t("finance.cost")}
            value={money(finance.actualCostCumulative, cur)}
          />
          <ValueTile
            icon={Target}
            label={t("finance.profit")}
            value={money(finance.actualPnL, cur)}
          />
        </div>
      </SectionCard>

      <SectionCard
        className="lg:col-span-8 xl:col-span-5"
        title={t("finance.efficiencyTitle")}
        titleIcon={ChartColumnIncreasing}
      >
        {hasSeries && cur === "VND" ? (
          <ProjectCumulativeChart
            points={points}
            projectValue={toBillion(finance.contractRevenue)}
            ariaLabel={t("finance.aria")}
            legend={{
              cost: t("finance.costLegend"),
              profit: t("finance.profitLegend"),
              collected: t("finance.collectedLegend"),
              value: t("finance.valueLine"),
            }}
          />
        ) : (
          <EmptyNote text={t("finance.noData")} />
        )}
      </SectionCard>

      {cb.canRenderDonut ? (
        <LegendDonutCard
          className="lg:col-span-12 xl:col-span-4"
          title={t("costs.title")}
          titleIcon={ChartPie}
          ariaLabel={t("costs.aria")}
          rows={cb.items.map((c) => ({
            // Nhóm đang dùng chi phí đề xuất (BE chia từ Chi phí doanh nghiệp tháng) ghi rõ để BOD biết không phải số nhập tay.
            label: c.isSuggested
              ? t("costs.suggestedLabel", { name: t(`costs.groups.${COST_KEY[c.category]}`) })
              : t(`costs.groups.${COST_KEY[c.category]}`),
            value: num(c.amount) ?? 0,
            text: `${money(c.amount, cb.currency)} (${formatDecimal(num(c.percentage) ?? 0)}%)`,
          }))}
          center={
            <Center value={money(cb.totalBreakdown, cb.currency)} label={t("costs.center")} />
          }
        />
      ) : (
        <SectionCard
          className="lg:col-span-12 xl:col-span-4"
          title={t("costs.title")}
          titleIcon={ChartPie}
        >
          <EmptyNote text={t("costs.incomplete")} />
        </SectionCard>
      )}
    </div>
  );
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

const saveFile = async (projectId: number, fileId: number, fileName: string) => {
  const blob = await downloadDocumentFile(projectId, fileId);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
};

/** Một nhóm hồ sơ: Tên · Ngày Cập Nhật · Xem File · Tải File (giống Hồ Sơ Kế Toán). */
const DocGroup = ({
  title,
  docs,
  busyId,
  onView,
  onDownload,
  side,
}: {
  title: string;
  docs: readonly ProjectDocumentItem[];
  /** Cột trái / phải khi thẻ đủ rộng: lề trong đặt ở tiêu đề + danh sách để nét đứt ngang chạy liền tới vạch dọc. */
  side: "left" | "right";
  busyId: number | null;
  onView: (doc: ProjectDocumentItem) => void;
  onDownload: (doc: ProjectDocumentItem) => void;
}) => {
  const t = useTranslations("projectBase.detail.contract");
  return (
    <div
      className={cn(
        "min-w-0",
        side === "right" &&
          "border-muted-foreground/40 @min-[48rem]:border-l @min-[48rem]:border-dashed",
      )}
    >
      <p
        className={cn(
          "text-foreground border-muted-foreground/40 flex items-center gap-2 border-b border-dashed pb-3 text-sm font-semibold",
          side === "left" ? "@min-[48rem]:pr-6" : "@min-[48rem]:pl-6",
        )}
      >
        <FolderOpen aria-hidden className="text-primary size-4 shrink-0" />
        {title}
      </p>
      {docs.length === 0 ? (
        <p
          className={cn(
            "text-muted-foreground py-4 text-sm",
            side === "left" ? "@min-[48rem]:pr-6" : "@min-[48rem]:pl-6",
          )}
        >
          {t("groupEmpty")}
        </p>
      ) : (
        <ul
          className={cn(
            "divide-border divide-y",
            side === "left" ? "@min-[48rem]:pr-6" : "@min-[48rem]:pl-6",
          )}
        >
          {docs.map((doc) => {
            const busy = busyId === doc.file.fileAttachmentId;
            return (
              <li key={doc.id} className="flex flex-wrap items-center gap-x-3 gap-y-2 py-3">
                <div className="flex min-w-0 flex-1 basis-48 items-start gap-2">
                  <FileText aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
                  <div className="min-w-0">
                    {/* Tên hồ sơ luôn xuống dòng đủ chữ, không cắt "...". */}
                    <p className="text-foreground text-sm font-medium wrap-break-word">
                      {doc.displayName}
                    </p>
                    <p className="text-muted-foreground mt-0.5 text-xs">
                      {isKnownProjectDocumentKind(doc.type) ? t(`kind.${doc.type}`) : doc.type} ·{" "}
                      {t("updated")}: {formatDisplayDate(doc.documentDate)}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => onView(doc)}
                    leftIcon={<Eye className="size-3.5" />}
                  >
                    {t("viewFile")}
                  </AppButton>
                  <AppButton
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={busy}
                    onClick={() => onDownload(doc)}
                    leftIcon={<Download className="size-3.5" />}
                  >
                    {t("downloadFile")}
                  </AppButton>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};

/**
 * Contract 360: Hồ Sơ (SOW | Tài Liệu Hợp Đồng) · Giai Đoạn Dự Án (các đợt nghiệm thu / thanh toán).
 * Đợt đã nghiệm thu = xanh nét liền; còn lại = xám nét đứt.
 */
export const ProjectContractSection = ({ overview }: { overview: ProjectOverview }) => {
  const t = useTranslations("projectBase.detail");
  const [busyId, setBusyId] = useState<number | null>(null);
  const cur = overview.finance.currency;

  const docs = [...overview.documents].sort((a, b) =>
    (b.documentDate ?? "").localeCompare(a.documentDate ?? ""),
  );
  const sowDocs = docs.filter((d) => d.type === "SOW");
  const contractDocs = docs.filter((d) => d.type !== "SOW");

  const run = async (doc: ProjectDocumentItem, action: () => Promise<void>) => {
    setBusyId(doc.file.fileAttachmentId);
    try {
      await action();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : t("docs.openFailed"));
    } finally {
      setBusyId(null);
    }
  };
  const onView = (doc: ProjectDocumentItem) =>
    void run(doc, () => openPdf(overview.projectId, doc.file.fileAttachmentId));
  const onDownload = (doc: ProjectDocumentItem) =>
    void run(doc, () => saveFile(overview.projectId, doc.file.fileAttachmentId, doc.file.fileName));

  const phases = [...overview.phases].sort((a, b) => a.phase.sequence - b.phase.sequence);
  const phaseSteps = phases.map((row, i) => {
    const { phase } = row;
    const date = phase.acceptedDate ?? phase.expectedAcceptanceDate ?? phase.plannedEndDate ?? null;
    return {
      key: String(phase.id),
      title: t("contract.round", { index: i + 1 }),
      lines: [phase.name, money(phase.contractValue, cur), formatDisplayDate(date)],
      state: (phase.status === "ACCEPTED" ? "done" : "pending") as StepState,
    };
  });

  return (
    <div className="space-y-5">
      <SectionCard title={t("contract.docsTitle")} titleIcon={FileText}>
        <div className="@container">
          {/* Dạng bảng: 1 nét đứt ngang liền dưới 2 tiêu đề, 1 nét đứt dọc cao hết 2 cột, gặp nhau ở giữa. */}
          <div className="grid grid-cols-1 gap-5 @min-[48rem]:grid-cols-2 @min-[48rem]:gap-0">
            <DocGroup
              side="left"
              title={t("contract.sow")}
              docs={sowDocs}
              busyId={busyId}
              onView={onView}
              onDownload={onDownload}
            />
            <DocGroup
              side="right"
              title={t("contract.contractDocs")}
              docs={contractDocs}
              busyId={busyId}
              onView={onView}
              onDownload={onDownload}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard title={t("contract.phasesTitle")} titleIcon={ListChecks}>
        {phaseSteps.length === 0 ? (
          <EmptyNote text={t("contract.phasesEmpty")} />
        ) : (
          <StepChain steps={phaseSteps} ariaLabel={t("contract.phasesTitle")} />
        )}
      </SectionCard>
    </div>
  );
};
