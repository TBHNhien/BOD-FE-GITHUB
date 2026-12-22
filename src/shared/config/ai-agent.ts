/**
 * Định danh agent dùng chung giữa CopilotKit Runtime BFF (`/api/ai/copilotkit`)
 * và lớp React client (`CopilotKitProvider` / `useAgent` / Frontend Tools).
 */
export const BOD_AI_AGENT_ID = "bod-assistant";

/** Mã file AI tạo ra (`att_<uuid>`), tải qua `GET /api/ai/chat/files/{id}`. */
export const AI_ATTACHMENT_ID_RE = /^att_[0-9a-f-]{32,36}$/i;

export const AI_ATTACHMENT_ID_IN_TEXT_RE = /att_[0-9a-f-]{32,36}/gi;

/** Dấu file trong câu trả lời AI: `[file: report.xlsx · attachment att_<uuid>]`. */
export const AI_FILE_MARKER_RE =
  /\[file:\s*([^\]·]+?)\s*·\s*attachment\s+(att_[0-9a-f-]{32,36})\s*\]/gi;

/** Bỏ dấu file đã có thẻ `ui_file_card` trong cuộc trò chuyện, để mỗi file chỉ hiện một thẻ. */
export const withoutFileMarkers = (text: string, shownFileIds: ReadonlySet<string>) =>
  shownFileIds.size === 0
    ? text
    : text
        .replace(AI_FILE_MARKER_RE, (marker, _name: string, id: string) =>
          shownFileIds.has(id) ? "" : marker,
        )
        .trimEnd();
