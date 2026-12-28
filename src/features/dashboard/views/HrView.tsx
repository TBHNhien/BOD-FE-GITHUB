"use client";

import { CHART_OTHER_COLOR, CHART_PALETTE } from "@/shared/config/chart-palette";
import { useQuery } from "@tanstack/react-query";
import { CalendarDays, ChartPie, Network, UserMinus, UserPlus, Users, Wallet } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  isCeoUnit,
  type OrgChartNode,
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
import type { HrKpi } from "../types/hr.type";

const TENURE_COLORS = CHART_PALETTE;
/** Employee, Non-employee, Chưa phân loại (xám). */
const HEADCOUNT_COLORS = [CHART_PALETTE[0], CHART_PALETTE[1], CHART_OTHER_COLOR];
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

  // Lấy trực tiếp field "Lương trung bình" (baseSalary) nhập ở Nhập số liệu → Nhân sự:
  // theo tháng = đúng số tháng đó, theo năm = cộng tất cả các tháng đã nhập trong năm.
  const avgCostVnd = data?.personnelCost?.averageSalaryVnd ?? null;
  const kpiOf = (key: HrKpi["key"]) => data?.kpis.find((k) => k.key === key);

  // Quy mô hiện hữu = Employee + Non-employee + Chưa phân loại (chưa nhập Nhân viên chính thức); tuyển/nghỉ chỉ là số phụ của kỳ.
  const hiresNow = kpiOf("hires")?.value ?? 0;
  const leaversNow = kpiOf("leavers")?.value ?? 0;
  const flowRows: HrDonutRow[] = [
    {
      code: "employee",
      label: t("headcountFlow.employee"),
      headcount: data?.employeeCount ?? 0,
    },
    {
      code: "nonEmployee",
      label: t("headcountFlow.nonEmployee"),
      headcount: data?.nonEmployeeCount ?? 0,
    },
    ...(data && data.unclassifiedCount > 0
      ? [
          {
            code: "unclassified",
            label: t("headcountFlow.unclassified"),
            headcount: data.unclassifiedCount,
          },
        ]
      : []),
  ];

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

  // Vòng Phòng Ban và Sơ đồ tổ chức dùng chung quân số nhập tay theo tháng (`dept:{id}`, tháng mới nhất
  // của từng đơn vị tính đến cuối kỳ); đơn vị chưa nhập = 0, không lấy số lưu trên Org Chart hay HRM.
  const enteredHeadcounts = new Map(
    (data?.departmentHeadcounts ?? []).map((item) => [item.orgUnitId, item.headcount]),
  );
  const withEnteredHeadcount = (node: OrgChartNode): OrgChartNode => ({
    ...node,
    headcount: enteredHeadcounts.get(node.id) ?? 0,
    children: node.children.map(withEnteredHeadcount),
  });
  const orgRoots = (orgTreeQuery.data ?? []).map(withEnteredHeadcount);

  // Không có quyền xem Org Chart thì vẫn vẽ được vòng theo mã đơn vị đã nhập.
  const rawStructureRows: HrDonutRow[] =
    orgRoots.length > 0
      ? orgDepartmentNodes(orgRoots)
          .filter((node) => !isCeoUnit(node))
          .map((node) => ({
            code: String(node.id),
            label: resolveOrgNodeLabel(node, locale),
            headcount: node.headcount,
          }))
      : [...enteredHeadcounts].map(([id, headcount]) => ({
          code: String(id),
          label: `#${id}`,
          headcount,
        }));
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
                centerLabel={t("headcountFlow.existing")}
                ariaLabel={t("headcountFlow.aria")}
                rows={flowRows}
                centerValue={data?.existingHeadcount}
                palette={HEADCOUNT_COLORS}
                extraLegendItems={[
                  {
                    key: "hires",
                    label: t("headcountFlow.hires"),
                    icon: <UserPlus className="text-success size-3" />,
                    value: formatNumber(hiresNow),
                  },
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
                    value: formatVndCurrency(avgCostVnd),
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
