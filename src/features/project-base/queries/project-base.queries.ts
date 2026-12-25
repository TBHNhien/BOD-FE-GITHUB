import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getProjectDashboard } from "../services/project-base.service";
import type { ProjectDashboardFilter } from "../types/project-dashboard.type";

export const pbKeys = {
  all: ["project-base"] as const,
  dashboard: (params: ProjectDashboardFilter) => [...pbKeys.all, "dashboard", params] as const,
};

export const pbQueries = {
  dashboard: (params: ProjectDashboardFilter = {}) =>
    queryOptions({
      queryKey: pbKeys.dashboard(params),
      meta: { refreshOnDxProvinceChange: params.isDigitalTransformation === true },
      queryFn: async ({ signal }) => unwrapApiResult(await getProjectDashboard(params, { signal })),
      // Giữ dữ liệu cũ khi đổi tab lọc trạng thái / bộ lọc để không bị flash skeleton toàn trang.
      placeholderData: keepPreviousData,
    }),
};
