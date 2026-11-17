import { PROJECT_ARCHITECTURE, PROJECT_STATUS } from "../constants/project.constants";
import type { ProjectFormValues } from "../schemas/project.schema";
import type { ProjectRecord } from "../types/project.type";

export const PROJECT_FORM_DEFAULTS: ProjectFormValues = {
  code: "",
  name: "",
  businessUnit: "",
  domain: "",
  pmName: "",
  architecture: PROJECT_ARCHITECTURE.MODULAR_MONOLITH,
  techStack: "",
  objective: "",
  usage: "",
  headcount: 1,
  manMonths: 1,
  contractValue: 0,
  costBudget: 0,
  actualCost: 0,
  progress: 0,
  status: PROJECT_STATUS.ON_TRACK,
  startDate: "",
  endDate: "",
  reusableAssets: [],
  lessonsLearned: "",
};

export const toProjectFormValues = (record: ProjectRecord): ProjectFormValues => ({
  code: record.code,
  name: record.name,
  businessUnit: record.businessUnit,
  domain: record.domain,
  pmName: record.pmName,
  architecture: record.architecture,
  techStack: record.techStack,
  objective: record.objective,
  usage: record.usage,
  headcount: record.headcount,
  manMonths: record.manMonths,
  contractValue: record.contractValue,
  costBudget: record.costBudget,
  actualCost: record.actualCost,
  progress: record.progress,
  status: record.status,
  startDate: record.startDate,
  endDate: record.endDate,
  reusableAssets: record.reusableAssets,
  lessonsLearned: record.lessonsLearned,
});
