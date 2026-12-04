"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Coins,
  FolderKanban,
  Layers,
  Wallet,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DashboardPeriodFilter,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import {
  projectQueries,
  type ProjectDetail,
  type ProjectLifecycleStatus,
  type ProjectListItem,
  type ProjectOverview,
  type ProjectPhase,
  type ProjectScheduleStatus,
} from "@/features/projects";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  DashboardSkeleton,
  ErrorState,
  FilterPillSelect,
  OverviewGroup,
  Page,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatBillionVnd, formatNumber } from "@/shared/utils/format.utils";
import {
  CustomerSection,
  Project360Section,
  ProjectCashflowSection,
  ProjectFinanceSection,
  type ProjectPdfDocItem,
  type ProjectWorkstreamDisplayItem,
} from "../components/ProjectDetailSections";
import { pbQueries } from "../queries/project-base.queries";
import type { PbMilestoneState, PbProjectDetail, PbStatus } from "../types/project-base.type";

const BILLION = 1_000_000_000;
const DEFAULT_MOCK_ID = "pb-2026-014";
const EMPTY_PROJECTS: readonly ProjectListItem[] = [];

const toNumber = (raw: string | number | null | undefined): number => {
  if (typeof raw === "number") return Number.isFinite(raw) ? raw : 0;
  if (typeof raw === "string") {
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  return 0;
};

const formatShortDate = (iso: string | null | undefined): string => {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  return `${dd}/${mm}/${d.getFullYear()}`;
};

const diffDays = (
  startIso: string | null | undefined,
  endIso: string | null | undefined,
): number => {
  if (!startIso || !endIso) return 180;
  const s = new Date(startIso).getTime();
  const e = new Date(endIso).getTime();
  if (Number.isNaN(s) || Number.isNaN(e) || e <= s) return 180;
  return Math.max(1, Math.round((e - s) / 86_400_000));
};

const mapBeStatus = (
  status: ProjectLifecycleStatus,
  scheduleStatus: ProjectScheduleStatus,
): PbStatus => {
  if (status === "ACCEPTED") return "completed";
  if (scheduleStatus === "DELAYED") return "delayed";
  return "inProgress";
};

const mapPhaseState = (status: ProjectPhase["status"]): PbMilestoneState => {
  if (status === "ACCEPTED") return "accepted";
  if (status === "IN_PROGRESS" || status === "PENDING_ACCEPTANCE") return "inProgress";
  return "pending";
};

const buildInitials = (name: string): string => {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "KH";
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
};

/**
 * 2.2 Chi tiết dự án (Project 360°) — Chuẩn cấu trúc BOD:
 * - Filter Tháng – Năm (bỏ so sánh năm) + Chọn nhanh dự án
 * - 4 Section rõ ràng: Project 360° · Customer 360° · P&L · Dòng tiền
 * - Ưu tiên nối API dự án thực tế từ BE (`/api/projects/{id}`, `/overview`, `/phases`), fallback mẫu có `data-mock`.
 */
export const ProjectDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const t = useTranslations("projectBase.detail");
  const { can } = usePermissions();

  const {
    params: periodParams,
    setParams: setPeriodParams,
    setPeriod,
    goToCurrent,
    stepPeriod,
    canStepNext,
  } = useDashboardSearchParams({
    allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
    defaultPeriod: "year",
  });

  const canReadAll = can("Project.ReadAll");
  const canReadOne = can("Project.Read");

  const projectsListQuery = useQuery({
    ...projectQueries.list({ page: 1, pageSize: 50 }),
    enabled: canReadAll,
  });

  const realProjects = projectsListQuery.data?.items ?? EMPTY_PROJECTS;
  const isNumericId = /^\d+$/.test(id);

  // Nếu từ sidebar mặc định vào `pb-2026-014` mà BE đã có dự án thật thì tự động mở dự án thật đầu tiên.
  let resolvedRealId: string | null = null;
  if (isNumericId) {
    resolvedRealId = id;
  } else if (id === DEFAULT_MOCK_ID && realProjects.length > 0) {
    resolvedRealId = String(realProjects[0].id);
  }

  const realDetailQuery = useQuery({
    ...projectQueries.detail(resolvedRealId ?? ""),
    enabled: Boolean(resolvedRealId) && canReadOne,
  });
  const realOverviewQuery = useQuery({
    ...projectQueries.overview(resolvedRealId ?? ""),
    enabled: Boolean(resolvedRealId) && canReadOne,
  });
  const realPhasesQuery = useQuery({
    ...projectQueries.phases(resolvedRealId ?? ""),
    enabled: Boolean(resolvedRealId) && canReadOne,
  });

  const mockFallbackId = isNumericId ? DEFAULT_MOCK_ID : id;
  const mockQuery = useQuery(pbQueries.detail(mockFallbackId));

  const isLoading =
    mockQuery.isLoading ||
    (Boolean(resolvedRealId) && canReadOne && realDetailQuery.isLoading) ||
    (!isNumericId && id === DEFAULT_MOCK_ID && canReadAll && projectsListQuery.isLoading);

  const activeError =
    Boolean(resolvedRealId) && canReadOne ? realDetailQuery.error : mockQuery.error;

  const merged = useMemo(() => {
    const base: PbProjectDetail | undefined = mockQuery.data;
    if (!base) return null;

    const realDetail: ProjectDetail | undefined = realDetailQuery.data;
    const realOverview: ProjectOverview | undefined = realOverviewQuery.data;
    const realPhases: ProjectPhase[] = realPhasesQuery.data ?? [];

    const periodScale = periodParams.period === "month" ? 1 / 12 : 1;

    if (!realDetail) {
      const scaledRev = Math.round(base.pnl.revenue * periodScale);
      const scaledCost = Math.round(base.pnl.cost * periodScale);
      const scaledProfit = scaledRev - scaledCost;
      const detailWithPeriod: PbProjectDetail = {
        ...base,
        pnl: {
          ...base.pnl,
          revenue: scaledRev,
          cost: scaledCost,
          grossProfit: scaledProfit,
          margin: scaledRev > 0 ? Math.round((scaledProfit / scaledRev) * 1000) / 10 : 0,
        },
      };

      const defaultWorkstreams: ProjectWorkstreamDisplayItem[] = base.workstreams.map((w) => ({
        key: w.code,
        name: t(`workstream.names.${w.code}`),
        scope: w.scope,
      }));

      const cashReceived = Math.round(
        (base.cashflow.items.find((x) => x.code === "received")?.amount ?? base.pnl.revenue * 0.8) *
          periodScale,
      );
      const cashPaid = Math.round(base.pnl.cost * 0.92 * periodScale);

      return {
        detail: detailWithPeriod,
        isRealProject: false,
        hasRealFinance: false,
        hasRealPhases: false,
        workstreams: defaultWorkstreams,
        cashReceivedVnd: cashReceived,
        cashPaidVnd: cashPaid,
        cashInSeries: base.pnl.revenueSeries.map((v) => Math.round(v * 0.9 * 100) / 100),
        cashOutSeries: base.pnl.costSeries.map((v) => Math.round(v * 0.92 * 100) / 100),
        docCounts: {
          contract: 1,
          addendum: 2,
          sow: 1,
          acceptance: 4,
        },
      };
    }

    const contractVnd =
      toNumber(realOverview?.terms?.contractValue) ||
      toNumber(realDetail.contract?.contractValue) ||
      toNumber(realDetail.latestFinance?.contractRevenue);

    const rawRevVnd =
      toNumber(realOverview?.latestFinance?.recognizedRevenueCumulative) ||
      toNumber(realDetail.latestFinance?.contractRevenue);
    const rawCostVnd =
      toNumber(realOverview?.latestFinance?.actualCostCumulative) ||
      toNumber(realDetail.latestFinance?.actualCostCumulative);
    const hasRealFinance = rawRevVnd > 0 || rawCostVnd > 0;

    // Số BE thật (chưa ghi tài chính = 0), không nội suy từ giá trị hợp đồng.
    const revVnd = Math.round(rawRevVnd * periodScale);
    const costVnd = Math.round(rawCostVnd * periodScale);
    const profitVnd = revVnd - costVnd;
    const marginPct = revVnd > 0 ? Math.round((profitVnd / revVnd) * 1000) / 10 : 0;

    const totalHeadcount = Math.max(0, realDetail.headcount);
    const baseTeamSum = base.team.reduce((s, r) => s + r.count, 0) || 1;
    // Chia quân số thật theo tỷ lệ vai trò mẫu bằng phần dư lớn nhất để tổng luôn = headcount BE
    // (làm tròn từng vai trò khiến 1 người thành 0 ở mọi vai trò).
    const exactShares = base.team.map((r) => (r.count / baseTeamSum) * totalHeadcount);
    const teamCounts = exactShares.map(Math.floor);
    const remaining = totalHeadcount - teamCounts.reduce((s, n) => s + n, 0);
    exactShares
      .map((v, i) => ({ i, frac: v - Math.floor(v) }))
      .sort((a, b) => b.frac - a.frac)
      .slice(0, remaining)
      .forEach(({ i }) => (teamCounts[i] += 1));
    const scaledTeam = base.team.map((r, i) => ({ code: r.code, count: teamCounts[i] }));

    const costRatio = contractVnd / (base.contractValue || 1);
    const scaledCosts = base.costs.map((c) => ({
      code: c.code,
      amount: Math.max(1_000_000, Math.round(c.amount * costRatio * periodScale)),
    }));

    const milestones =
      realPhases.length > 0
        ? realPhases.slice(0, 4).map((ph) => {
            const amount = toNumber(ph.latestFinance?.allocatedValue);
            return {
              code: ph.code || `GD-${ph.sequence}`,
              title: ph.name,
              amount,
              percent: contractVnd > 0 ? Math.round((amount / contractVnd) * 100) : 0,
              date: formatShortDate(ph.acceptedDate ?? ph.plannedEndDate),
              state: mapPhaseState(ph.status),
            };
          })
        : [];

    const productItems: ProjectWorkstreamDisplayItem[] = (realDetail.products ?? []).map((p) => ({
      key: `prod-${p.productId}`,
      name: p.productName,
      scope: `${p.productCode} · ${p.relationType}`,
      kind: "product" as const,
    }));
    const phaseItems: ProjectWorkstreamDisplayItem[] = realPhases.slice(0, 6).map((ph) => ({
      key: `phase-${ph.id}`,
      name: ph.name,
      scope: ph.description ?? `${ph.code} · ${ph.progressPercent}%`,
      kind: "phase" as const,
    }));

    // Sản phẩm gắn dự án, không có thì giai đoạn; cả hai rỗng → thẻ rỗng (không dùng hạng mục mẫu).
    const workstreams: ProjectWorkstreamDisplayItem[] =
      productItems.length > 0 ? productItems : phaseItems;

    const clientName = realDetail.customer?.name ?? "—";
    const seriesScale = (contractVnd || base.contractValue) / (base.contractValue || 1);

    const rawReceived = toNumber(realOverview?.latestFinance?.receivedAmountCumulative);
    const rawPaid = toNumber(realOverview?.latestFinance?.paidCostCumulative);
    const cashReceivedVnd = Math.round(rawReceived * periodScale);
    const cashPaidVnd = Math.round(rawPaid * periodScale);

    const mappedDetail: PbProjectDetail = {
      ...base,
      id: String(realDetail.id),
      code: realDetail.code,
      name: realDetail.name,
      // Trường BE để trống → "—", không mượn giá trị mẫu.
      goal: realDetail.objective || realDetail.description || "—",
      client: clientName,
      pm: realDetail.managerName ?? "—",
      start: formatShortDate(realDetail.startDate),
      end: formatShortDate(realDetail.actualEndDate ?? realDetail.plannedEndDate),
      days: diffDays(realDetail.startDate, realDetail.actualEndDate ?? realDetail.plannedEndDate),
      status: mapBeStatus(realDetail.status, realDetail.scheduleStatus),
      progress: realDetail.progressPercent,
      contractValue: contractVnd,
      customer: {
        ...base.customer,
        short: buildInitials(clientName),
        segment:
          realDetail.industries.length > 0
            ? realDetail.industries.map((ind) => ind.name).join(" · ")
            : base.customer.segment,
        totalValue: Math.max(contractVnd, base.customer.totalValue),
        recognizedRevenue: Math.max(revVnd, Math.round(contractVnd * 0.65)),
        receivable: Math.max(0, contractVnd - cashReceivedVnd),
        projects: [
          { name: realDetail.name, value: contractVnd },
          ...base.customer.projects.slice(1),
        ],
      },
      team: scaledTeam,
      costs: scaledCosts,
      milestones,
      pnl: {
        ...base.pnl,
        revenue: revVnd,
        cost: costVnd,
        grossProfit: profitVnd,
        margin: marginPct,
        revenueSeries: base.pnl.revenueSeries.map((v) => Math.round(v * seriesScale * 100) / 100),
        costSeries: base.pnl.costSeries.map((v) => Math.round(v * seriesScale * 100) / 100),
        profitSeries: base.pnl.profitSeries.map((v) => Math.round(v * seriesScale * 100) / 100),
      },
    };

    return {
      detail: mappedDetail,
      isRealProject: true,
      hasRealFinance,
      // Giai đoạn lấy từ BE (kể cả rỗng) → thẻ Nghiệm thu là dữ liệu thật.
      hasRealPhases: true,
      workstreams,
      cashReceivedVnd,
      cashPaidVnd,
      cashInSeries: mappedDetail.pnl.revenueSeries.map((v) => Math.round(v * 0.9 * 100) / 100),
      cashOutSeries: mappedDetail.pnl.costSeries.map((v) => Math.round(v * 0.92 * 100) / 100),
      docCounts: {
        contract: realDetail.contract ? 1 : 0,
        addendum: realOverview?.addendumCount ?? 0,
        sow: realOverview?.sowCount ?? 0,
        acceptance:
          realOverview?.acceptanceCount ?? realPhases.filter((p) => p.status === "ACCEPTED").length,
      },
    };
  }, [
    mockQuery.data,
    realDetailQuery.data,
    realOverviewQuery.data,
    realPhasesQuery.data,
    periodParams.period,
    t,
  ]);

  const switcherOptions = useMemo(() => {
    if (realProjects.length > 0) {
      return realProjects.map((p) => ({
        value: String(p.id),
        label: `${p.code} – ${p.name}`,
      }));
    }
    return (mockQuery.data?.siblings ?? []).map((s) => ({
      value: s.id,
      label: s.name,
    }));
  }, [realProjects, mockQuery.data?.siblings]);

  const currentSelectValue = resolvedRealId ?? id;
  const activeIndex = switcherOptions.findIndex((opt) => opt.value === currentSelectValue);

  const goSibling = (offset: number) => {
    const target = switcherOptions[activeIndex + offset];
    if (target) router.push(PATHS.PROJECT_BASE.DETAIL(target.value));
  };

  const pdfDocs: ProjectPdfDocItem[] = useMemo(() => {
    if (!merged) return [];
    const { detail, docCounts } = merged;
    const year = periodParams.year;
    return [
      {
        id: "doc-contract",
        title: t("docs.items.contract", { code: detail.code }),
        fileName: `HD_${detail.code}_${year}.pdf`,
        codeBadge: "HĐ",
        updatedAt: detail.start,
        countLabel: t("docs.fileCount", { count: Math.max(1, docCounts.contract) }),
        statusTone: "success",
        statusLabel: t("docs.signed"),
        summaryRows: [
          { label: t("p360.client"), value: detail.client },
          { label: t("p360.value"), value: `${formatNumber(detail.contractValue)} VND` },
          { label: t("p360.period"), value: `${detail.start} – ${detail.end}` },
        ],
      },
      {
        id: "doc-addendum",
        title: t("docs.items.addendum", { code: detail.code }),
        fileName: `PL_${detail.code}_${year}.pdf`,
        codeBadge: "PL",
        updatedAt: `15/10/${year}`,
        countLabel: t("docs.fileCount", { count: Math.max(1, docCounts.addendum) }),
        statusTone: "info",
        statusLabel: t("docs.signed"),
        summaryRows: [
          { label: t("p360.code"), value: detail.code },
          { label: t("docs.fileCountLabel"), value: String(Math.max(1, docCounts.addendum)) },
          { label: t("p360.pm"), value: detail.pm },
        ],
      },
      {
        id: "doc-sow",
        title: t("docs.items.sow", { code: detail.code }),
        fileName: `SoW_${detail.code}_${year}.pdf`,
        codeBadge: "SoW",
        updatedAt: detail.start,
        countLabel: t("docs.fileCount", { count: Math.max(1, docCounts.sow) }),
        statusTone: "success",
        statusLabel: t("docs.confirmed"),
        summaryRows: [
          { label: t("p360.name"), value: detail.name },
          { label: t("p360.status"), value: `${detail.progress}%` },
          { label: t("docs.fileCountLabel"), value: String(Math.max(1, docCounts.sow)) },
        ],
      },
      {
        id: "doc-acceptance",
        title: t("docs.items.acceptance", { code: detail.code }),
        fileName: `BBNT_HoaDon_${detail.code}_${year}.pdf`,
        codeBadge: "BBNT · HĐGTGT",
        updatedAt: `28/11/${year}`,
        countLabel: t("docs.fileCount", { count: Math.max(1, docCounts.acceptance) }),
        statusTone: "warning",
        statusLabel: t("docs.reconciling"),
        summaryRows: [
          {
            label: t("cash.actualIn"),
            value: formatBillionVnd(merged.cashReceivedVnd / BILLION),
          },
          {
            label: t("cash.remainingIn"),
            value: formatBillionVnd(
              Math.max(0, detail.contractValue - merged.cashReceivedVnd) / BILLION,
            ),
          },
          { label: t("docs.fileCountLabel"), value: String(Math.max(1, docCounts.acceptance)) },
        ],
      },
    ];
  }, [merged, periodParams.year, t]);

  const refetchAll = () => {
    void mockQuery.refetch();
    if (resolvedRealId && canReadOne) {
      void realDetailQuery.refetch();
      void realOverviewQuery.refetch();
      void realPhasesQuery.refetch();
    }
  };

  return (
    <Page
      titleIcon={FolderKanban}
      title={t("title")}
      breadcrumb={[
        { label: t("backToPortfolio"), href: PATHS.PROJECT_BASE.PORTFOLIO },
        { label: merged?.detail.code ?? id },
      ]}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {switcherOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <FilterPillSelect
                icon={Layers}
                label={t("pick")}
                value={currentSelectValue}
                options={switcherOptions}
                onChange={(next) => router.push(PATHS.PROJECT_BASE.DETAIL(next))}
              />
              <div className="inline-flex items-center gap-1.5">
                <AppButton
                  variant="outline"
                  size="icon"
                  aria-label={t("prev")}
                  disabled={activeIndex <= 0}
                  onClick={() => goSibling(-1)}
                >
                  <ChevronLeft className="size-4" />
                </AppButton>
                <AppButton
                  variant="outline"
                  size="icon"
                  aria-label={t("next")}
                  disabled={activeIndex < 0 || activeIndex >= switcherOptions.length - 1}
                  onClick={() => goSibling(1)}
                >
                  <ChevronRight className="size-4" />
                </AppButton>
              </div>
            </div>
          )}

          <DashboardPeriodFilter
            variant="pill"
            hideLabel
            modes={MONTH_YEAR_PERIOD_VALUES}
            params={periodParams}
            canStepNext={canStepNext}
            onPeriodChange={setPeriod}
            onStep={stepPeriod}
            onSelectMonth={(year, month) => void setPeriodParams({ year, month })}
            onSelectQuarter={(year, quarter) => void setPeriodParams({ year, quarter })}
            onSelectYear={(year) => void setPeriodParams({ year })}
            onGoCurrent={goToCurrent}
          />
        </div>
      }
    >
      {isLoading && <DashboardSkeleton />}
      {!isLoading && Boolean(activeError) && (
        <ErrorState error={activeError} onRetry={refetchAll} />
      )}
      {!isLoading && !activeError && Boolean(merged) && (
        <div className="space-y-7">
          {/* Section 1: Project 360° */}
          <OverviewGroup title={t("sections.project360")} icon={FolderKanban} tier="primary">
            <Project360Section
              detail={merged!.detail}
              workstreams={merged!.workstreams}
              isRealProject={merged!.isRealProject}
            />
          </OverviewGroup>

          {/* Section 2: Customer 360° */}
          <OverviewGroup title={t("sections.customer360")} icon={Building2} tier="primary">
            <CustomerSection detail={merged!.detail} />
          </OverviewGroup>

          {/* Section 3: P&L */}
          <OverviewGroup title={t("sections.pnl")} icon={Coins} tier="primary">
            <ProjectFinanceSection detail={merged!.detail} />
          </OverviewGroup>

          {/* Section 4: Dòng tiền */}
          <OverviewGroup title={t("sections.cashflow")} icon={Wallet} tier="primary">
            <ProjectCashflowSection
              detail={merged!.detail}
              cashInSeries={merged!.cashInSeries}
              cashOutSeries={merged!.cashOutSeries}
              cashReceivedVnd={merged!.cashReceivedVnd}
              cashPaidVnd={merged!.cashPaidVnd}
              pdfDocs={pdfDocs}
              hasRealPhases={merged!.hasRealPhases}
            />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
