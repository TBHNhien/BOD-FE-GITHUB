"use client";

import { useRouter } from "next/navigation";
import { Download, Plus } from "lucide-react";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import {
  AppButton,
  DataListView,
  DataPagination,
  DataTable,
  FilterDrawer,
  FilterToolbar,
  KanbanSkeleton,
  Page,
  TableSkeleton,
  toast,
  ViewModeToggle,
  type ListViewMode,
} from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { ProjectFilterFields } from "../components/ProjectFilterFields";
import { ProjectKanbanBoard } from "../components/ProjectKanbanBoard";
import { useProjectListController } from "../hooks/useProjectListController";

export const ProjectListView = () => {
  const router = useRouter();
  const tProjects = useTranslations("projects");
  const tCommon = useTranslations("common");

  const {
    params,
    setParams,
    activeFilterCount,
    query,
    items,
    columns,
    canUpdate,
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

  return (
    <Page
      title={tProjects("title")}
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
      <DataListView
        loading={query.isLoading}
        error={query.error}
        isEmpty={items.length === 0}
        onRetry={() => void query.refetch()}
        loadingFallback={params.view === "kanban" ? <KanbanSkeleton /> : <TableSkeleton rows={6} />}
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
          <DataTable
            data={items}
            columns={columns}
            getRowId={(row) => row.id}
            onRowClick={(row) => router.push(PATHS.PROJECTS.DETAIL(row.id))}
          />
        ) : (
          <ProjectKanbanBoard
            items={items}
            canUpdate={canUpdate}
            onOpenDetail={(project) => router.push(PATHS.PROJECTS.DETAIL(project.id))}
            onQuickStatusChange={(project, nextStatus) =>
              void handleQuickStatusChange(project, nextStatus)
            }
          />
        )}
      </DataListView>

      <FilterDrawer
        open={isFilterDrawerOpen}
        onOpenChange={setFilterDrawerOpen}
        hasActiveDraft={hasActiveDraft}
        onClear={clearFilterDraft}
        onApply={applyFilterDraft}
      >
        <ProjectFilterFields layout="stacked" values={draft} onChange={setDraft} />
      </FilterDrawer>
    </Page>
  );
};
