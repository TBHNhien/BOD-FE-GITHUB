"use client";

import { CHART_PALETTE } from "@/shared/config/chart-palette";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, ChartPie, Network, UserMinus, Users, Wallet } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  flattenOrgNodes,
  orgChartQueries,
  orgDepartmentNodes,
  resolveOrgNodeLabel,
} from "@/features/org-chart";
import { usePermissions } from "@/shared/auth/use-permissions";
import { ErrorState, OverviewGroup, Page } from "@/shared/components";
import { OVERVIEW_ICONS } from "@/shared/config/overview-icons";
import { cn } from "@/shared/utils/cn";
import { formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import { DashboardPeriodFilter } from "../components/DashboardPeriodFilter";
import { HrDonutCard, type HrDonutRow } from "../components/hr/HrDonutCard";
import { HrOrgChartCard } from "../components/hr/HrOrgChartCard";
import { HrDashboardSkeleton } from "../components/skeletons/HrDashboardSkeleton";
import {
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "../hooks/useDashboardSearchParams";
import { hrQueries } from "../queries/hr.queries";
import type { HrDepartment, HrKpi } from "../types/hr.type";

const TENURE_COLORS = CHART_PALETTE;
/** Hiện hữu · Tuyển mới (xanh). */
const FLOW_COLORS = ["var(--chart-4)", "var(--success)"] as const;
/** Thứ tự ưu tiên các mốc thâm niên (họp BOD 16/12: cột trái = Năm, cột phải = Tháng). */
const TENURE_ORDER: readonly string[] = ["over1y", "from6to12m", "from3to6m", "under3m"];
const TENURE_MONTH_CODES: readonly string[] = ["from3to6m", "under3m"];

/** Thứ tự ưu tiên phòng ban theo họp BOD 16/12: Ban Điều Hành → Quản Lý Dự Án → Kế Toán HCNS → các khối còn lại. */
const departmentPriorityOf = (label: string): number => {
  const normalized = label.toLowerCase();
  if (
    normalized.includes("ban điều hành") ||
    normalized.includes("bđh") ||
    normalized.includes("bod") ||
    normalized.includes("board")
  ) {
    return 0;
  }
  if (
    normalized.includes("quản lý dự án") ||
    normalized.includes("qlda") ||
    normalized.includes("project management")
  ) {
    return 1;
  }
  if (
    normalized.includes("kế toán") ||
    normalized.includes("hành chính") ||
    normalized.includes("nhân sự") ||
    normalized.includes("kt-ns") ||
    normalized.includes("hcns") ||
    normalized.includes("accounting")
  ) {
    return 2;
  }
  if (normalized.includes("dự án") || normalized.includes("project")) return 3;
  if (normalized.includes("mebios") || normalized.includes("saas")) return 4;
  if (normalized.includes("chuyển đổi số") || normalized.includes("cđs")) return 5;
  return 10;
};

/** Gom phòng ban BE về 4 khối chuẩn BOD nếu khớp từ khoá; nếu tất cả đã chuẩn thì giữ nguyên. */
const buildDivisionRows = (
  departments: readonly HrDepartment[],
  labels: { project: string; saas: string; backoffice: string; bod: string },
): HrDonutRow[] => {
  const totalReal = departments.reduce((sum, d) => sum + d.headcount, 0);
  if (totalReal <= 0) return [];

  const buckets = { project: 0, saas: 0, backoffice: 0, bod: 0 };
  let matchedAny = false;

  for (const dept of departments) {
    const key = `${dept.code} ${dept.name}`.toLowerCase();
    if (key.includes("bod") || key.includes("điều hành") || key.includes("giám đốc")) {
      buckets.bod += dept.headcount;
      matchedAny = true;
    } else if (
      key.includes("hcns") ||
      key.includes("nhân sự") ||
      key.includes("kế toán") ||
      key.includes("legal") ||
      key.includes("pháp chế") ||
      key.includes("hành chính") ||
      key.includes("hr")
    ) {
      buckets.backoffice += dept.headcount;
      matchedAny = true;
    } else if (key.includes("saas") || key.includes("sản phẩm") || key.includes("product")) {
      buckets.saas += dept.headcount;
      matchedAny = true;
    } else if (
      key.includes("dự án") ||
      key.includes("project") ||
      key.includes("solution") ||
      key.includes("triển khai")
    ) {
      buckets.project += dept.headcount;
      matchedAny = true;
    } else {
      buckets.project += dept.headcount;
    }
  }

  if (!matchedAny) {
    return departments.map((d) => ({ code: d.code, label: d.name, headcount: d.headcount }));
  }

  return [
    { code: "project", label: labels.project, headcount: buckets.project },
    { code: "saas", label: labels.saas, headcount: buckets.saas },
    { code: "backoffice", label: labels.backoffice, headcount: buckets.backoffice },
    { code: "bod", label: labels.bod, headcount: buckets.bod },
  ].filter((r) => r.headcount > 0);
};

/**
 * 1.2 Nhân sự — 3 Section tiêu chuẩn theo biên bản họp BOD 03/12/2026:
 * (cập nhật họp BOD 04/12/2026: lọc Tháng/Năm mặc định tháng hiện tại)
 * 1. Cơ cấu & Phân loại: 4 biểu đồ tròn (Tổng/Mới/Nghỉ kèm chi phí bình quân — thay dải thẻ KPI,
 *    Cơ cấu phòng ban, Cơ cấu cấp độ, Cơ cấu thâm niên 4 mốc)
 * 3. Sơ đồ tổ chức: Org Chart phân nhánh theo cơ cấu kèm số lượng nhân sự
 */
export const HrView = () => {
  const t = useTranslations("overview.hr");
  const tTenure = useTranslations("overview.hr.tenures");
  const locale = useLocale();
  const { can } = usePermissions();
  const { params, setParams, setPeriod, filterParams, goToCurrent, stepPeriod, canStepNext } =
    useDashboardSearchParams({
      allowedPeriods: MONTH_YEAR_PERIOD_VALUES,
      // Họp BOD 04/12: không chọn gì thì xem tháng hiện tại.
      defaultPeriod: "month",
    });

  const query = useQuery(hrQueries.detail(filterParams));
  const data = query.data;

  const canReadOrg = can("OrgUnit.Read");
  const orgTreeQuery = useQuery({
    ...orgChartQueries.tree({ includeInactive: false }),
    enabled: canReadOrg,
  });

  const rawHeadcount = data?.kpis.find((k) => k.key === "headcount")?.value ?? 0;

  // Lấy trực tiếp field "Lương trung bình" (baseSalary) nhập ở Nhập số liệu → Nhân sự:
  // theo tháng = đúng số tháng đó, theo năm = cộng tất cả các tháng đã nhập trong năm.
  const avgCostVnd = data?.personnelCost?.averageSalaryVnd ?? null;
  const kpiOf = (key: HrKpi["key"]) => data?.kpis.find((k) => k.key === key);

  // Chart 1: tâm = quân số hiện tại (headcount, đã gồm người tuyển mới) = Hiện hữu + Tuyển mới.
  // Nghỉ việc là người đã rời đi → không cộng vào vòng, hiện riêng ở chân thẻ.
  const hiresNow = kpiOf("hires")?.value ?? 0;
  const leaversNow = kpiOf("leavers")?.value ?? 0;
  const flowRows: HrDonutRow[] = [
    {
      code: "existing",
      label: t("headcountFlow.existing"),
      // Có nhập Nhân sự hiện hữu thì dùng đúng số đó; tháng cũ chưa nhập thì lấy Quân số − Tuyển mới.
      headcount: data?.existingHeadcount ?? Math.max(0, rawHeadcount - hiresNow),
    },
    { code: "hires", label: t("headcountFlow.hires"), headcount: hiresNow },
  ];

  // Section 2: 3 Biểu đồ tròn (Cơ cấu khối · Level · Thâm niên)
  const divisionRows = buildDivisionRows(data?.departments ?? [], {
    project: t("divisions.project"),
    saas: t("divisions.saas"),
    backoffice: t("divisions.backoffice"),
    bod: t("divisions.bod"),
  });

  // Thâm niên: BE hr-overview trả → sắp theo thứ tự chuẩn (Năm bên trái, Tháng bên phải).
  const tenureRows: HrDonutRow[] = [...(data?.tenures ?? [])]
    .sort((a, b) => {
      const idxA = TENURE_ORDER.indexOf(a.code);
      const idxB = TENURE_ORDER.indexOf(b.code);
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    })
    .map((row) => ({
      ...row,
      label: tTenure(row.code),
    }));

  // Section 3: Org Chart thật; chưa có đơn vị nào thì thẻ hiện "chưa có dữ liệu".
  const orgRoots = orgTreeQuery.data ?? [];

  // Cơ cấu theo phòng ban: ưu tiên quân số nhập theo tháng (`dept:{id}`, tháng mới nhất trong kỳ);
  // kỳ chưa nhập thì lấy các phòng trên Org Chart; không có nữa thì theo phòng ban HRM.
  const orgNodeById = new Map(flattenOrgNodes(orgRoots).map((node) => [node.id, node]));
  const enteredDepartmentRows: HrDonutRow[] = (data?.departmentHeadcounts ?? [])
    .map((item) => {
      const node = orgNodeById.get(item.orgUnitId);
      return {
        code: String(item.orgUnitId),
        label: node ? resolveOrgNodeLabel(node, locale) : `#${item.orgUnitId}`,
        headcount: item.headcount,
      };
    })
    .filter((row) => row.headcount > 0);
  const orgDepartmentRows: HrDonutRow[] = orgDepartmentNodes(orgRoots)
    .map((node) => ({
      code: String(node.id),
      label: resolveOrgNodeLabel(node, locale),
      // Dùng quân số trực tiếp của từng đơn vị để không cộng trùng khi có phòng cha – phòng con (VD QLDA → Dự Án/SaaS/Chuyển Đổi Số).
      headcount: node.headcount,
    }))
    .filter((row) => row.headcount > 0);
  const fallbackStructureRows = orgDepartmentRows.length > 0 ? orgDepartmentRows : divisionRows;
  const rawStructureRows =
    enteredDepartmentRows.length > 0 ? enteredDepartmentRows : fallbackStructureRows;
  const structureRows = [...rawStructureRows].sort((a, b) => {
    const priorityDiff = departmentPriorityOf(a.label) - departmentPriorityOf(b.label);
    return priorityDiff !== 0 ? priorityDiff : b.headcount - a.headcount;
  });

  return (
    <Page
      titleIcon={OVERVIEW_ICONS.hr}
      title={t("title")}
      actions={
        <DashboardPeriodFilter
          variant="pill"
          hideLabel
          modes={MONTH_YEAR_PERIOD_VALUES}
          params={params}
          canStepNext={canStepNext}
          onPeriodChange={setPeriod}
          onStep={stepPeriod}
          onSelectMonth={(year, month) => void setParams({ year, month })}
          onSelectQuarter={(year, quarter) => void setParams({ year, quarter })}
          onSelectYear={(year) => void setParams({ year })}
          onGoCurrent={goToCurrent}
        />
      }
    >
      {query.isLoading && <HrDashboardSkeleton />}
      {!query.isLoading && Boolean(query.error) && (
        <ErrorState error={query.error} onRetry={() => void query.refetch()} />
      )}
      {!query.isLoading && !query.error && Boolean(data) && (
        <div
          className={cn(
            "space-y-7 transition-opacity duration-200",
            query.isPlaceholderData && "opacity-65",
          )}
        >
          <OverviewGroup title={t("sections.structure")} icon={ChartPie} tier="primary">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
              <HrDonutCard
                titleIcon={Users}
                title={t("headcountFlow.title")}
                subtitle=""
                centerLabel={t("structure.center")}
                ariaLabel={t("headcountFlow.aria")}
                rows={flowRows}
                palette={FLOW_COLORS}
                centerValue={rawHeadcount > 0 ? rawHeadcount : undefined}
                extraLegendItems={[
                  {
                    key: "leavers",
                    label: t("headcountFlow.leavers"),
                    icon: <UserMinus className="text-destructive size-3" />,
                    value: (
                      <span className={leaversNow > 0 ? "text-destructive" : undefined}>
                        {formatNumber(leaversNow)}
                      </span>
                    ),
                  },
                  {
                    key: "avgSalary",
                    label: t("headcountFlow.avgCostLabel"),
                    icon: <Wallet className="text-primary size-3" />,
                    value: avgCostVnd !== null ? formatVndCurrency(avgCostVnd) : "—",
                  },
                ]}
              />
              <HrDonutCard
                titleIcon={ChartPie}
                title={t("structure.title")}
                subtitle={t("structure.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("structure.aria")}
                rows={structureRows}
              />
              <HrDonutCard
                titleIcon={CalendarDays}
                title={t("tenures.title")}
                subtitle={t("tenures.subtitle")}
                centerLabel={t("structure.center")}
                ariaLabel={t("tenures.aria")}
                rows={tenureRows}
                rightColumnCodes={TENURE_MONTH_CODES}
                palette={TENURE_COLORS}
              />
            </div>
          </OverviewGroup>

          <OverviewGroup title={t("sections.orgChart")} icon={Network} tier="primary">
            <HrOrgChartCard
              roots={orgRoots}
              isLoading={canReadOrg && orgTreeQuery.isPending}
              error={canReadOrg ? orgTreeQuery.error : undefined}
              onRetry={() => void orgTreeQuery.refetch()}
            />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
