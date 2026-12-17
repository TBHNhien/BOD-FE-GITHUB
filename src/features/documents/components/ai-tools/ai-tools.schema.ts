import { z } from "zod";

/**
 * Tên chuẩn của 3 Frontend Tools (GenUI) đăng ký qua CopilotKit / AG-UI.
 * Khi FE gọi `/api/ai/copilotkit`, CopilotKit tự gửi kèm schema các tool này trong `RunAgentInput.tools[]`.
 */
export const AI_FRONTEND_TOOL_NAMES = {
  RENDER_FILE_CARD: "render_file_card",
  REQUEST_APPROVAL: "request_approval",
  RENDER_CHART: "render_chart",
} as const;

/** Tên 3 backend tools do `bod-api` thực thi & phát `TOOL_CALL_RESULT` (FE chỉ render trạng thái read-only). */
export const AI_BACKEND_TOOL_NAMES = {
  GET_CURRENT_USER: "get_current_user",
  LIST_DOCUMENTS: "list_documents",
  GET_DOCUMENT_FILE: "get_document_file",
} as const;

export const AI_DOCUMENT_SOURCES = ["company", "accounting", "project"] as const;
export type AiDocumentSource = (typeof AI_DOCUMENT_SOURCES)[number];

export const listDocumentsArgsSchema = z.object({
  source: z.string().optional(),
  search: z.string().optional(),
  folder: z.string().optional(),
  fileType: z.string().optional(),
  year: z.number().optional(),
  projectId: z.number().optional(),
  limit: z.number().optional(),
});

export type ListDocumentsArgs = z.infer<typeof listDocumentsArgsSchema>;

export const getDocumentFileArgsSchema = z.object({
  source: z.string().optional(),
  documentId: z.number().optional(),
});

export type GetDocumentFileArgs = z.infer<typeof getDocumentFileArgsSchema>;

export const AI_FILE_TYPES = ["pdf", "docx", "xlsx", "pptx", "image", "other"] as const;
export type AiFileType = (typeof AI_FILE_TYPES)[number];

export const renderFileCardSchema = z.object({
  fileName: z
    .string()
    .min(1)
    .describe("Display file name including extension, e.g. Bao-cao-Q4-2026.xlsx"),
  downloadUrl: z
    .string()
    .optional()
    .describe(
      "Optional safe HTTPS URL or relative BFF path (/api/...). Omit when using source + documentId from list_documents.",
    ),
  attachmentId: z
    .string()
    .optional()
    .describe(
      "Attachment id (att_<uuid>) of a file you generated; the UI downloads it via BOD API",
    ),
  source: z
    .enum(AI_DOCUMENT_SOURCES)
    .optional()
    .describe("BOD document source from list_documents: company, accounting, or project"),
  documentId: z
    .number()
    .int()
    .positive()
    .optional()
    .describe("BOD documentId returned by list_documents / get_document_file"),
  projectId: z
    .number()
    .int()
    .positive()
    .optional()
    .describe("Project ID from metadata.projectId when source is project"),
  fileType: z
    .enum(AI_FILE_TYPES)
    .optional()
    .describe("Document type: pdf, docx, xlsx, pptx, image, or other"),
  fileSizeBytes: z.number().nonnegative().optional().describe("File size in bytes when known"),
  summary: z
    .string()
    .optional()
    .describe("Short one-sentence description of what the file contains"),
});

export type RenderFileCardArgs = z.infer<typeof renderFileCardSchema>;

export const AI_APPROVAL_RISK_LEVELS = ["low", "medium", "high"] as const;
export type AiApprovalRiskLevel = (typeof AI_APPROVAL_RISK_LEVELS)[number];

export const requestApprovalSchema = z.object({
  title: z.string().min(1).describe("Short action title shown in the confirmation card header"),
  actionDescription: z
    .string()
    .min(1)
    .describe("Clear explanation of what will happen if the user approves"),
  targetUrl: z
    .string()
    .optional()
    .describe("Optional external URL or target endpoint involved in the action"),
  riskLevel: z
    .enum(AI_APPROVAL_RISK_LEVELS)
    .optional()
    .describe("Risk level: low, medium, or high"),
});

