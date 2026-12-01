"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  DataPagination,
  FilterDrawer,
  FilterToolbar,
  KanbanSkeleton,
  RecordPreviewSheet,
  SettingsSectionPage,
  StatusBadge,
  TableSkeleton,
  toast,
  ViewModeToggle,
  type ListViewMode,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import {
  formatBillionVnd,
  formatDecimal,
  formatSignedBillionVnd,
} from "@/shared/utils/format.utils";
import { ProjectCardList } from "../components/ProjectCardList";
import { ProjectFilterFields } from "../components/ProjectFilterFields";
import { ProjectKanbanBoard } from "../components/ProjectKanbanBoard";
import { SCHEDULE_TONE } from "../configs/project.columns";
import { useProjectListController } from "../hooks/useProjectListController";
import type { ProjectListItem } from "../types/project.type";
import { EM_DASH, industryLabel, readProjectFigures } from "../utils/project.metrics";

export const ProjectListView = () => {
  const router = useRouter();
  const tProjects = useTranslations("projects");
  const tFields = useTranslations("projects.fields");
  const tStatus = useTranslations("projects.status");
  const tSchedule = useTranslations("projects.schedule");
  const tMeta = useTranslations("projects.listMeta");
  const tCommon = useTranslations("common");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    kanbanFilters,
    moving,
    statusCounts,
    kanbanLoading,
    kanbanError,
    kanbanEmpty,
    refetchKanban,
    canUpdate,
    canDelete,
    requestDelete,
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleQuickStatusChange,
  } = useProjectListController();

  const [previewRecord, setPreviewRecord] = useState<ProjectListItem | null>(null);

  const openDetail = (project: ProjectListItem) => router.push(PATHS.PROJECTS.DETAIL(project.id));

  return (
    <SettingsSectionPage
      subtitle={tProjects("subtitle")}
      actions={
        <>
          <Can policy="Project.Export">
            <AppButton
              variant="outline"
              leftIcon={<Download className="size-4" />}
              onClick={() => toast.info(tCommon("exportPreparing"))}
            >
              {tCommon("exportExcel")}
            </AppButton>
          </Can>
          <Can policy="Project.Create">
            <AppButton
              leftIcon={<Plus className="size-4" />}
              onClick={() => router.push(PATHS.PROJECTS.CREATE)}
            >
              {tProjects("createButton")}
            </AppButton>
          </Can>
        </>
      }
    >
      <div className="space-y-4">
        <DataListView
          loading={params.view === "kanban" ? kanbanLoading : query.isLoading}
          error={params.view === "kanban" ? kanbanError : query.error}
          isEmpty={params.view === "kanban" ? kanbanEmpty : items.length === 0}
          onRetry={() => void (params.view === "kanban" ? refetchKanban() : query.refetch())}
          loadingFallback={
            params.view === "kanban" ? <KanbanSkeleton /> : <TableSkeleton rows={6} />
          }
          emptyAction={
            <Can policy="Project.Create">
              <AppButton
                leftIcon={<Plus className="size-4" />}
                onClick={() => router.push(PATHS.PROJECTS.CREATE)}
              >
                {tProjects("createButton")}
              </AppButton>
            </Can>
          }
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              onSearchChange={(q) => void setParams({ q, page: 1 })}
              activeFilterCount={activeFilterCount}
              onOpenFilter={openFilterDrawer}
              actions={
                <ViewModeToggle
                  value={params.view as ListViewMode}
                  onChange={(view) => void setParams({ view, page: 1 })}
                />
              }
            />
          }
          pagination={
            params.view === "table" ? (
              <DataPagination
                page={params.page}
                pageSize={params.pageSize}
                total={query.data?.total ?? 0}
                onPageChange={(page) => void setParams({ page })}
                onPageSizeChange={(pageSize) => void setParams({ pageSize, page: 1 })}
              />
            ) : undefined
          }
        >
          {params.view === "table" ? (
            <ProjectCardList
              items={items}
              canUpdate={canUpdate}
              canDelete={canDelete}
              onPreview={setPreviewRecord}
              onOpenDetail={openDetail}
              onDelete={requestDelete}
            />
          ) : (
            <ProjectKanbanBoard
              filters={kanbanFilters}
              counts={statusCounts}
              moving={moving}
              canUpdate={canUpdate}
              onOpenDetail={openDetail}
              onQuickStatusChange={(project, nextStatus) =>
                void handleQuickStatusChange(project, nextStatus)
              }
            />
          )}
        </DataListView>
      </div>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={hasActiveDraft}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <ProjectFilterFields values={draft} onChange={setDraft} />
      </FilterDrawer>

      <RecordPreviewSheet
        record={previewRecord}
        onClose={() => setPreviewRecord(null)}
        getView={(project) => {
          const figures = readProjectFigures(project);
          return {
            title: project.name,
            badge: (
              <>
                <StatusBadge tone={SCHEDULE_TONE[project.scheduleStatus]}>
                  {tSchedule(project.scheduleStatus)}
                </StatusBadge>
                <span className="text-muted-foreground text-xs">{tStatus(project.status)}</span>
              </>
            ),
            fields: [
              { label: tFields("industries"), value: industryLabel(project.industries) },
              { label: tFields("pmShort"), value: project.managerName || EM_DASH },
              { label: tFields("progressCost"), value: `${project.progressPercent}%` },
              {
                label: tFields("revenueShort"),
                value:
                  figures.revenueBillion === null
                    ? EM_DASH
                    : [
                        formatBillionVnd(figures.revenueBillion),
                        figures.plannedPnlBillion === null
                          ? null
                          : tMeta("pnl", {
                              value: formatSignedBillionVnd(figures.plannedPnlBillion),
                            }),
                      ]
                        .filter(Boolean)
                        .join(" · "),
              },
              {
                label: tFields("resources"),
                value: `${tMeta("headcount", { value: project.headcount })} · ${tMeta("manMonths", { value: formatDecimal(project.estimatedManMonths) })}`,
              },
              {
                label: tFields("timelineShort"),
                value: tMeta("duration", { value: formatDecimal(figures.durationMonths) }),
              },
            ],
          };
        }}
        footer={(project) => (
          <AppButton type="button" size="lg" onClick={() => openDetail(project)}>
            {canUpdate ? tCommon("edit") : tCommon("view")}
          </AppButton>
        )}
      />
    </SettingsSectionPage>
  );
};
