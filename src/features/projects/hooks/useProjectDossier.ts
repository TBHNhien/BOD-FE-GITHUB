"use client";

import { useCallback } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { usePermissions } from "@/shared/auth/use-permissions";
import { projectKeys } from "../queries/project.queries";

export interface ProjectDossierPermissions {
  canUpdate: boolean;
  canConfirm: boolean;
  canCorrect: boolean;
  canFinanceUpdate: boolean;
}

export const useProjectDossierPermissions = (): ProjectDossierPermissions => {
  const { can } = usePermissions();
  return {
    canUpdate: can("Project.Update"),
    canConfirm: can("Project.DocumentConfirm"),
    canCorrect: can("Project.DocumentCorrect"),
    canFinanceUpdate: can("Project.FinanceUpdate"),
  };
};

export const useProjectDossierRefresh = (projectId: string) => {
  const queryClient = useQueryClient();
  return useCallback(
    () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId) }),
        queryClient.invalidateQueries({ queryKey: projectKeys.lists() }),
      ]),
    [projectId, queryClient],
  );
};