export type RequestApprovalArgs = z.infer<typeof requestApprovalSchema>;

export interface ApprovalToolDecision {
  approved: boolean;
  note?: string;
}

export const AI_CHART_TYPES = ["donut", "bar", "line"] as const;
export type AiChartType = (typeof AI_CHART_TYPES)[number];

export const AI_CHART_X_AXES = ["month", "year", "count", "none"] as const;
export const AI_CHART_Y_AXES = [
  "billionVnd",
  "millionVnd",
  "count",
  "people",
  "percent",
  "progress",
  "none",
] as const;

export const renderChartSchema = z.object({
  title: z.string().min(1).describe("Chart card title"),
  chartType: z
    .enum(AI_CHART_TYPES)
    .describe("Chart type: donut for share/composition, bar for comparisons, line for trends"),
  unit: z
    .string()
    .optional()
    .describe("Optional display unit suffix, e.g. 'tỷ', 'triệu', 'dự án', '%'"),
  xAxisKind: z
    .enum(AI_CHART_X_AXES)
    .optional()
    .describe("Horizontal axis unit label for bar/line charts"),
  yAxisKind: z
    .enum(AI_CHART_Y_AXES)
    .optional()
    .describe("Vertical axis unit label for bar/line charts"),
  centerValue: z
    .string()
    .optional()
    .describe("Pre-formatted main center value for donut chart computed by BE, e.g. '64,3 tỷ'"),
  centerLabel: z
    .string()
    .optional()
    .describe("Short subtitle below centerValue in donut chart, e.g. 'Tổng Doanh Thu'"),
  items: z
    .array(
      z.object({
        label: z.string().min(1),
        value: z.number(),
        formattedValue: z
          .string()
          .optional()
          .describe("Pre-formatted value text from BE, e.g. '12,4 tỷ (42%)'"),
        color: z.string().optional().describe("Optional hex color or CSS chart token"),
      }),
    )
    .optional()
    .describe("Segments for donut charts"),
  labels: z
    .array(z.string())
    .optional()
    .describe("X-axis labels for bar or line charts, e.g. ['T1', 'T2', 'T3']"),
  series: z
    .array(
      z.object({
        label: z.string().min(1),
        values: z.array(z.number().nullable()),
        color: z.string().optional().describe("Optional hex color or CSS chart token"),
        dashed: z.boolean().optional().describe("Use dashed stroke for line series"),
      }),
    )
    .optional()
    .describe("Data series for bar or line charts"),
});

export type RenderChartArgs = z.infer<typeof renderChartSchema>;

const SAFE_CSS_COLOR_RE =
  /^(#[0-9a-fA-F]{3,8}|var\(--[a-zA-Z0-9_-]+\)|oklch\([^)]+\)|rgb\([^)]+\)|hsl\([^)]+\))$/;

/** Chặn injection CSS khi agent truyền màu tuỳ chỉnh cho lát/chuỗi biểu đồ. */
export const sanitizeChartColor = (color: string | undefined, fallback: string): string => {
  const trimmed = color?.trim();
  if (!trimmed || !SAFE_CSS_COLOR_RE.test(trimmed)) return fallback;
  return trimmed;
};

/**
 * Chỉ chấp nhận đường dẫn tương đối an toàn (`/api/...`) hoặc HTTPS (và localhost khi dev),
 * chặn hoàn toàn `javascript:`, `data:`, `//evil.com`.
 */
export const isSafeToolUrl = (rawUrl: string | undefined): boolean => {
  if (!rawUrl) return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") return true;
    if (
      parsed.protocol === "http:" &&
      (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1")
    ) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
};

/** Suy đoán loại file từ phần mở rộng khi agent không truyền `fileType`. */
export const inferAiFileType = (
  fileType: AiFileType | undefined,
  fileName: string | undefined,
): AiFileType => {
  if (fileType) return fileType;
  const ext = fileName?.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (ext === "doc" || ext === "docx") return "docx";
  if (ext === "xls" || ext === "xlsx" || ext === "csv") return "xlsx";
  if (ext === "ppt" || ext === "pptx") return "pptx";
  if (["png", "jpg", "jpeg", "webp", "gif", "svg"].includes(ext)) return "image";
  return "other";
};
