"use client";

import { useRequestApprovalTool } from "./AiApprovalTool";
import { useBackendDocumentToolRenderers } from "./AiBackendDocumentTools";
import { useRenderChartTool } from "./AiChartTool";
import { useRenderFileCardTool } from "./AiFileCardTool";

/**
 * Component không render DOM — chỉ mount toàn bộ Frontend Tools (GenUI)
 * và read-only renderers cho 2 backend tools (`list_documents`, `get_document_file`) vào `<CopilotKitProvider>`.
 */
export const AiFrontendToolsRegistrar = ({ agentId }: { agentId?: string }) => {
  useRenderFileCardTool(agentId);
  useRequestApprovalTool(agentId);
  useRenderChartTool(agentId);
  useBackendDocumentToolRenderers(agentId);
  return null;
};
