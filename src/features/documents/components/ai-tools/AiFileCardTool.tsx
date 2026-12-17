"use client";

import { ToolCallStatus, useFrontendTool } from "@copilotkit/react-core/v2";
import {
  Download,
  ExternalLink,
  File,
  FileImage,
  FileSpreadsheet,
  FileText,
  Presentation,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { AppButton, Skeleton, StatusBadge, type StatusTone } from "@/shared/components";
import { AI_ATTACHMENT_ID_RE } from "@/shared/config/ai-agent";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatFileSize } from "@/shared/utils/download.utils";
import {
  AI_FRONTEND_TOOL_NAMES,
  inferAiFileType,
  isSafeToolUrl,
  renderFileCardSchema,
  type AiFileType,
  type RenderFileCardArgs,
} from "./ai-tools.schema";

const FILE_TYPE_META: Record<
  AiFileType,
  { label: string; tone: StatusTone; icon: typeof FileText; iconBg: string }
> = {
  pdf: {
    label: "PDF",
    tone: "danger",
    icon: FileText,
    iconBg: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300",
  },
  docx: {
    label: "Word",
    tone: "info",
    icon: FileText,
    iconBg: "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300",
  },
  xlsx: {
    label: "Excel",
    tone: "success",
    icon: FileSpreadsheet,
    iconBg: "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300",
  },
  pptx: {
    label: "PowerPoint",
    tone: "warning",
    icon: Presentation,
    iconBg: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
  },
  image: {
    label: "Image",
    tone: "info",
    icon: FileImage,
    iconBg: "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300",
  },
  other: {
    label: "File",
    tone: "neutral",
    icon: File,
    iconBg: "bg-muted text-muted-foreground",
  },
};

interface ResolvedFileTarget {
  url: string;
  isDirectFile: boolean;
}

/**
 * Ưu tiên `downloadUrl` an toàn do AI cung cấp; nếu AI trả `source` + `documentId` từ `list_documents`
 * thì tự ánh xạ về route BFF tải tài liệu BOD tương ứng (`company` / `accounting` / `project`).
 */
export const resolveBodFileCardTarget = (
  args: Partial<RenderFileCardArgs>,
): ResolvedFileTarget | null => {
  const attachmentId = args.attachmentId?.trim() ?? "";
  if (AI_ATTACHMENT_ID_RE.test(attachmentId)) {
    return { url: ApiRouters.AI_CHAT.FILE(attachmentId), isDirectFile: true };
  }
  if (isSafeToolUrl(args.downloadUrl)) {
    return { url: args.downloadUrl!.trim(), isDirectFile: true };
  }
  if (args.source === "company" && typeof args.documentId === "number" && args.documentId > 0) {
    return { url: ApiRouters.DOCUMENTS.FILE(args.documentId), isDirectFile: true };
  }
  if (args.source === "accounting" && typeof args.documentId === "number" && args.documentId > 0) {
    return { url: ApiRouters.ACCOUNTING_DOCUMENTS.FILE(args.documentId), isDirectFile: true };
  }
  if (args.source === "project" && typeof args.projectId === "number" && args.projectId > 0) {
    return { url: PATHS.PROJECTS.DETAIL(args.projectId), isDirectFile: false };
  }
  return null;
};

interface AiFileCardProps {
  args: Partial<RenderFileCardArgs>;
  status: ToolCallStatus;
}

export const AiFileCard = ({ args, status }: AiFileCardProps) => {
  const t = useTranslations("documents.ai.tools.fileCard");

  if (status === ToolCallStatus.InProgress && !args.fileName) {
    return (
      <div className="border-border bg-card my-2 flex items-center gap-3 rounded-2xl border p-3.5 shadow-2xs">
        <Skeleton className="size-10 shrink-0 rounded-xl" />
        <div className="min-w-0 flex-1 space-y-2">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-3 w-32" />
        </div>
        <Skeleton className="h-8 w-24 rounded-full" />
      </div>
    );
  }

  const resolvedType = inferAiFileType(args.fileType, args.fileName);
  const meta = FILE_TYPE_META[resolvedType];
  const Icon = meta.icon;
  const target = resolveBodFileCardTarget(args);
  const safeUrl = target?.url ?? null;
  const isDirectFile = target?.isDirectFile ?? false;
  const canPreview = Boolean(
    safeUrl && (!isDirectFile || resolvedType === "pdf" || resolvedType === "image"),
  );
  const formattedSize =
    typeof args.fileSizeBytes === "number" && args.fileSizeBytes > 0
      ? formatFileSize(args.fileSizeBytes)
      : null;

  const openFile = (asDownload: boolean) => {
    if (!safeUrl) return;
    if (asDownload && isDirectFile) {
      const link = document.createElement("a");
      link.href = safeUrl;
      if (args.fileName) link.download = args.fileName;
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      link.remove();
      return;
    }
    window.open(safeUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="border-border bg-card hover:border-primary/35 my-2 rounded-2xl border p-3.5 shadow-2xs transition-colors">
      <div className="flex flex-wrap items-start gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl",
            meta.iconBg,
          )}
        >
          <Icon className="size-5" aria-hidden />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-foreground truncate text-sm font-semibold">
              {args.fileName ?? t("preparing")}
            </p>
            <StatusBadge tone={meta.tone} className="px-2 py-0 text-[11px]">
              {meta.label}
            </StatusBadge>
            {formattedSize && (
              <span className="text-muted-foreground text-xs tabular-nums">{formattedSize}</span>
            )}
          </div>
          {args.summary && (
            <p className="text-muted-foreground text-xs leading-relaxed">{args.summary}</p>
          )}
          {!safeUrl && status !== ToolCallStatus.InProgress && (
            <p className="text-destructive text-xs">{t("invalidUrl")}</p>
          )}
        </div>

        {safeUrl && (
          <div className="flex shrink-0 items-center gap-1.5">
            {canPreview && (
              <AppButton
                type="button"
                variant={isDirectFile ? "outline" : "default"}
                size="sm"
                leftIcon={<ExternalLink className="size-3.5" />}
                onClick={() => openFile(false)}
              >
                {isDirectFile ? t("preview") : t("openProject")}
              </AppButton>
            )}
            {isDirectFile && (
              <AppButton
                type="button"
                variant="default"
                size="sm"
                leftIcon={<Download className="size-3.5" />}
                onClick={() => openFile(true)}
              >
                {t("download")}
              </AppButton>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/**
 * Đăng ký Frontend Tool `render_file_card` với CopilotKit.
 * Hỗ trợ cả file mới xuất (`downloadUrl`) lẫn tài liệu nội bộ BOD (`source` + `documentId` từ `list_documents`).
 */
export const useRenderFileCardTool = (agentId?: string) => {
  useFrontendTool(
    {
      name: AI_FRONTEND_TOOL_NAMES.RENDER_FILE_CARD,
      agentId,
      description:
        "Display an interactive download and preview card in the chat whenever you generate, export, or cite a downloadable file (PDF, Word, Excel, PowerPoint, or image). Provide attachmentId (att_<uuid>) for a file you generated, or source + documentId returned by list_documents, or downloadUrl.",
      parameters: renderFileCardSchema,
      followUp: false,
      handler: async (args) => {
        const target = resolveBodFileCardTarget(args);
        return {
          displayed: true,
          fileName: args.fileName,
          safeUrl: Boolean(target),
        };
      },
      render: ({ args, status }) => <AiFileCard args={args} status={status} />,
    },
    [agentId],
  );
};
