"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslations } from "next-intl";
import { handleApiResponse } from "@/shared/api/handle-api";
import { usePermissions } from "@/shared/auth/use-permissions";
import { useConfirm } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { buildProjectColumns } from "../configs/project.columns";
import type { ProjectStatus } from "../constants/project.constants";
import { projectKeys, projectQueries } from "../queries/project.queries";
import { deleteProject, updateProjectStatus } from "../services/project.service";
import { useProjectUiStore } from "../stores/useProjectUiStore";
import type { ProjectFilterDraft, ProjectRecord } from "../types/project.type";
import { useProjectSearchParams } from "./useProjectSearchParams";

const EMPTY_DRAFT: ProjectFilterDraft = {
  status: "",
  businessUnit: "",
  domain: "",
  minValue: "",
  from: "",
  to: "",
};

export const useProjectListController = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const tProjects = useTranslations("projects");
  const tFields = useTranslations("projects.fields");
  const tStatus = useTranslations("projects.status");
  const tMeta = useTranslations("projects.listMeta");
  const { can } = usePermissions();
  const { confirmDestructive } = useConfirm();

  const { params, setParams, activeFilterCount } = useProjectSearchParams();
  const isFilterDrawerOpen = useProjectUiStore((s) => s.isFilterDrawerOpen);
  const setFilterDrawerOpen = useProjectUiStore((s) => s.setFilterDrawerOpen);

  const [draft, setDraft] = useState<ProjectFilterDraft>(EMPTY_DRAFT);

  const queryParams = useMemo(
    () => ({
      q: params.q || undefined,
      status: params.status || undefined,
      businessUnit: params.businessUnit || undefined,
      domain: params.domain || undefined,
      minValue: params.minValue > 0 ? params.minValue : undefined,
      from: params.from,
      to: params.to,
      page: params.view === "kanban" ? 1 : params.page,
      pageSize: params.view === "kanban" ? 50 : params.pageSize,
    }),
    [params],
  );

  const query = useQuery(projectQueries.list(queryParams));

  const openFilterDrawer = useCallback(() => {
    setDraft({
      status: params.status,
      businessUnit: params.businessUnit,
      domain: params.domain,
      minValue: params.minValue > 0 ? String(params.minValue) : "",
      from: params.from ?? "",
      to: params.to ?? "",
    });
    setFilterDrawerOpen(true);
  }, [params, setFilterDrawerOpen]);

  const applyFilterDraft = useCallback(() => {
    const parsedMin = Number(draft.minValue || "0");
    void setParams({
      status: draft.status,
      businessUnit: draft.businessUnit,
      domain: draft.domain,
      minValue: parsedMin > 0 ? parsedMin : 0,
      from: draft.from || null,
      to: draft.to || null,
      page: 1,
    });
  }, [draft, setParams]);

  const clearFilterDraft = useCallback(() => {
    setDraft(EMPTY_DRAFT);
    void setParams({
      status: "",
      businessUnit: "",
      domain: "",
      minValue: 0,
      from: null,
      to: null,
      page: 1,
    });
  }, [setParams]);

  const hasActiveDraft = Boolean(
    draft.status ||
    draft.businessUnit ||
    draft.domain ||
    Number(draft.minValue || "0") > 0 ||
    draft.from ||
    draft.to,
  );

  const columns = useMemo(
    () =>
      buildProjectColumns({
        tFields: (k) => tFields(k as "code"),
        tStatus: (st) => tStatus(st),
        tMeta: (key, values) => tMeta(key, values),
        canDelete: can("Project.Delete"),
        onEdit: (record) => router.push(PATHS.PROJECTS.DETAIL(record.id)),
        onDelete: (record) => {
          confirmDestructive({
            onConfirm: async () => {
              const res = await deleteProject(record.id);
              if (handleApiResponse(res, { successMessage: tProjects("deletedSuccess") })) {
                await queryClient.invalidateQueries({ queryKey: projectKeys.all });
              }
            },
          });
        },
      }),
    [can, confirmDestructive, queryClient, router, tFields, tMeta, tProjects, tStatus],
  );

  const handleQuickStatusChange = useCallback(
    async (project: ProjectRecord, nextStatus: ProjectStatus) => {
      const res = await updateProjectStatus(project.id, {
        status: nextStatus,
        progress: nextStatus === "completed" ? 100 : undefined,
      });
      if (handleApiResponse(res, { successMessage: tProjects("updatedSuccess") })) {
        await queryClient.invalidateQueries({ queryKey: projectKeys.all });
      }
    },
    [queryClient, tProjects],
  );

  return {
    params,
    setParams,
    activeFilterCount,
    query,
    items: query.data?.items ?? [],
    columns,
    canUpdate: can("Project.Update"),
    isFilterDrawerOpen,
    setFilterDrawerOpen,
    draft,
    setDraft,
    hasActiveDraft,
    openFilterDrawer,
    applyFilterDraft,
    clearFilterDraft,
    handleQuickStatusChange,
  };
};
