import type { ProjectArchitecture, ProjectStatus } from "../constants/project.constants";

/** Đơn vị tiền: tỷ VNĐ. */
export interface ProjectRecord {
  id: string;
  code: string;
  name: string;
  domain: string;
  pmName: string;
  architecture: ProjectArchitecture;
  techStack: string;
  objective: string;
  usage: string;
  headcount: number;
  manMonths: number;
  contractValue: number;
  costBudget: number;
  actualCost: number;
  progress: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  updatedAt: string;
}

export interface ProjectFilterParams {
  q?: string;
  status?: string;
  domain?: string;
  minValue?: number;
  from?: string;
  to?: string;
  page?: number;
  pageSize?: number;
}

export interface ProjectFilterDraft {
  status: string;
  domain: string;
  minValue: string;
  from: string;
  to: string;
}
