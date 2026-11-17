import type { ProjectStatus } from "../constants/project.constants";

export interface ProjectRecord {
  id: string;
  code: string;
  name: string;
  businessUnit: string;
  domain: string;
  pmName: string;
  contractValue: number;
  costBudget: number;
  manMonths: number;
  progress: number;
  status: ProjectStatus;
  startDate: string;
  endDate: string;
  techStack: string;
  description: string;
  updatedAt: string;
}

export interface ProjectFilterParams {
  q?: string;
  status?: string;
  businessUnit?: string;
  domain?: string;
  minValue?: number;
  from?: string;
  to?: string;
  page?: number;
  pageSize?: number;
}

export interface ProjectFilterDraft {
  status: string;
  businessUnit: string;
  domain: string;
  minValue: string;
  from: string;
  to: string;
}
