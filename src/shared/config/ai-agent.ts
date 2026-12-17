/**
 * Định danh agent dùng chung giữa CopilotKit Runtime BFF (`/api/ai/copilotkit`)
 * và lớp React client (`CopilotKitProvider` / `useAgent` / Frontend Tools).
 */
export const BOD_AI_AGENT_ID = "bod-assistant";

/** Mã file AI tạo ra (`att_<uuid>`), tải qua `GET /api/ai/chat/files/{id}`. */
export const AI_ATTACHMENT_ID_RE = /^att_[0-9a-f-]{32,36}$/i;

/** Dấu file trong câu trả lời AI: `[file: report.xlsx · attachment att_<uuid>]`. */
export const AI_FILE_MARKER_RE =
  /\[file:\s*([^\]·]+?)\s*·\s*attachment\s+(att_[0-9a-f-]{32,36})\s*\]/gi;
