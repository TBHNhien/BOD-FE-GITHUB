"use client";

import { createContext, useContext, type ReactNode } from "react";
import { PATHS } from "@/shared/config/paths";

/**
 * Hai mục dùng chung một bộ màn hình Project (FE_STATE_DIGITAL_TRANSFORMATION_API_CONTRACT):
 * - `project`: mục Dự án, chỉ các Project có khách hàng chính KHÔNG phải khách hàng Chuyển Đổi Số (`isDigitalTransformation=false`).
 * - `digitalTransformation`: mục Chuyển Đổi Số Nhà Nước (`isDigitalTransformation=true`).
 * Nhóm do cờ của khách hàng chính quyết định, nên cả hai mục dùng cùng form, API và quyền `Project.*`.
 */
export type ProjectScope = "project" | "digitalTransformation";

interface ProjectScopeValue {
  scope: ProjectScope;
  isDx: boolean;
  /** Giá trị `isDigitalTransformation` gửi cho list / dashboard / status-counts / lookups. */
  isDigitalTransformation: boolean;
  /** Màn quản lý (Cấu hình hệ thống). */
  paths: {
    ROOT: string;
    CREATE: string;
    DETAIL: (id: string | number) => string;
  };
  /** Dashboard Tổng quan / Chi tiết 360° của phân hệ (Dự án = `/project-base`, Chuyển đổi số = `/gov-dx`). */
  basePaths: {
    PORTFOLIO: string;
    DETAIL: (id: string | number) => string;
  };
}

const build = (scope: ProjectScope): ProjectScopeValue => ({
  scope,
  isDx: scope === "digitalTransformation",
  isDigitalTransformation: scope === "digitalTransformation",
  paths: scope === "digitalTransformation" ? PATHS.DX_PROJECTS : PATHS.PROJECTS,
  basePaths:
    scope === "digitalTransformation"
      ? { PORTFOLIO: PATHS.GOV_DX.PORTFOLIO, DETAIL: PATHS.GOV_DX.DETAIL }
      : {
          PORTFOLIO: PATHS.PROJECT_BASE.PORTFOLIO,
          DETAIL: (id) => PATHS.PROJECT_BASE.DETAIL(String(id)),
        },
});

const VALUES: Record<ProjectScope, ProjectScopeValue> = {
  project: build("project"),
  digitalTransformation: build("digitalTransformation"),
};

const ProjectScopeContext = createContext<ProjectScopeValue>(VALUES.project);

export const ProjectScopeProvider = ({
  scope,
  children,
}: {
  scope: ProjectScope;
  children: ReactNode;
}) => <ProjectScopeContext.Provider value={VALUES[scope]}>{children}</ProjectScopeContext.Provider>;

export const useProjectScope = (): ProjectScopeValue => useContext(ProjectScopeContext);
