import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getExecutiveExtra } from "../services/executive.service";

export const executiveExtraQuery = () =>
  queryOptions({
    queryKey: ["dashboard", "executive-extra"] as const,
    queryFn: async ({ signal }) => unwrapApiResult(await getExecutiveExtra({ signal })),
  });
