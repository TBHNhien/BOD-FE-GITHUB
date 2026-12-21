"use client";

import { useGenUiTools } from "../genui/useGenUiTools";
import { useBackendDocumentToolRenderers } from "./AiBackendDocumentTools";
import { useRenderFileCardTool } from "./AiFileCardTool";

/**
 * Component không render DOM — mount bộ GenUI `ui_*` (theo Diwus), tool `render_file_card`
 * và read-only renderers cho các backend tools vào `<CopilotKitProvider>`.
 */
export const AiFrontendToolsRegistrar = ({ agentId }: { agentId?: string }) => {
  useGenUiTools(agentId);
  useRenderFileCardTool(agentId);
  useBackendDocumentToolRenderers(agentId);
  return null;
};
