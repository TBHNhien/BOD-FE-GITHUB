import type { ProjectListItem } from "@/features/projects";
import type { ProjectDashboardFeaturedProject } from "../types/project-dashboard.type";

export type PortfolioProject = Omit<ProjectDashboardFeaturedProject, "recognizedRevenue"> & {
  receivedAmountCumulative: number | null;
};

const amount = (value: string | number | null | undefined): number | null => {
  if (value === null || value === undefined || value === "") return null;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

export const toPortfolioProject = (project: ProjectListItem): PortfolioProject => ({
  id: project.id,
  code: project.code,
  name: project.name,
  status: project.status,
  scheduleStatus: project.scheduleStatus,
  customerPartnerId: project.customerPartnerId ?? project.customer?.id ?? null,
  customerName: project.customer?.name ?? null,
  logoFileId: project.logoFileId,
  customerLogoFileId: project.customerLogoFileId,
  managerUserId: project.managerUserId,
  managerName: project.managerName,
  managerSalutation: project.managerSalutation,
  primaryIndustryName: project.industries[0]?.name ?? null,
  industries: project.industries,
  startDate: project.startDate,
  plannedEndDate: project.plannedEndDate,
  actualEndDate: project.actualEndDate,
  progressPercent: project.progressPercent,
  contractValue: amount(project.contract?.contractValue ?? project.latestFinance?.contractRevenue),
  receivedAmountCumulative: amount(project.latestFinance?.receivedAmountCumulative),
  totalCost: amount(project.latestFinance?.actualCostCumulative),
  profit: amount(project.latestFinance?.actualPnL),
  profitMarginPercent: amount(project.latestFinance?.profitMarginPercent),
  currency: project.contract?.currency ?? project.latestFinance?.currency ?? "VND",
});
