"use client";

import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Coins,
  FileSignature,
  FolderKanban,
  Layers,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DashboardPeriodFilter,
  MONTH_YEAR_PERIOD_VALUES,
  useDashboardSearchParams,
} from "@/features/dashboard";
import {
  projectQueries,
  type ProjectListItem,
  type ProjectOverviewQuery,
  useProjectScope,
} from "@/features/projects";
import { usePermissions } from "@/shared/auth/use-permissions";
import {
  AppButton,
  EmptyState,
  ErrorState,
  FilterPillSelect,
  OverviewGroup,
  Page,
} from "@/shared/components";
import {
  CustomerSection,
  Project360Section,
  ProjectContractSection,
  ProjectFinanceSection,
  ProjectWarnings,
} from "../components/ProjectDetailSections";
import { ProjectDetailSkeleton } from "../components/skeletons/ProjectDetailSkeleton";

const EMPTY_PROJECTS: readonly ProjectListItem[] = [];

/** Ngày cuối tháng `yyyy-MM-dd` — lọc Tháng = chốt số tới cuối tháng đó (BE tự chặn không vượt hôm nay). */
const monthEnd = (year: number, month: number) =>
  `${year}-${String(month).padStart(2, "0")}-${String(new Date(year, month, 0).getDate()).padStart(2, "0")}`;

/**
 * 2.2 Chi tiết dự án (Project 360°) — dữ liệu thật từ BE `GET /api/projects/{id}/overview?year&asOfDate`
 * (contract FE_PROJECT_DETAIL_360_CONTRACT 07/12/2026). 4 khối theo biên bản BOD 16/12:
 * Project 360° · Customer 360° · Finance 360° · Contract 360. Không hiện mã dự án, không gắn phần MebiOS.
 * Đường dẫn mặc định ở sidebar (không phải id số) mở dự án đầu tiên trong danh sách.
 */
export const ProjectDetailView = ({ id }: { id: string }) => {
  const router = useRouter();
  const t = useTranslations("projectBase.detail");
  const { can } = usePermissions();
  const { isDx, isDigitalTransformation, basePaths } = useProjectScope();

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

  const listQuery = useQuery({
    ...projectQueries.list({ page: 1, pageSize: 50, isDigitalTransformation }),
    enabled: canReadAll,
  });
  const projects = listQuery.data?.items ?? EMPTY_PROJECTS;
  const isNumericId = /^\d+$/.test(id);
  const firstId = projects[0] ? String(projects[0].id) : null;
  const projectId = isNumericId ? id : firstId;

  const overviewParams: ProjectOverviewQuery =
    periodParams.period === "month" && periodParams.month
      ? { year: periodParams.year, asOfDate: monthEnd(periodParams.year, periodParams.month) }
      : { year: periodParams.year };

  const overviewQuery = useQuery({
    ...projectQueries.overview(projectId ?? "", overviewParams),
    enabled: Boolean(projectId) && canReadOne,
  });
  const overview = overviewQuery.data;

  // Tên lĩnh vực của khách hàng: BE chỉ trả industryId → tra danh mục lookups (cần Project.ReadAll).
  const industryId = overview?.customer?.industryId ?? null;
  const lookupsQuery = useQuery({
    ...projectQueries.lookups({ isDigitalTransformation }),
    // Chuyển đổi số không có lĩnh vực nên không cần tra danh mục.
    enabled: canReadAll && !isDx && industryId !== null,
  });
  const industryName =
    lookupsQuery.data?.industries.find((ind) => ind.id === industryId)?.name ?? null;
  // Lĩnh vực của DỰ ÁN lấy từ danh sách dự án; chưa có thì dùng lĩnh vực của khách hàng.
  const projectIndustryName =
    projects.find((p) => String(p.id) === projectId)?.industries[0]?.name ?? industryName;

  const switcherOptions = useMemo(
    () => projects.map((p) => ({ value: String(p.id), label: p.name })),
    [projects],
  );
  const activeIndex = switcherOptions.findIndex((opt) => opt.value === projectId);
  const goSibling = (offset: number) => {
    const target = switcherOptions[activeIndex + offset];
    if (target) router.push(basePaths.DETAIL(target.value));
  };

  const waitingForList = !isNumericId && canReadAll && listQuery.isLoading;
  const isLoading = waitingForList || (Boolean(projectId) && overviewQuery.isLoading);
  const error = overviewQuery.error ?? (!isNumericId ? listQuery.error : null);

  return (
    <Page
      titleIcon={FolderKanban}
      title={isDx ? t("dxTitle") : t("title")}
      breadcrumb={[
        { label: t("backToPortfolio"), href: basePaths.PORTFOLIO },
        { label: overview?.project.name ?? t("pick") },
      ]}
      actions={
        <div className="flex flex-wrap items-center gap-2">
          {switcherOptions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <FilterPillSelect
                icon={Layers}
                label={t("pick")}
                value={projectId ?? ""}
                options={switcherOptions}
                onChange={(next) => router.push(basePaths.DETAIL(next))}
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
      {isLoading && <ProjectDetailSkeleton />}
      {!isLoading && Boolean(error) && (
        <ErrorState
          error={error}
          onRetry={() => {
            void listQuery.refetch();
            void overviewQuery.refetch();
          }}
        />
      )}
      {!isLoading && !error && !projectId && (
        <EmptyState icon={FolderKanban} description={t("empty")} />
      )}
      {!isLoading && !error && Boolean(overview) && (
        <div className="space-y-7">
          <ProjectWarnings overview={overview!} />

          <OverviewGroup title={t("sections.project360")} icon={FolderKanban} tier="primary">
            <Project360Section overview={overview!} industryName={projectIndustryName} />
          </OverviewGroup>

          <OverviewGroup title={t("sections.customer360")} icon={Building2} tier="primary">
            <CustomerSection overview={overview!} industryName={industryName} />
          </OverviewGroup>

          <OverviewGroup title={t("sections.finance360")} icon={Coins} tier="primary">
            <ProjectFinanceSection overview={overview!} />
          </OverviewGroup>

          <OverviewGroup title={t("sections.contract360")} icon={FileSignature} tier="primary">
            <ProjectContractSection overview={overview!} />
          </OverviewGroup>
        </div>
      )}
    </Page>
  );
};
