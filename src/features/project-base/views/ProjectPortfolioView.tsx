"use client";

import { formatUserDisplayName } from "@/shared/types/user-salutation";

import {
  CHART_OTHER_COLOR,
  CHART_PALETTE,
  PNL_SEMANTIC_COLORS,
} from "@/shared/config/chart-palette";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Activity,
  Building2,
  ChartColumnIncreasing,
  ChartPie,
  ChevronLeft,
  ChevronRight,
  Coins,
  FolderKanban,
  Layers,
  MapPin,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs";
import {
  clampMonth,
  DashboardPeriodFilter,
  getBusinessTodayParts,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import { dxRevenueQueries } from "@/features/digital-transform-revenue";
import { type ProjectLifecycleStatus, projectQueries, useProjectScope } from "@/features/projects";
import {
  AnimatedNumber,
  AppButton,
  CollapsibleContent,
  ComboChart,
  EntityLogo,
  ErrorState,
  FilterSelect,
  getCustomerLogoUrl,
  OverviewGroup,
  Page,
  SectionCard,
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatDecimal } from "@/shared/utils/format.utils";
import { formatMonthShort } from "@/shared/utils/active-locale";
import { shortCompanyName } from "@/shared/utils/label.utils";
import { LegendDonutCard } from "../components/LegendDonutCard";
import { PortfolioFinanceGroup } from "../components/PortfolioFinanceGroup";
import { PortfolioProjectCard } from "../components/PortfolioProjectCard";
import { ProjectPortfolioSkeleton } from "../components/skeletons/ProjectPortfolioSkeleton";
import { FEATURED_TAB_VALUES, type FeaturedTabUi } from "../constants/project-dashboard.constants";
import { pbQueries } from "../queries/project-base.queries";
import type {
  ProjectDashboardFilter,
  ProjectDashboardFinancialGroup,
} from "../types/project-dashboard.type";
import { appendMissingEntries } from "../utils/catalog-padding.utils";
import { toBillionOrNull } from "../utils/project-dashboard.utils";
import { toPortfolioProject } from "../utils/portfolio-project.utils";

const ITEMS_PER_PAGE = 9;

const STATUS_SORT_ORDER: Record<ProjectLifecycleStatus, number> = {
  IN_PROGRESS: 0,
  ACCEPTED: 1,
  PLANNED: 2,
  ON_HOLD: 3,
  CANCELLED: 4,
};

const shortProvinceName = (name: string): string => {
  const trimmed = name.trim();
  if (/^(thành phố |tp\.?\s*)?hồ chí minh$/i.test(trimmed)) return "TP.HCM";
  return trimmed.replace(/^(tỉnh|thành phố)\s+/i, "");
};

const quarterOfStartDate = (startDate: string | null): number | null => {
  if (!startDate) return null;
  const match = /^(\d{4})-(\d{2})/.exec(startDate);
  if (!match) return null;
  const month = Number(match[2]);
  if (!Number.isInteger(month) || month < 1 || month > 12) return null;
  return Math.floor((month - 1) / 3) + 1;
};

const ROMAN_QUARTERS = ["I", "II", "III", "IV"] as const;

/** Quý 1–4 → I–IV cho nhãn nhóm quý. */
const toRomanQuarter = (quarter: number): string => ROMAN_QUARTERS[quarter - 1] ?? String(quarter);

/** Luật lưới 3:9: mỗi thẻ dự án chiếm cố định 1/3 bề rộng trên màn rộng (`xl:grid-cols-3`), 2 cột trên `md`, 1 cột trên mobile. */
const SUBGROUP_GRID_CLASS = "grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3";

const filterParsers = {
  featuredTab: parseAsStringLiteral(FEATURED_TAB_VALUES).withDefault("ALL"),
  salesUserId: parseAsString.withDefault(""),
  province: parseAsString.withDefault(""),
};

/** Bật `true` để mục Chuyển đổi số gom danh sách theo Tỉnh/Thành thay vì Khách hàng (đang tắt theo BOD). */
const DX_GROUP_BY_PROVINCE: boolean = false;

export const ProjectPortfolioView = () => {
  const t = useTranslations("projectBase");
  const { isDx, isDigitalTransformation } = useProjectScope();
  const groupByProvince = isDx && DX_GROUP_BY_PROVINCE;
  const [listPage, setListPage] = useState(1);
  const [collapsedQuarters, setCollapsedQuarters] = useState<Record<string, boolean>>({});
  const [collapsedSubGroups, setCollapsedSubGroups] = useState<Record<string, boolean>>({});

  const toggleQuarter = (key: string) => {
    setCollapsedQuarters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSubGroup = (key: string) => {
    setCollapsedSubGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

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

  const [params, setParams] = useQueryStates(filterParsers, {
    history: "replace",
    clearOnDefault: true,
  });

  const activeMonth = clampMonth(periodParams.month ?? getBusinessTodayParts().month);

  const dashboardFilter = useMemo(
    (): ProjectDashboardFilter => ({
      periodType: periodParams.period === "month" ? "Month" : "Year",
      year: periodParams.year,
      ...(periodParams.period === "month" ? { month: activeMonth } : {}),
      featuredTab: params.featuredTab,
      featuredLimit: 100,
      isDigitalTransformation,
      ...(isDx && params.province ? { provinceId: Number(params.province) } : {}),
      ...(params.salesUserId ? { salesUserId: Number(params.salesUserId) } : {}),
    }),
    [
      periodParams.period,
      periodParams.year,
      activeMonth,
      params.featuredTab,
      params.salesUserId,
      params.province,
      isDigitalTransformation,
      isDx,
    ],
  );

  const lookups = useQuery(projectQueries.lookups({ isDigitalTransformation }));
  // Tỉnh/Thành chỉ có ở nhóm Chuyển đổi số (tỉnh của khách hàng chính).
  const provinces = useQuery({ ...dxRevenueQueries.provinces(), enabled: isDx });

  const query = useQuery(pbQueries.dashboard(dashboardFilter));
  const projectsQuery = useQuery(projectQueries.portfolioList({ isDigitalTransformation }));
  const data = query.data;

  // KPI và biểu đồ Doanh Thu – Chi Phí – Lợi Nhuận cùng lấy từ MỘT response `projects/dashboard`
  // (FE_PROJECT_DASHBOARD_DATA_FIX_CONTRACT §1): không ghép sổ Executive. Tháng chưa có số giữ `null` → không vẽ.
  const financial = data?.financialOverview;
  const financeGroups: ProjectDashboardFinancialGroup[] = [];
  if (financial) {
    financeGroups.push(...(financial.byCurrency.length > 0 ? financial.byCurrency : [financial]));
  }
  const isMultiCurrency = financial?.currency === "MULTI";
  // BE (từ 21/12/2026) tính dự án chưa nhập số là 0 → tháng chưa có số trả 0 thay vì null.
  // Theo BOD: giá trị bằng 0 thì ẩn (coi như chưa có số, không vẽ cột / điểm). Khi BE trả null cho tháng chưa có số
  // thì bỏ bước này.
  const hideZero = (amount: number | null): number | null =>
    amount === 0 ? null : toBillionOrNull(amount);
  // Chuyển Đổi Số: kỳ chưa có điểm nào vẫn vẽ khung biểu đồ với 12 tháng của năm đang chọn (BOD 31/12/2026).
  const trendPoints = data?.financialTrend?.length
    ? data.financialTrend
    : Array.from({ length: 12 }, (_, index) => ({
        label: `${formatMonthShort(index + 1)}/${periodParams.year}`,
        revenue: null,
        cost: null,
        profit: null,
      }));
  const trend = trendPoints.map((point) => ({
    // Nhãn BE trả (T11/2026); ComboChart tự rút gọn về T11 khi cùng một năm.
    label: point.label,
    revenue: hideZero(point.revenue),
    cost: hideZero(point.cost),
    profit: hideZero(point.profit),
  }));
  // BE trả số lũy kế (`isCumulative`) → nhãn "… Lũy Kế" và bỏ dòng ghi chú "chưa có chi phí theo tháng".
  const isCumulativeTrend = (data?.financialTrend ?? []).some((point) => point.isCumulative);
  const pnlLabels = isCumulativeTrend
    ? {
        revenue: t("portfolio.pnlCard.revenueCumulative"),
        cost: t("portfolio.pnlCard.costCumulative"),
        profit: t("portfolio.pnlCard.profitCumulative"),
      }
    : {
        revenue: t("portfolio.pnlCard.revenue"),
        cost: t("portfolio.pnlCard.cost"),
        profit: t("portfolio.pnlCard.profit"),
      };
  const hasTrendData = trend.some(
    (point) => point.revenue !== null || point.cost !== null || point.profit !== null,
  );
  // Nhiều loại tiền: BE không có điểm biểu đồ theo từng loại, không cộng gộp → chỉ ghi chú.
  let trendNote: string | null = null;
  if (isMultiCurrency) trendNote = t("portfolio.pnlCard.multiCurrency");
  else if (!hasTrendData) trendNote = t("portfolio.pnlCard.noData");

  const setFeaturedTab = (tab: FeaturedTabUi) => {
    setListPage(1);
    void setParams({ featuredTab: tab });
  };

  const featured = data?.featuredProjects;
  // Tab có 0 dự án bị khoá (trừ tab đang chọn, để không kẹt người dùng ở tab rỗng).
  const featuredTabs: { value: FeaturedTabUi; label: string; count: number }[] = [
    { value: "ALL", label: t("portfolio.list.tabAll"), count: featured?.allCount ?? 0 },
    {
      value: "IN_PROGRESS",
      label: t("status.inProgress"),
      count: featured?.inProgressCount ?? 0,
    },
    { value: "COMPLETED", label: t("status.completed"), count: featured?.completedCount ?? 0 },
    { value: "DELAYED", label: t("status.delayed"), count: featured?.delayedCount ?? 0 },
  ];

  const summary = data?.summary ?? {
    totalProjects: 0,
    inProgressProjects: 0,
    completedProjects: 0,
    delayedProjects: 0,
    plannedProjects: 0,
    onHoldProjects: 0,
    cancelledProjects: 0,
    averageProfitMarginPercent: null,
  };
  const percentOfTotal = (count: number) =>
    summary.totalProjects > 0 ? (count / summary.totalProjects) * 100 : 0;
  const countText = (count: number) => `${count} (${formatDecimal(percentOfTotal(count))}%)`;

  // Chart 1 Tình Trạng (CEO 05/12): Hoàn thành · Đang triển khai · Chậm tiến độ; các trạng thái khác gộp "Khác".
  // shortcut: BE đếm "chậm" theo ScheduleStatus, độc lập với trạng thái — coi như nằm trong "đang triển khai" và trừ ra
  // để không đếm trùng; khi BE trả riêng số "đang triển khai đúng hạn" thì dùng thẳng số đó.
  const onTrackInProgress = Math.max(0, summary.inProgressProjects - summary.delayedProjects);
  const otherStatus = Math.max(
    0,
    summary.totalProjects - summary.completedProjects - onTrackInProgress - summary.delayedProjects,
  );
  const statusRows = [
    {
      label: t("status.completed"),
      value: summary.completedProjects,
      color: "var(--success)",
      text: countText(summary.completedProjects),
    },
    {
      label: t("status.inProgress"),
      value: onTrackInProgress,
      color: CHART_PALETTE[4],
      text: countText(onTrackInProgress),
    },
    {
      label: t("status.delayed"),
      value: summary.delayedProjects,
      color: "var(--destructive)",
      text: countText(summary.delayedProjects),
    },
    ...(otherStatus > 0
      ? [
          {
            label: t("portfolio.statusCard.other"),
            value: otherStatus,
            color: CHART_OTHER_COLOR,
            text: countText(otherStatus),
          },
        ]
      : []),
  ];
  // Chart 3 Khách Hàng: hiển thị tới 18 khách hàng (≤10: 6:6, >10: tự chẻ 6:3:3), còn lại gộp "Khác".
  const CUSTOMER_TOP = 18;
  const customerItems = data?.customerBreakdown ?? [];
  const assignedCustomers = customerItems.filter((item) => item.customerPartnerId !== null);
  const restCustomers = assignedCustomers.slice(CUSTOMER_TOP);
  const restCount = restCustomers.reduce((sum, item) => sum + item.projectCount, 0);
  const noCustomer = customerItems.find((item) => item.customerPartnerId === null);
  const customerRows = [
    ...assignedCustomers.slice(0, CUSTOMER_TOP).map((item) => ({
      label: isDx ? shortProvinceName(item.name) : shortCompanyName(item.name),
      value: item.projectCount,
      text: `${item.projectCount} (${formatDecimal(item.percentage)}%)`,
    })),
    ...(restCount > 0
      ? [
          {
            label: t("portfolio.customerCard.others", { count: restCustomers.length }),
            value: restCount,
            color: CHART_OTHER_COLOR,
            text: `${restCount} (${formatDecimal(percentOfTotal(restCount))}%)`,
          },
        ]
      : []),
    ...(noCustomer
      ? [
          {
            label: t("portfolio.customerCard.none"),
            value: noCustomer.projectCount,
            color: CHART_OTHER_COLOR,
            text: `${noCustomer.projectCount} (${formatDecimal(noCustomer.percentage)}%)`,
          },
        ]
      : []),
  ];

  // Gom nhóm cấp 1 theo 4 Quý (dựa theo ngày bắt đầu), cấp 2 sort theo Khách Hàng (hoặc Tỉnh khi bật `DX_GROUP_BY_PROVINCE`) + Trạng Thái,
  // rồi phân trang theo lưới 3:9 (3 cột × 9 dự án/trang).
  const provinceByCustomer = new Map(
    (lookups.data?.customers ?? []).map((customer) => [customer.id, customer.provinceName ?? null]),
  );
  // Dashboard giữ phạm vi kỳ/bộ lọc; nội dung thẻ lấy từ /projects, không dùng finance của featuredProjects.
  const scopedProjectIds = new Set(
    (data?.featuredProjects.items ?? []).map((project) => project.id),
  );
  const featuredItems = (projectsQuery.data ?? [])
    .filter((project) => scopedProjectIds.has(project.id))
    .map(toPortfolioProject);
  const sortedFeaturedItems = [...featuredItems].sort((a, b) => {
    const qa = quarterOfStartDate(a.startDate) ?? 99;
    const qb = quarterOfStartDate(b.startDate) ?? 99;
    if (qa !== qb) return qa - qb;

    if (groupByProvince) {
      const pa =
        (a.customerPartnerId !== null ? provinceByCustomer.get(a.customerPartnerId) : null) ?? "";
      const pb =
        (b.customerPartnerId !== null ? provinceByCustomer.get(b.customerPartnerId) : null) ?? "";
      if (pa !== pb) {
        if (!pa) return 1;
        if (!pb) return -1;
        return pa.localeCompare(pb, "vi");
      }
    } else {
      const ca = a.customerName ?? "";
      const cb = b.customerName ?? "";
      if (ca !== cb) {
        if (!ca) return 1;
        if (!cb) return -1;
        return ca.localeCompare(cb, "vi");
      }
    }

    const sa = STATUS_SORT_ORDER[a.status] ?? 99;
    const sb = STATUS_SORT_ORDER[b.status] ?? 99;
    if (sa !== sb) return sa - sb;
    return a.name.localeCompare(b.name, "vi");
  });

  const totalListPages = Math.max(1, Math.ceil(sortedFeaturedItems.length / ITEMS_PER_PAGE));
  const safeListPage = Math.min(listPage, totalListPages);
  const pagedFeaturedItems = sortedFeaturedItems.slice(
    (safeListPage - 1) * ITEMS_PER_PAGE,
    safeListPage * ITEMS_PER_PAGE,
  );

  const featuredQuarterGroups = (() => {
    const groups = new Map<number | null, typeof pagedFeaturedItems>();
    for (const project of pagedFeaturedItems) {
      const quarter = quarterOfStartDate(project.startDate);
      groups.set(quarter, [...(groups.get(quarter) ?? []), project]);
    }
    return [...groups.entries()]
      .sort(([a], [b]) => (a ?? 99) - (b ?? 99))
      .map(([quarter, items]) => {
        const quarterKey = quarter !== null ? `Q${quarter}` : "no-start-date";
        const subMap = new Map<
          string,
          {
            key: string;
            label: string;
            isUnassigned: boolean;
            customerPartnerId: number | null;
            customerLogoFileId: number | null;
            items: typeof pagedFeaturedItems;
          }
        >();

        for (const project of items) {
          if (groupByProvince) {
            const rawProvince =
              project.customerPartnerId !== null
                ? (provinceByCustomer.get(project.customerPartnerId) ?? null)
                : null;
            const subId = rawProvince ? rawProvince.trim().toLowerCase() : "__no_province__";
            const subKey = `${quarterKey}::${subId}`;
            const existing = subMap.get(subKey);
            if (existing) {
              existing.items.push(project);
            } else {
              subMap.set(subKey, {
                key: subKey,
                label: rawProvince ? rawProvince.trim() : t("portfolio.list.noProvince"),
                isUnassigned: !rawProvince,
                customerPartnerId: null,
                customerLogoFileId: null,
                items: [project],
              });
            }
          } else {
            const rawCustomer = project.customerName?.trim() || null;
            let subId = "__no_customer__";
            if (project.customerPartnerId !== null) subId = `partner-${project.customerPartnerId}`;
            else if (rawCustomer) subId = `name-${rawCustomer.toLowerCase()}`;
            const subKey = `${quarterKey}::${subId}`;
            const existing = subMap.get(subKey);
            if (existing) {
              existing.items.push(project);
            } else {
              subMap.set(subKey, {
                key: subKey,
                label: rawCustomer ?? t("portfolio.list.noCustomer"),
                isUnassigned: !rawCustomer,
                customerPartnerId: project.customerPartnerId,
                customerLogoFileId: project.customerLogoFileId ?? null,
                items: [project],
              });
            }
          }
        }

        return {
          key: quarterKey,
          quarter,
          items,
          subGroups: [...subMap.values()],
        };
      });
  })();

  // Cơ cấu doanh thu theo tỉnh (Chuyển đổi số): lấy thẳng từ `projects/dashboard` (`provinceRevenueBreakdown`).
  // Nếu có nhiều loại tiền (`currency = "MULTI"`), ưu tiên lọc theo VND (hoặc đồng tiền đầu tiên) trước khi vẽ.
  const provinceCurrencyGroup = isMultiCurrency
    ? (financial?.byCurrency.find((group) => group.currency === "VND") ??
      financial?.byCurrency[0] ??
      null)
    : (financial ?? null);
  const provinceTotalRevenue = provinceCurrencyGroup?.totalRecognizedRevenue ?? 0;
  const shareText = (share: number) => (share === 0 ? "0%" : `${formatDecimal(share)}%`);
  const revenueRow = (revenue: number, percentage: number | null) => {
    const amount = formatBillionVnd(revenue / 1_000_000_000);
    const share = revenue === 0 ? 0 : percentage;
    return {
      value: revenue,
      text: share === null ? amount : `${amount} (${shareText(share)})`,
    };
  };

  const provinceRevenueRows = (data?.provinceRevenueBreakdown ?? []).map((item) => {
    const scoped = isMultiCurrency
      ? item.byCurrency.find((c) => c.currency === provinceCurrencyGroup?.currency)
      : item;
    return {
      key: String(item.provinceId),
      label: shortProvinceName(item.provinceName),
      ...revenueRow(scoped?.revenue ?? 0, scoped?.percentage ?? null),
    };
  });

  // Doanh thu theo lĩnh vực (Chuyển đổi số — chốt họp BOD 10/12 thay thế biểu đồ Tình Trạng).
  const dxIndustryRevenueRows = appendMissingEntries(
    data?.industryRevenueBreakdown ?? [],
    (item) => item.industryId,
    lookups.data?.industries ?? [],
    ({ id, name }) => ({
      industryId: id,
      code: String(id),
      name,
      projectCount: 0,
      revenue: 0,
      percentage: 0,
      byCurrency: [],
    }),
  ).map((item) => {
    const scoped = isMultiCurrency
      ? item.byCurrency.find((c) => c.currency === provinceCurrencyGroup?.currency)
      : item;
    return {
      key: item.industryId !== null ? String(item.industryId) : item.code,
      // BE trả nhóm chưa gắn lĩnh vực với tên tiếng Anh "Uncategorized".
      label: item.industryId === null ? t("portfolio.list.noIndustry") : item.name,
      ...revenueRow(scoped?.revenue ?? 0, scoped?.percentage ?? null),
      ...(item.industryId === null ? { color: CHART_OTHER_COLOR } : {}),
    };
  });

  // Lĩnh vực của Dự án (đếm dự án): giống Chuyển đổi số, lĩnh vực chưa có dự án vẫn ra một dòng 0%.
  const sectorRows = appendMissingEntries(
    data?.industryBreakdown ?? [],
    (item) => item.industryId,
    lookups.data?.industries ?? [],
    ({ id, name }) => ({
      industryId: id,
      code: String(id),
      name,
      projectCount: 0,
      percentage: 0,
    }),
  ).map((item) => ({
    key: item.industryId !== null ? String(item.industryId) : item.code,
    // BE trả nhóm chưa gắn lĩnh vực với tên tiếng Anh "Uncategorized".
    label: item.industryId === null ? t("portfolio.list.noIndustry") : item.name,
    value: item.projectCount,
    text: `${item.projectCount} (${shareText(item.percentage)})`,
    ...(item.industryId === null ? { color: CHART_OTHER_COLOR } : {}),
  }));

  // Số lượng dự án theo tỉnh (Chuyển đổi số — lấy thẳng projectCount & projectPercentage từ BE).
  const dxProvinceProjectRows = [...(data?.provinceRevenueBreakdown ?? [])]
    .sort(
      (a, b) =>
        b.projectCount - a.projectCount || a.provinceName.localeCompare(b.provinceName, "vi"),
    )
    .map((province) => {
      const pct = province.projectPercentage ?? percentOfTotal(province.projectCount);
      return {
        key: `prov-cnt-${province.provinceId}`,
        label: shortProvinceName(province.provinceName),
        value: province.projectCount,
        text: `${province.projectCount} (${shareText(pct)})`,
      };
    });

  const formatTotalRevenue = (amount: number) => formatBillionVnd(amount / 1_000_000_000);
  const showProvinceRevenue = isDx;

  const totalCenter = (
    <>
      <span className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
        <AnimatedNumber value={summary.totalProjects} format={(n) => String(Math.round(n))} />
      </span>
      <span className="text-muted-foreground text-xs">{t("portfolio.kpi.total")}</span>
    </>
  );

  return (
    <Page
      titleIcon={FolderKanban}
      title={isDx ? t("portfolio.dxTitle") : t("portfolio.title")}
      actions={
        <div className="flex flex-wrap items-center gap-2.5">
          {isDx && (
            <FilterSelect
              value={params.province}
              onChange={(province) => void setParams({ province })}
              prefix={t("provinceFilter")}
              allLabel={t("allValue")}
              placeholder={t("provinceFilter")}
              options={(provinces.data ?? []).map((province) => ({
                value: String(province.id),
                label: province.name,
              }))}
              className="w-full sm:w-52"
            />
          )}
          <FilterSelect
            value={params.salesUserId}
            onChange={(salesUserId) => void setParams({ salesUserId })}
            prefix={t("salesFilter")}
            allLabel={t("allValue")}
            placeholder={t("salesFilter")}
            options={(lookups.data?.salesAccounts ?? []).map((account) => ({
              value: String(account.id),
              label: formatUserDisplayName({
                fullName: account.name,
                salutation: account.salutation,
              }),
            }))}
            className="w-full sm:w-52"
          />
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
      {(query.isLoading || projectsQuery.isLoading) && <ProjectPortfolioSkeleton />}
      {Boolean(query.error) && !query.isLoading && !data && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {Boolean(projectsQuery.error) && (
        <ErrorState error={projectsQuery.error} onRetry={() => void projectsQuery.refetch()} />
      )}
      {Boolean(data) && Boolean(projectsQuery.data) && (
        <div
          className={cn(
            "space-y-7 transition-opacity duration-200",
            query.isPlaceholderData && "opacity-65",
          )}
        >
          {/* Section 1: Tổng quan tiến độ & Cơ cấu dự án */}
          <OverviewGroup
            title={t("portfolio.sections.overview")}
            icon={FolderKanban}
            tier="primary"
          >
            {/* Dự Án: Tình Trạng · Lĩnh Vực · Số Lượng Dự Án Theo Khách Hàng. Chuyển Đổi Số (chốt 10/12): Doanh Thu Theo Lĩnh Vực · Doanh Thu Theo Tỉnh · Số Lượng Dự Án Theo Tỉnh. */}
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              {isDx ? (
                <LegendDonutCard
                  title={t("portfolio.dxIndustryRevenueCard.title")}
                  titleIcon={ChartPie}
                  ariaLabel={t("portfolio.dxIndustryRevenueCard.aria")}
                  rows={dxIndustryRevenueRows}
                  center={
                    <>
                      <span className="text-foreground max-w-full text-lg leading-tight font-extrabold tracking-tight break-words tabular-nums">
                        <AnimatedNumber value={provinceTotalRevenue} format={formatTotalRevenue} />
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {t("portfolio.provinceRevenueCard.center")}
                      </span>
                    </>
                  }
                />
              ) : (
                <LegendDonutCard
                  title={t("portfolio.statusCard.title")}
                  titleIcon={Activity}
                  ariaLabel={t("portfolio.statusCard.aria")}
                  rows={statusRows}
                  center={totalCenter}
                />
              )}

              {showProvinceRevenue && (
                <LegendDonutCard
                  title={t("portfolio.provinceRevenueCard.title")}
                  titleIcon={MapPin}
                  ariaLabel={t("portfolio.provinceRevenueCard.aria")}
                  rows={provinceRevenueRows}
                  center={
                    <>
                      <span className="text-foreground max-w-full text-lg leading-tight font-extrabold tracking-tight break-words tabular-nums">
                        <AnimatedNumber value={provinceTotalRevenue} format={formatTotalRevenue} />
                      </span>
                      <span className="text-muted-foreground text-xs">
                        {t("portfolio.provinceRevenueCard.center")}
                      </span>
                    </>
                  }
                />
              )}

              {!isDx && (
                <LegendDonutCard
                  title={t("portfolio.sectorCard.title")}
                  titleIcon={ChartPie}
                  ariaLabel={t("portfolio.sectorCard.aria")}
                  rows={sectorRows}
                  center={totalCenter}
                />
              )}

              <LegendDonutCard
                className="md:col-span-2 xl:col-span-1"
                title={
                  isDx
                    ? t("portfolio.dxProvinceProjectsCard.title")
                    : t("portfolio.customerCard.title")
                }
                titleIcon={isDx ? MapPin : Building2}
                ariaLabel={
                  isDx
                    ? t("portfolio.dxProvinceProjectsCard.aria")
                    : t("portfolio.customerCard.title")
                }
                rows={isDx ? dxProvinceProjectRows : customerRows}
                center={totalCenter}
              />
            </div>
          </OverviewGroup>

          {/* Section 2: P&L danh mục dự án */}
          <OverviewGroup title={t("portfolio.sections.pnl")} icon={Coins} tier="primary">
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <SectionCard
                className="lg:col-span-5 xl:col-span-4"
                title={t("portfolio.financeCard.title")}
                titleIcon={Coins}
              >
                <div className="space-y-3">
                  {financeGroups.map((group) => (
                    <PortfolioFinanceGroup
                      key={group.currency}
                      group={group}
                      showCurrency={financeGroups.length > 1}
                    />
                  ))}
                </div>
              </SectionCard>

              <SectionCard
                className="lg:col-span-7 xl:col-span-8"
                title={t(
                  isCumulativeTrend
                    ? "portfolio.pnlCard.titleCumulative"
                    : "portfolio.pnlCard.title",
                )}
                titleIcon={ChartColumnIncreasing}
              >
                {trendNote && (isMultiCurrency || !isDx) ? (
                  <p className="text-muted-foreground py-10 text-center text-sm">{trendNote}</p>
                ) : (
                  <ComboChart
                    xAxis="month"
                    yAxis="billionVnd"
                    ariaLabel={t("portfolio.pnlCard.aria")}
                    labels={trend.map((point) => point.label)}
                    height={224}
                    bars={[
                      {
                        label: pnlLabels.revenue,
                        color: PNL_SEMANTIC_COLORS.revenue,
                        values: trend.map((point) => point.revenue),
                      },
                      {
                        label: pnlLabels.cost,
                        color: PNL_SEMANTIC_COLORS.cost,
                        values: trend.map((point) => point.cost),
                      },
                    ]}
                    lines={[
                      {
                        label: pnlLabels.profit,
                        color: PNL_SEMANTIC_COLORS.profit,
                        values: trend.map((point) => point.profit),
                      },
                    ]}
                  />
                )}
                <div className="mt-2 overflow-x-auto">
                  <p className="text-muted-foreground mx-auto flex w-fit flex-nowrap justify-center gap-x-5 text-[11px] whitespace-nowrap">
                    {(
                      [
                        ["revenue", PNL_SEMANTIC_COLORS.revenue],
                        ["cost", PNL_SEMANTIC_COLORS.cost],
                        ["profit", PNL_SEMANTIC_COLORS.profit],
                      ] as const
                    ).map(([key, color]) => (
                      <span key={key} className="inline-flex shrink-0 items-center gap-1.5">
                        <span className="size-2.5 rounded-xs" style={{ backgroundColor: color }} />
                        {/* Chú giải dùng nhãn ngắn để vừa một hàng trên điện thoại; "Lũy Kế" nằm ở tiêu đề. */}
                        {t(`portfolio.pnlCard.${key}`)}
                      </span>
                    ))}
                  </p>
                </div>
                {financial?.hasMonthlyCostSource === false && !isCumulativeTrend && !trendNote && (
                  <p className="text-muted-foreground mt-2 text-center text-xs">
                    {t("portfolio.pnlCard.noMonthlyCost")}
                  </p>
                )}
              </SectionCard>
            </div>
          </OverviewGroup>

          {/* Section 3: Danh sách dự án (bấm mở thẳng 2.2 Chi Tiết 360°) */}
          <OverviewGroup title={t("portfolio.sections.list")} icon={Layers} tier="primary">
            <SectionCard
              title={t("portfolio.list.title")}
              titleIcon={FolderKanban}
              headerRight={
                <div className="max-w-full min-w-0 overflow-x-auto">
                  <Tabs
                    value={params.featuredTab}
                    onValueChange={(value) => setFeaturedTab(value as FeaturedTabUi)}
                  >
                    <TabsList className="flex-nowrap whitespace-nowrap">
                      {featuredTabs.map((tab) => (
                        <TabsTrigger
                          key={tab.value}
                          value={tab.value}
                          disabled={tab.count === 0 && params.featuredTab !== tab.value}
                        >
                          {tab.label} ({tab.count})
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                </div>
              }
            >
              <div className={cn("transition-opacity", query.isFetching && "opacity-60")}>
                {pagedFeaturedItems.length === 0 ? (
                  <p className="text-muted-foreground py-6 text-center text-sm">
                    {t("portfolio.list.empty")}
                  </p>
                ) : (
                  <div className="space-y-6">
                    {featuredQuarterGroups.map((group) => {
                      const isCollapsed = Boolean(collapsedQuarters[group.key]);
                      const quarterLabel =
                        group.quarter !== null
                          ? t("portfolio.list.quarterLabel", {
                              quarter: toRomanQuarter(group.quarter),
                            })
                          : t("portfolio.list.noStartDateLabel");
                      const quarterCountLabel = t("portfolio.list.projectCount", {
                        count: group.items.length,
                      });

                      return (
                        <section key={group.key}>
                          <button
                            type="button"
                            aria-expanded={!isCollapsed}
                            onClick={() => toggleQuarter(group.key)}
                            className={cn(
                              "focus-visible:ring-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-r-xl border-l-[3px] px-4 py-2 text-left transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-macos)] focus-visible:ring-2 focus-visible:outline-none active:scale-[0.995]",
                              isCollapsed
                                ? "bg-muted/65 border-l-muted-foreground/45 hover:bg-muted"
                                : "bg-primary/[0.08] border-l-primary hover:bg-primary/[0.13]",
                            )}
                          >
                            <span
                              className={cn(
                                "text-sm font-bold tracking-tight transition-colors duration-200",
                                isCollapsed ? "text-muted-foreground" : "text-accent-foreground",
                              )}
                            >
                              {quarterLabel}
                            </span>
                            <span
                              className={cn(
                                "shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-semibold tabular-nums transition-colors duration-200",
                                isCollapsed
                                  ? "bg-card border-border text-muted-foreground"
                                  : "bg-card/90 border-primary/15 text-primary",
                              )}
                            >
                              {isCollapsed
                                ? `${t("portfolio.list.collapsedBadge")} · ${quarterCountLabel}`
                                : quarterCountLabel}
                            </span>
                          </button>

                          <CollapsibleContent
                            open={!isCollapsed}
                            innerClassName="space-y-3.5 pt-3.5"
                          >
                            {group.subGroups.map((subGroup) => {
                              const isSubCollapsed = Boolean(collapsedSubGroups[subGroup.key]);
                              // Gom theo Khách hàng (Dự Án và Chuyển Đổi Số): luôn có ô logo, KH chưa có logo hiện icon toà nhà.
                              const showCustomerLogo = !groupByProvince && !subGroup.isUnassigned;
                              const subLogoUrl = getCustomerLogoUrl(
                                subGroup.customerPartnerId,
                                subGroup.customerLogoFileId,
                              );
                              const subCountLabel = t("portfolio.list.projectCount", {
                                count: subGroup.items.length,
                              });

                              return (
                                <div
                                  key={subGroup.key}
                                  className={cn(
                                    "border-border/75 rounded-2xl border transition-[background-color,padding] duration-300 ease-[var(--ease-macos)]",
                                    isSubCollapsed ? "bg-muted/35 p-2" : "bg-muted/45 p-2 sm:p-3.5",
                                  )}
                                >
                                  <button
                                    type="button"
                                    aria-expanded={!isSubCollapsed}
                                    onClick={() => toggleSubGroup(subGroup.key)}
                                    className="hover:bg-muted/70 focus-visible:ring-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-1.5 py-1 text-left transition-[background-color,transform] duration-200 ease-[var(--ease-macos)] focus-visible:ring-2 focus-visible:outline-none active:scale-[0.995]"
                                  >
                                    <span className="flex min-w-0 items-center gap-2.5">
                                      {showCustomerLogo ? (
                                        <EntityLogo
                                          src={subLogoUrl}
                                          alt={subGroup.label}
                                          fallbackIcon={Building2}
                                          size="md"
                                          className="shrink-0"
                                        />
                                      ) : (
                                        <span
                                          aria-hidden
                                          className={cn(
                                            "h-3.5 w-1 shrink-0 rounded-full transition-colors duration-200",
                                            subGroup.isUnassigned || isSubCollapsed
                                              ? "bg-muted-foreground/40"
                                              : "bg-brand/80",
                                          )}
                                        />
                                      )}
                                      <span
                                        className={cn(
                                          "truncate text-[13px] font-semibold tracking-tight transition-colors duration-200",
                                          subGroup.isUnassigned || isSubCollapsed
                                            ? "text-muted-foreground"
                                            : "text-foreground",
                                        )}
                                      >
                                        {subGroup.label}
                                      </span>
                                    </span>
                                    <span className="text-muted-foreground shrink-0 text-xs font-medium tabular-nums">
                                      {isSubCollapsed
                                        ? `${t("portfolio.list.collapsedBadge")} · ${subCountLabel}`
                                        : subCountLabel}
                                    </span>
                                  </button>

                                  <CollapsibleContent open={!isSubCollapsed} innerClassName="pt-3">
                                    <div className={SUBGROUP_GRID_CLASS}>
                                      {subGroup.items.map((project) => (
                                        <PortfolioProjectCard
                                          key={project.id}
                                          project={project}
                                          hideCustomerMeta={!groupByProvince}
                                        />
                                      ))}
                                    </div>
                                  </CollapsibleContent>
                                </div>
                              );
                            })}
                          </CollapsibleContent>
                        </section>
                      );
                    })}
                  </div>
                )}

                {totalListPages > 1 && (
                  <div className="border-border mt-5 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
                    <span className="text-muted-foreground text-xs tabular-nums">
                      {t("portfolio.list.pageSummary", {
                        page: safeListPage,
                        totalPages: totalListPages,
                        total: sortedFeaturedItems.length,
                      })}
                    </span>
                    <div className="flex items-center gap-2">
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={safeListPage <= 1}
                        leftIcon={<ChevronLeft className="size-3.5" />}
                        onClick={() => setListPage(Math.max(1, safeListPage - 1))}
                      >
                        {t("portfolio.list.prevPage")}
                      </AppButton>
                      <AppButton
                        type="button"
                        variant="outline"
                        size="sm"
                        disabled={safeListPage >= totalListPages}
                        onClick={() => setListPage(Math.min(totalListPages, safeListPage + 1))}
                      >
                        {t("portfolio.list.nextPage")}
                        <ChevronRight className="size-3.5" aria-hidden />
                      </AppButton>
                    </div>
                  </div>
                )}
              </div>
            </SectionCard>
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
