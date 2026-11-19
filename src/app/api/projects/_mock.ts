import type { NextRequest } from "next/server";
import { getMockDb } from "@/app/api/_mock-db/store";
import type { MockProjectRecord, ProjectArchitecture } from "@/app/api/_mock-db/types";
import type {
  ProjectConfiguration,
  ProjectDetail,
  ProjectFinanceSnapshot,
  ProjectIndustry,
  ProjectListItem,
  ProjectPartnerLink,
  ProjectProductLink,
  ProjectProgressReport,
  ProjectStatusCounts,
} from "@/features/projects";
import {
  billionToVndString,
  subtractVndStrings,
  vndRatioPercent,
  vndStringToBillion,
} from "@/shared/utils/vnd-money";
import { projectFail, projectOk, readJson } from "./_http";

const ARCHITECTURES = [
  "modular_monolith",
  "microservices",
  "multi_tenant_saas",
  "event_driven",
  "data_platform",
  "ai_agent_platform",
] as const;

const LIFECYCLE = ["PLANNED", "IN_PROGRESS", "ON_HOLD", "ACCEPTED", "CANCELLED"] as const;
const SCHEDULE = ["NOT_ASSESSED", "ON_TRACK", "AT_RISK", "DELAYED"] as const;

type Lifecycle = (typeof LIFECYCLE)[number];
type Schedule = (typeof SCHEDULE)[number];

interface ProfilePatch {
  description: string | null;
  managerUserId: number | null;
  managerName: string | null;
  industryIds: number[];
  architectureType: string;
  technologyStack: string;
  objective: string;
  businessValue: string;
  headcount: number;
  estimatedManMonths: number;
  plannedEndDate: string | null;
  plannedAcceptanceDate: string | null;
  configuration: ProjectConfiguration;
}

interface MockExtras {
  lifecycle: Record<number, Lifecycle>;
  schedule: Record<number, Schedule>;
  progress: Record<number, number>;
  profiles: Record<number, ProfilePatch>;
  finances: Record<number, ProjectFinanceSnapshot[]>;
  reports: Record<number, ProjectProgressReport[]>;
  products: Record<number, ProjectProductLink[]>;
  partners: Record<number, ProjectPartnerLink[]>;
  nextFinanceId: number;
  nextReportId: number;
}

const globalBag = globalThis as unknown as { __projectMockExtras?: MockExtras };

const extras = (): MockExtras => {
  if (!globalBag.__projectMockExtras) {
    globalBag.__projectMockExtras = {
      lifecycle: {},
      schedule: {},
      progress: {},
      profiles: {},
      finances: {},
      reports: {},
      products: {},
      partners: {},
      nextFinanceId: 1,
      nextReportId: 1,
    };
  }
  return globalBag.__projectMockExtras;
};

const numericId = (id: string): number => Number(id.replace(/\D/g, "")) || 0;

const mockId = (id: number): string => `prj-${String(id).padStart(2, "0")}`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const asArchitecture = (value: string): ProjectArchitecture =>
  (ARCHITECTURES as readonly string[]).includes(value)
    ? (value as ProjectArchitecture)
    : "modular_monolith";

const lifecycleFromLegacy = (status: MockProjectRecord["status"]): Lifecycle =>
  status === "completed" ? "ACCEPTED" : "IN_PROGRESS";

const scheduleFromLegacy = (status: MockProjectRecord["status"]): Schedule =>
  status === "watching" ? "AT_RISK" : "ON_TRACK";

const legacyFromLifecycle = (status: Lifecycle): MockProjectRecord["status"] => {
  if (status === "ACCEPTED") return "completed";
  if (status === "ON_HOLD" || status === "CANCELLED") return "watching";
  return "on_track";
};

const industryCatalog = (projects: MockProjectRecord[]): ProjectIndustry[] => {
  const names = [...new Set(projects.map((item) => item.domain))].sort((a, b) =>
    a.localeCompare(b, "vi"),
  );
  return names.map((name, index) => ({ id: index + 1, code: `IND-${index + 1}`, name }));
};

const managerCatalog = (projects: MockProjectRecord[]) => {
  const names = [...new Set(projects.map((item) => item.pmName))].sort((a, b) =>
    a.localeCompare(b, "vi"),
  );
  return names.map((name, index) => ({ id: index + 1, name }));
};

