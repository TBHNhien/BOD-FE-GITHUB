import { queryOptions } from "@tanstack/react-query";
import { unwrapApiResult } from "@/shared/api/handle-api";
import { getAiAgents } from "../services/ai-agent.service";
import type { AiAgentFilterParams } from "../types/ai-agent.type";

export const aiAgentKeys = {
  all: ["ai-agents"] as const,
  lists: () => [...aiAgentKeys.all, "list"] as const,
  list: (params: AiAgentFilterParams) => [...aiAgentKeys.lists(), params] as const,
};

export const aiAgentQueries = {
  list: (params: AiAgentFilterParams) =>
    queryOptions({
      queryKey: aiAgentKeys.list(params),
      queryFn: async ({ signal }) => unwrapApiResult(await getAiAgents(params, { signal })),
    }),
};
