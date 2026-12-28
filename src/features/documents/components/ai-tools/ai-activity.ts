import type { Message, ToolMessage } from "@copilotkit/react-core/v2";
import type viMessages from "@/messages/vi.json";
import type { AI_BACKEND_TOOL_NAMES } from "./ai-tools.schema";

type AiMessages = (typeof viMessages)["documents"]["ai"];
type RunningKey = `tools.backend.${keyof AiMessages["tools"]["backend"]}`;
type ReviewingKey = `work.reviewing.${keyof AiMessages["work"]["reviewing"]}`;
type WorkKey = `work.${Exclude<keyof AiMessages["work"], "reviewing">}`;

/** Việc AI đang làm: khoá trong `documents.ai` và giá trị điền vào câu. */
export interface AiActivity {
  key: RunningKey | ReviewingKey | WorkKey | "tools.fileCard.preparing";
  values?: Record<string, string | number>;
  /** Chỉ có khi đang viết chữ: số ký tự đã viết, để biết AI còn viết tiếp hay đã dừng tay. */
  writtenLength?: number;
}

interface ToolActivity {
  running: RunningKey;
  /** Công cụ xong rất nhanh, phần lâu là AI đọc kết quả: câu này hiện trong lúc đó. */
  reviewing?: ReviewingKey;
  /** Giá trị câu `reviewing` cần lấy từ kết quả. */
  needs?: "count" | "name";
}

type BackendToolName = (typeof AI_BACKEND_TOOL_NAMES)[keyof typeof AI_BACKEND_TOOL_NAMES];

/** Thêm công cụ backend mà thiếu câu ở đây thì typecheck báo lỗi. */
const BACKEND_ACTIVITIES: Record<BackendToolName, ToolActivity> = {
  get_current_user: { running: "tools.backend.readingUser" },
  list_documents: {
    running: "tools.backend.searchingDocuments",
    reviewing: "work.reviewing.documents",
    needs: "count",
  },
  get_document_file: {
    running: "tools.backend.readingDocument",
    reviewing: "work.reviewing.document",
    needs: "name",
  },
  list_templates: {
    running: "tools.backend.searchingTemplates",
    reviewing: "work.reviewing.templates",
    needs: "count",
  },
  get_template: {
    running: "tools.backend.readingTemplate",
    reviewing: "work.reviewing.template",
    needs: "name",
  },
  list_images: {
    running: "tools.backend.searchingImages",
    reviewing: "work.reviewing.images",
    needs: "count",
  },
  get_image: {
    running: "tools.backend.readingImage",
    reviewing: "work.reviewing.image",
    needs: "name",
  },
  create_cover: { running: "tools.backend.creatingCover", reviewing: "work.reviewing.cover" },
  get_revenue: { running: "tools.backend.readingRevenue", reviewing: "work.reviewing.revenue" },
  search_users: {
    running: "tools.backend.searchingUsers",
    reviewing: "work.reviewing.users",
    needs: "count",
  },
  search_customers: {
    running: "tools.backend.searchingCustomers",
    reviewing: "work.reviewing.customers",
    needs: "count",
  },
  get_customer_profile: {
    running: "tools.backend.readingCustomer",
    reviewing: "work.reviewing.customer",
    needs: "name",
  },
  get_solution_catalog: {
    running: "tools.backend.readingCatalog",
    reviewing: "work.reviewing.catalog",
  },
  search_knowledge: {
    running: "tools.backend.searchingKnowledge",
    reviewing: "work.reviewing.knowledge",
    needs: "count",
  },
};

const WORKING: AiActivity = { key: "work.working" };
/** Khối ```openui đã mở mà chưa có dấu đóng: AI đang viết mã của thẻ. */
const OPEN_CARD_RE = /```openui(?:-lang)?[ \t]*\r?\n(?![\s\S]*\n```)/;
/** `deliveryMode` khi AI mở được tệp nhưng không có nội dung để đọc. */
const UNREAD_MODES: readonly unknown[] = ["too_large", "no_text", "error"];

const isBackendTool = (name: string): name is BackendToolName =>
  Object.hasOwn(BACKEND_ACTIVITIES, name);

/** Đối số đang viết dở chưa phải JSON hợp lệ: coi như chưa có gì. */
const parseRecord = (raw: unknown): Record<string, unknown> => {
  if (typeof raw !== "string") return {};
  try {
    const value: unknown = JSON.parse(raw);
    return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
  } catch {
    return {};
  }
};

const textOf = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const sizeOf = (value: unknown) => (Array.isArray(value) ? value.length : 0);

const runningActivity = (name: string, args: string): AiActivity => {
  if (isBackendTool(name)) {
    const query = name === "list_documents" ? textOf(parseRecord(args).search) : "";
    return query
      ? { key: "tools.backend.searchingWithQuery", values: { query } }
      : { key: BACKEND_ACTIVITIES[name].running };
  }
  if (name === "ui_file_card") return { key: "tools.fileCard.preparing" };
  if (name === "ui_form") return { key: "work.preparingForm" };
  if (name === "ui_confirm") return { key: "work.preparingConfirm" };
  return name.startsWith("ui_") ? { key: "work.drawingCard" } : WORKING;
};

const reviewingActivity = (name: string, content: unknown): AiActivity => {
  const result = parseRecord(content);
  if (name === "ui_confirm") return result.approved === true ? { key: "work.approved" } : WORKING;
  if (name === "ui_form") return result.values ? { key: "work.readingForm" } : WORKING;
  if (!isBackendTool(name) || result.error || UNREAD_MODES.includes(result.deliveryMode)) {
    return WORKING;
  }

  const { running, reviewing, needs } = BACKEND_ACTIVITIES[name];
  if (!reviewing) return WORKING;
  if (needs === "count") {
    const count =
      typeof result.totalReturned === "number"
        ? result.totalReturned
        : sizeOf(result.customers) + sizeOf(result.leads);
    return count > 0 ? { key: reviewing, values: { count } } : WORKING;
  }
  if (needs === "name") {
    const label = textOf(result.fileName) || textOf(result.companyName) || textOf(result.name);
    return label ? { key: reviewing, values: { name: label } } : { key: running };
  }
  return { key: reviewing };
};

/** Câu cho dòng xử lý, suy ra từ bước mới nhất của câu trả lời đang chạy. */
export const getAiActivity = (
  messages: readonly Message[],
  toolMessages: ReadonlyMap<string, ToolMessage>,
): AiActivity => {
  const current = messages.findLast((message) => message.role === "assistant");
  if (current?.role !== "assistant") return WORKING;

  // `bod-api` chạy lần lượt các công cụ của một bước: cái đầu tiên chưa có kết quả là cái đang chạy.
  const calls = current.toolCalls ?? [];
  const call = calls.find(({ id }) => !toolMessages.has(id)) ?? calls.at(-1);
  if (call) {
    const { name, arguments: args } = call.function;
    const toolMessage = toolMessages.get(call.id);
    return toolMessage ? reviewingActivity(name, toolMessage.content) : runningActivity(name, args);
  }

  const text = current.content ?? "";
  if (!text) return WORKING;
  return {
    key: OPEN_CARD_RE.test(text) ? "work.drawingCard" : "work.writing",
    writtenLength: text.length,
  };
};