const derivedFinance = (record: MockProjectRecord) => {
  const contractRevenue = billionToVndString(record.contractValue);
  const budgetCost = billionToVndString(record.costBudget);
  const actualCostCumulative = billionToVndString(record.actualCost);
  return {
    contractRevenue,
    budgetCost,
    actualCostCumulative,
    plannedPnL: subtractVndStrings(contractRevenue, budgetCost),
    forecastPnL: null,
    budgetUsagePercent: vndRatioPercent(actualCostCumulative, budgetCost),
    currency: "VND",
    recordedAt: record.updatedAt,
  };
};

const toListItem = (record: MockProjectRecord, projects: MockProjectRecord[]): ProjectListItem => {
  const id = numericId(record.id);
  const bag = extras();
  const patch = bag.profiles[id];
  const industries = industryCatalog(projects);
  const managers = managerCatalog(projects);
  const linked = patch
    ? industries.filter((industry) => patch.industryIds.includes(industry.id))
    : industries.filter((industry) => industry.name === record.domain);
  const manager = patch
    ? managers.find((item) => item.id === patch.managerUserId)
    : managers.find((item) => item.name === record.pmName);
  const snapshots = bag.finances[id] ?? [];
  const latest = snapshots.length > 0 ? snapshots[snapshots.length - 1] : null;

  return {
    id,
    code: record.code,
    name: record.name,
    description: patch?.description ?? null,
    managerUserId: patch ? patch.managerUserId : (manager?.id ?? null),
    managerName: patch ? patch.managerName : record.pmName,
    industries: linked,
    architectureType: patch?.architectureType ?? record.architecture,
    technologyStack: patch?.technologyStack ?? record.techStack,
    headcount: patch?.headcount ?? record.headcount,
    estimatedManMonths: patch?.estimatedManMonths ?? record.manMonths,
    status: bag.lifecycle[id] ?? lifecycleFromLegacy(record.status),
    scheduleStatus: bag.schedule[id] ?? scheduleFromLegacy(record.status),
    progressPercent: bag.progress[id] ?? record.progress,
    startDate: record.startDate,
    plannedEndDate: patch?.plannedEndDate ?? record.endDate,
    plannedAcceptanceDate: patch?.plannedAcceptanceDate ?? record.endDate,
    actualEndDate: null,
    createdAt: record.startDate,
    updatedAt: record.updatedAt,
    latestFinance: latest
      ? {
          contractRevenue: latest.contractRevenue,
          budgetCost: latest.budgetCost,
          actualCostCumulative: latest.actualCostCumulative,
          plannedPnL: latest.plannedPnL,
          forecastPnL: latest.forecastPnL,
          budgetUsagePercent: latest.budgetUsagePercent,
          currency: latest.currency,
          recordedAt: latest.recordedAt,
        }
      : derivedFinance(record),
  };
};

const toDetail = (record: MockProjectRecord, projects: MockProjectRecord[]): ProjectDetail => {
  const item = toListItem(record, projects);
  const patch = extras().profiles[item.id];
  return {
    ...item,
    objective: patch?.objective ?? record.objective,
    businessValue: patch?.businessValue ?? record.usage,
    configuration: patch?.configuration ?? {
      progressMethod: "MANUAL",
      delayWarningDays: 7,
      notificationEnabled: true,
    },
    products: extras().products[item.id] ?? [],
    partners: extras().partners[item.id] ?? [],
  };
};

const findRecord = (idParam: string): MockProjectRecord | undefined => {
  const id = Number(idParam);
  return getMockDb().projects.find((item) => numericId(item.id) === id);
};

const pageOf = <T>(items: T[], request: NextRequest) => {
  const page = Math.max(1, Number(request.nextUrl.searchParams.get("page") ?? "1") || 1);
  const pageSize = Math.min(
    100,
    Math.max(1, Number(request.nextUrl.searchParams.get("pageSize") ?? "10") || 10),
  );
  const start = (page - 1) * pageSize;
  return {
    items: items.slice(start, start + pageSize),
    page,
    pageSize,
    total: items.length,
  };
};

