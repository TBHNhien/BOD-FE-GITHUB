import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getOperationsExtra } from "../services/operations.service";

export const operationsExtraQuery = () =>
  queryOptions({
    queryKey: ["dashboard", "operations-extra"] as const,
    queryFn: async ({ signal }) => unwrapApiResult(await getOperationsExtra({ signal })),
  });
