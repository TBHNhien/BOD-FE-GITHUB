"use client";

import { useAgentContext } from "@copilotkit/react-core/v2";
import { ENV } from "@/shared/config/env";
import { OPENUI_CONTEXT_KEY, OPENUI_PROMPT } from "../genui/openui.library";
import { useGenUiTools } from "../genui/useGenUiTools";
import { useBackendDocumentToolRenderers } from "./AiBackendDocumentTools";
import { useRenderFileCardTool } from "./AiFileCardTool";

/** Cách viết thẻ bằng OpenUI Lang, gửi kèm mỗi lượt. Có nó thì `bod-api` thôi đưa cho AI các tool `ui_*` chỉ để hiển thị. */
const OpenUiPrompt = () => {
  useAgentContext({ description: OPENUI_CONTEXT_KEY, value: OPENUI_PROMPT });
  return null;
};

/**
 * Component không render DOM — mount bộ GenUI `ui_*` (theo Diwus), tool `ui_file_card`
 * và read-only renderers cho các backend tools vào `<CopilotKitProvider>`. Bật OpenUI thì
 * các tool `ui_*` vẫn đăng ký: thẻ của cuộc trò chuyện cũ, biểu mẫu và thẻ duyệt còn dùng chúng.
 */
export const AiFrontendToolsRegistrar = ({ agentId }: { agentId?: string }) => {
  useGenUiTools(agentId);
  useRenderFileCardTool(agentId);
  useBackendDocumentToolRenderers(agentId);
  return ENV.AI_OPENUI_ENABLED ? <OpenUiPrompt /> : null;
};