const filteredItems = (request: NextRequest, includeStatus: boolean): ProjectListItem[] => {
  const projects = getMockDb().projects;
  const sp = request.nextUrl.searchParams;
  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const status = sp.get("status");
  const schedule = sp.get("scheduleStatus");
  const managerId = sp.get("managerUserId");
  const industryId = sp.get("industryId");
  const from = sp.get("fromDate");
  const to = sp.get("toDate");
  const minRevenue = vndStringToBillion(sp.get("minContractRevenue"));
  const maxRevenue = vndStringToBillion(sp.get("maxContractRevenue"));

  return projects
    .map((record) => toListItem(record, projects))
    .filter((item) => {
      if (q) {
        const haystack = `${item.code} ${item.name} ${item.managerName ?? ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (includeStatus && status && item.status !== status) return false;
      if (schedule && item.scheduleStatus !== schedule) return false;
      if (managerId && item.managerUserId !== Number(managerId)) return false;
      if (industryId && !item.industries.some((industry) => industry.id === Number(industryId))) {
        return false;
      }
      if (from && item.startDate < from) return false;
      if (to && item.startDate > to) return false;
      if (minRevenue !== null || maxRevenue !== null) {
        const revenue = vndStringToBillion(item.latestFinance?.contractRevenue);
        if (revenue === null) return false;
        if (minRevenue !== null && revenue < minRevenue) return false;
        if (maxRevenue !== null && revenue > maxRevenue) return false;
      }
      return true;
    })
    .sort((a, b) => (b.updatedAt ?? "").localeCompare(a.updatedAt ?? "") || a.id - b.id);
};

const stringField = (body: Record<string, unknown>, key: string): string =>
  typeof body[key] === "string" ? body[key].trim() : "";

const applyProfile = (record: MockProjectRecord, body: Record<string, unknown>) => {
  const projects = getMockDb().projects;
  const industries = industryCatalog(projects);
  const managers = managerCatalog(projects);
  const industryIds = Array.isArray(body.industryIds)
    ? body.industryIds.filter((id): id is number => typeof id === "number")
    : [];
  const managerUserId = typeof body.managerUserId === "number" ? body.managerUserId : null;
  const manager = managers.find((item) => item.id === managerUserId);
  const configuration = isRecord(body.configuration) ? body.configuration : {};
  const patch: ProfilePatch = {
    description: typeof body.description === "string" ? body.description : null,
    managerUserId,
    managerName: manager?.name ?? null,
    industryIds,
    architectureType: stringField(body, "architectureType"),
    technologyStack: stringField(body, "technologyStack"),
    objective: stringField(body, "objective"),
    businessValue: stringField(body, "businessValue"),
    headcount: typeof body.headcount === "number" ? body.headcount : record.headcount,
    estimatedManMonths:
      typeof body.estimatedManMonths === "number" ? body.estimatedManMonths : record.manMonths,
    plannedEndDate: typeof body.plannedEndDate === "string" ? body.plannedEndDate : null,
    plannedAcceptanceDate:
      typeof body.plannedAcceptanceDate === "string" ? body.plannedAcceptanceDate : null,
    configuration: {
      progressMethod:
        typeof configuration.progressMethod === "string" ? configuration.progressMethod : "MANUAL",
      delayWarningDays:
        typeof configuration.delayWarningDays === "number" ? configuration.delayWarningDays : 7,
      notificationEnabled: configuration.notificationEnabled !== false,
    },
  };
  extras().profiles[numericId(record.id)] = patch;
  record.name = stringField(body, "name") || record.name;
  record.code = stringField(body, "code") || record.code;
  record.techStack = patch.technologyStack;
  record.objective = patch.objective;
  record.usage = patch.businessValue;
  record.headcount = patch.headcount;
  record.manMonths = patch.estimatedManMonths;
  record.startDate = stringField(body, "startDate") || record.startDate;
  record.endDate = patch.plannedAcceptanceDate || patch.plannedEndDate || record.endDate;
  record.architecture = asArchitecture(patch.architectureType);
  record.pmName = patch.managerName || record.pmName;
  const industry = industries.find((item) => item.id === industryIds[0]);
  if (industry) record.domain = industry.name;
  record.updatedAt = new Date().toISOString().slice(0, 10);
};

export const mockListProjects = (request: NextRequest) =>
  projectOk(pageOf(filteredItems(request, true), request));

export const mockStatusCounts = (request: NextRequest) => {
  const items = filteredItems(request, false);
  const counts: ProjectStatusCounts = {
    planned: 0,
    inProgress: 0,
    onHold: 0,
    accepted: 0,
    cancelled: 0,
  };
  for (const item of items) {
    if (item.status === "PLANNED") counts.planned += 1;
    if (item.status === "IN_PROGRESS") counts.inProgress += 1;
    if (item.status === "ON_HOLD") counts.onHold += 1;
    if (item.status === "ACCEPTED") counts.accepted += 1;
    if (item.status === "CANCELLED") counts.cancelled += 1;
  }
  return projectOk(counts);
};

export const mockLookups = () => {
  const projects = getMockDb().projects;
  return projectOk({
    industries: industryCatalog(projects),
    managers: managerCatalog(projects),
    projectStatuses: [...LIFECYCLE],
    scheduleStatuses: [...SCHEDULE],
  });
};

export const mockGetProject = (id: string) => {
  const record = findRecord(id);
  if (!record) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  return projectOk(toDetail(record, getMockDb().projects));
};

export const mockCreateProject = async (request: NextRequest) => {
  const body = await readJson(request);
  if (!isRecord(body)) return projectFail(400, "Dữ liệu không hợp lệ.");
  const code = stringField(body, "code");
  const name = stringField(body, "name");
  if (!code || !name) return projectFail(400, "Mã và tên dự án là bắt buộc.");
  const db = getMockDb();
  if (db.projects.some((item) => item.code.toLowerCase() === code.toLowerCase())) {
    return projectFail(409, "Mã dự án đã tồn tại.", [
      { field: "code", message: "Mã dự án đã tồn tại." },
    ]);
  }
  const next = db.projects.reduce((max, item) => Math.max(max, numericId(item.id)), 0) + 1;
  const created: MockProjectRecord = {
    id: mockId(next),
    code,
    name,
    domain: "Đa ngành B2B",
    pmName: "Chưa phân công",
    architecture: "modular_monolith",
    techStack: "",
    objective: "",
    usage: "",
    headcount: 0,
    manMonths: 0,
    contractValue: 0,
    costBudget: 0,
    actualCost: 0,
    progress: 0,
    status: "on_track",
    startDate: stringField(body, "startDate"),
    endDate: stringField(body, "startDate"),
    updatedAt: new Date().toISOString().slice(0, 10),
  };
  db.projects.unshift(created);
  extras().lifecycle[next] = "PLANNED";
  extras().schedule[next] = "NOT_ASSESSED";
  extras().progress[next] = 0;
  applyProfile(created, body);
  return projectOk(null, "Khởi tạo dự án thành công!");
};

export const mockUpdateProject = async (id: string, request: NextRequest) => {
  const record = findRecord(id);
  if (!record) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const body = await readJson(request);
  if (!isRecord(body)) return projectFail(400, "Dữ liệu không hợp lệ.");
  const code = stringField(body, "code");
  const duplicated = getMockDb().projects.some(
    (item) => item.id !== record.id && item.code.toLowerCase() === code.toLowerCase(),
  );
  if (duplicated) {
    return projectFail(409, "Mã dự án đã tồn tại.", [
      { field: "code", message: "Mã dự án đã tồn tại." },
    ]);
  }
  applyProfile(record, body);
  return projectOk(null, "Cập nhật thông tin dự án thành công!");
};

export const mockDeleteProject = (id: string) => {
  const db = getMockDb();
  const index = db.projects.findIndex((item) => numericId(item.id) === Number(id));
  if (index < 0) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  db.projects.splice(index, 1);
  return projectOk(null, "Đã xoá dự án khỏi danh mục.");
};

export const mockPatchStatus = async (id: string, request: NextRequest) => {
  const record = findRecord(id);
  if (!record) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const body = await readJson(request);
  const status = isRecord(body) && typeof body.status === "string" ? body.status : "";
  if (!(LIFECYCLE as readonly string[]).includes(status)) {
    return projectFail(400, "Trạng thái vòng đời không hợp lệ.");
  }
  const lifecycle = status as Lifecycle;
  extras().lifecycle[numericId(record.id)] = lifecycle;
  record.status = legacyFromLifecycle(lifecycle);
  record.updatedAt = new Date().toISOString().slice(0, 10);
  return projectOk(null, "Cập nhật trạng thái dự án thành công!");
};

export const mockListFinances = (id: string, request: NextRequest) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const items = [...(extras().finances[Number(id)] ?? [])].reverse();
  return projectOk(pageOf(items, request));
};

export const mockLatestFinance = (id: string) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const items = extras().finances[Number(id)] ?? [];
  return projectOk(items.length > 0 ? items[items.length - 1] : null);
};

export const mockCreateFinance = async (id: string, request: NextRequest) => {
  const record = findRecord(id);
  if (!record) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const body = await readJson(request);
  if (!isRecord(body)) return projectFail(400, "Dữ liệu không hợp lệ.");
  const contractRevenue = stringField(body, "contractRevenue");
  const budgetCost = stringField(body, "budgetCost");
  const actualCostCumulative = stringField(body, "actualCostCumulative");
  const bag = extras();
  const snapshot: ProjectFinanceSnapshot = {
    id: bag.nextFinanceId,
    projectId: numericId(record.id),
    contractRevenue,
    budgetCost,
    actualCostCumulative,
    plannedPnL: subtractVndStrings(contractRevenue, budgetCost),
    forecastPnL: typeof body.forecastPnL === "string" ? body.forecastPnL : null,
    budgetUsagePercent: vndRatioPercent(actualCostCumulative, budgetCost),
    currency:
      typeof body.currency === "string" && body.currency.trim()
        ? body.currency.trim().toUpperCase()
        : "VND",
    notes: typeof body.notes === "string" && body.notes.trim() ? body.notes.trim() : null,
    createdByUserId: null,
    createdByName: "Local",
    recordedAt: new Date().toISOString(),
  };
  bag.nextFinanceId += 1;
  bag.finances[snapshot.projectId] = [...(bag.finances[snapshot.projectId] ?? []), snapshot];
  return projectOk(snapshot, "Đã ghi nhận bản chụp tài chính.");
};

export const mockListProgress = (id: string, request: NextRequest) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const items = [...(extras().reports[Number(id)] ?? [])].reverse();
  return projectOk(pageOf(items, request));
};

export const mockCreateProgress = async (id: string, request: NextRequest) => {
  const record = findRecord(id);
  if (!record) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  const body = await readJson(request);
  if (!isRecord(body)) return projectFail(400, "Dữ liệu không hợp lệ.");
  const scheduleStatus = typeof body.scheduleStatus === "string" ? body.scheduleStatus : "";
  if (!(SCHEDULE as readonly string[]).includes(scheduleStatus)) {
    return projectFail(400, "Trạng thái tiến độ không hợp lệ.");
  }
  const bag = extras();
  const projectId = numericId(record.id);
  const report: ProjectProgressReport = {
    id: bag.nextReportId,
    projectId,
    progressPercent: typeof body.progressPercent === "number" ? body.progressPercent : 0,
    scheduleStatus: scheduleStatus as Schedule,
    summary: stringField(body, "summary"),
    blockers:
      typeof body.blockers === "string" && body.blockers.trim() ? body.blockers.trim() : null,
    updatedByUserId: null,
    updatedByName: "Local",
    recordedAt: new Date().toISOString(),
  };
  bag.nextReportId += 1;
  bag.reports[projectId] = [...(bag.reports[projectId] ?? []), report];
  bag.progress[projectId] = report.progressPercent;
  bag.schedule[projectId] = report.scheduleStatus;
  record.progress = report.progressPercent;
  return projectOk(report, "Đã ghi nhận báo cáo tiến độ.");
};

const readLinkItems = (body: unknown, idKey: "productId" | "partnerId") => {
  if (!isRecord(body) || !Array.isArray(body.items)) return [];
  return body.items.flatMap((item) => {
    if (
      !isRecord(item) ||
      typeof item[idKey] !== "number" ||
      typeof item.relationType !== "string"
    ) {
      return [];
    }
    const notes = typeof item.notes === "string" && item.notes.trim() ? item.notes.trim() : null;
    return [{ id: item[idKey] as number, relationType: item.relationType, notes }];
  });
};

export const mockGetProducts = (id: string) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  return projectOk(extras().products[Number(id)] ?? []);
};

export const mockPutProducts = async (id: string, request: NextRequest) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  extras().products[Number(id)] = readLinkItems(await readJson(request), "productId").map(
    (item) => ({
      productId: item.id,
      productCode: `PRD-${item.id}`,
      productName: `Sản phẩm ${item.id}`,
      relationType: item.relationType,
    }),
  );
  return projectOk(null, "Đã cập nhật sản phẩm liên kết.");
};

export const mockGetPartners = (id: string) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  return projectOk(extras().partners[Number(id)] ?? []);
};

export const mockPutPartners = async (id: string, request: NextRequest) => {
  if (!findRecord(id)) return projectFail(404, "Dự án không tồn tại hoặc đã bị xoá.");
  extras().partners[Number(id)] = readLinkItems(await readJson(request), "partnerId").map(
    (item) => ({
      partnerId: item.id,
      partnerCode: `PAR-${item.id}`,
      partnerName: `Đối tác ${item.id}`,
      relationType: item.relationType,
      notes: item.notes,
    }),
  );
  return projectOk(null, "Đã cập nhật đối tác liên kết.");
};
