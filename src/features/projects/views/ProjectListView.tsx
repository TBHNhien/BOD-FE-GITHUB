"use client";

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
  SettingsSectionPage,
  toast,
  ViewModeToggle,
  type ListViewMode,
} from "@/shared/components";
import { ProjectCardList } from "../components/ProjectCardList";
import { ProjectFilterFields } from "../components/ProjectFilterFields";
import { ProjectKanbanBoard } from "../components/ProjectKanbanBoard";
import { ProjectStatusReasonDrawer } from "../components/ProjectStatusReasonDrawer";
import {
  ProjectCardGridSkeleton,
  ProjectKanbanSkeleton,
} from "../components/skeletons/ProjectListSkeleton";
import { useProjectScope } from "../context/project-scope";
import { useProjectListController } from "../hooks/useProjectListController";
import type { ProjectListItem } from "../types/project.type";

export const ProjectListView = () => {
  const router = useRouter();
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");
  const { isDx, paths } = useProjectScope();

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
    pendingStatusChange,
    confirmPendingStatusChange,
    cancelPendingStatusChange,
  } = useProjectListController();

  const openDetail = (project: ProjectListItem) => router.push(paths.DETAIL(project.id));

  return (
    <SettingsSectionPage
      subtitle={isDx ? tProjects("dx.subtitle") : tProjects("subtitle")}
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
              onClick={() => router.push(paths.CREATE)}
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
            params.view === "kanban" ? <ProjectKanbanSkeleton /> : <ProjectCardGridSkeleton />
          }
          emptyAction={
            <Can policy="Project.Create">
              <AppButton
                leftIcon={<Plus className="size-4" />}
                onClick={() => router.push(paths.CREATE)}
              >
                {tProjects("createButton")}
              </AppButton>
            </Can>
          }
          toolbar={
            <FilterToolbar
              searchValue={params.q}
              searchPlaceholder={tProjects("searchPlaceholder")}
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

      <ProjectStatusReasonDrawer
        project={pendingStatusChange?.project ?? null}
        nextStatus={pendingStatusChange?.nextStatus ?? null}
        onClose={cancelPendingStatusChange}
        onConfirm={confirmPendingStatusChange}
      />
    </SettingsSectionPage>
  );
};
