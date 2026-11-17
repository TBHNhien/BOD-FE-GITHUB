import { ApiRouters } from "@/shared/api/api-routes";
import { callApi } from "@/shared/api/handle-api";
import type { RequestOptions } from "@/shared/types/api.type";
import type { AiAgentFilterParams, AiAgentItem } from "../types/ai-agent.type";

export const getAiAgents = (params: AiAgentFilterParams, options?: RequestOptions) =>
  callApi<AiAgentItem[]>(ApiRouters.AI_AGENTS.ROOT, params, "get", options);
