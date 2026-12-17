"use client";

import { useRenderTool } from "@copilotkit/react-core/v2";
import {
  AlertCircle,
  ExternalLink,
  FileCheck2,
  FileSearch,
  Loader2,
  UserCheck,
} from "lucide-react";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { ApiRouters } from "@/shared/api/api-routes";
import { AppButton, StatusBadge } from "@/shared/components";
import { formatFileSize } from "@/shared/utils/download.utils";
import {
  AI_BACKEND_TOOL_NAMES,
  getDocumentFileArgsSchema,
  listDocumentsArgsSchema,
  type GetDocumentFileArgs,
  type ListDocumentsArgs,
} from "./ai-tools.schema";

interface ListedDocumentSummary {
  source?: string;
  documentId?: number;
  title?: string;
  fileName?: string;
  fileType?: string;
  sizeBytes?: number;
}

interface ListDocumentsResult {
  totalReturned?: number;
  documents?: ListedDocumentSummary[];
  error?: string;
}

interface GetDocumentFileResult {
  source?: string;
  documentId?: number;
  fileName?: string;
  sizeBytes?: number;
  truncated?: boolean;
  error?: string;
}

const safeParseJson = <T,>(raw: string | undefined): T | null => {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
};

const resolveBackendDocUrl = (source: string | undefined, documentId: number | undefined) => {
  if (!documentId || documentId <= 0) return null;
  if (source === "company") return ApiRouters.DOCUMENTS.FILE(documentId);
  if (source === "accounting") return ApiRouters.ACCOUNTING_DOCUMENTS.FILE(documentId);
  return null;
};

const ListDocumentsStatusCard = ({
  status,
  parameters,
  result,
}: {
  status: "inProgress" | "executing" | "complete";
  parameters: Partial<ListDocumentsArgs>;
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");

  if (status !== "complete") {
    return (
      <div className="border-border/80 bg-muted/40 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <Loader2 className="text-primary size-3.5 animate-spin" aria-hidden />
        <span className="text-muted-foreground">
          {parameters.search
            ? t("searchingWithQuery", { query: parameters.search })
            : t("searchingDocuments")}
        </span>
      </div>
    );
  }

  const parsed = safeParseJson<ListDocumentsResult>(result);
  if (parsed?.error) {
    return (
      <div className="border-destructive/30 bg-destructive/5 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <AlertCircle className="text-destructive size-3.5 shrink-0" aria-hidden />
        <span className="text-destructive">{parsed.error}</span>
      </div>
    );
  }

  const count = parsed?.totalReturned ?? parsed?.documents?.length ?? 0;
  const previewDocs = (parsed?.documents ?? []).slice(0, 4);

  return (
    <div className="border-border/80 bg-muted/35 my-1.5 space-y-2 rounded-xl border px-3 py-2 text-xs">
      <div className="flex flex-wrap items-center gap-2">
        <FileSearch className="text-primary size-3.5 shrink-0" aria-hidden />
        <span className="text-foreground font-medium">{t("foundDocuments", { count })}</span>
        {parameters.search && (
          <StatusBadge tone="neutral" className="px-2 py-0 text-[11px]">
            {parameters.search}
          </StatusBadge>
        )}
      </div>

      {previewDocs.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {previewDocs.map((doc, index) => {
            const url = resolveBackendDocUrl(doc.source, doc.documentId);
            const label = doc.title || doc.fileName || `#${doc.documentId ?? index + 1}`;
            return url ? (
              <a
                key={`${doc.source ?? "doc"}-${doc.documentId ?? index}`}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-border bg-card text-foreground hover:border-primary/40 hover:text-primary inline-flex max-w-64 items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] transition-colors"
              >
                <span className="truncate">{label}</span>
                <ExternalLink className="size-2.5 shrink-0 opacity-70" aria-hidden />
              </a>
            ) : (
              <span
                key={`${doc.source ?? "doc"}-${doc.documentId ?? index}`}
                className="border-border bg-card text-muted-foreground inline-flex max-w-64 items-center rounded-full border px-2.5 py-0.5 text-[11px]"
              >
                <span className="truncate">{label}</span>
              </span>
            );
          })}
          {count > previewDocs.length && (
            <span className="text-muted-foreground self-center text-[11px]">
              {t("moreDocuments", { count: count - previewDocs.length })}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

const GetDocumentFileStatusCard = ({
  status,
  parameters,
  result,
}: {
  status: "inProgress" | "executing" | "complete";
  parameters: Partial<GetDocumentFileArgs>;
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");

  if (status !== "complete") {
    return (
      <div className="border-border/80 bg-muted/40 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <Loader2 className="text-primary size-3.5 animate-spin" aria-hidden />
        <span className="text-muted-foreground">{t("readingDocument")}</span>
      </div>
    );
  }

  const parsed = safeParseJson<GetDocumentFileResult>(result);
  if (parsed?.error) {
    return (
      <div className="border-destructive/30 bg-destructive/5 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <AlertCircle className="text-destructive size-3.5 shrink-0" aria-hidden />
        <span className="text-destructive">{parsed.error}</span>
      </div>
    );
  }

  const source = parsed?.source ?? parameters.source;
  const documentId = parsed?.documentId ?? parameters.documentId;
  const fileUrl = resolveBackendDocUrl(source, documentId);
  const formattedSize =
    typeof parsed?.sizeBytes === "number" && parsed.sizeBytes > 0
      ? formatFileSize(parsed.sizeBytes)
      : null;

  return (
    <div className="border-border/80 bg-muted/35 my-1.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs">
      <div className="flex min-w-0 items-center gap-2">
        <FileCheck2 className="text-primary size-3.5 shrink-0" aria-hidden />
        <span className="text-foreground truncate font-medium">
          {parsed?.fileName ? t("readDocumentNamed", { name: parsed.fileName }) : t("readDocument")}
        </span>
        {formattedSize && (
          <span className="text-muted-foreground shrink-0 tabular-nums">· {formattedSize}</span>
        )}
      </div>

      {fileUrl && (
        <AppButton
          type="button"
          variant="outline"
          size="xs"
          leftIcon={<ExternalLink className="size-3" />}
          onClick={() => window.open(fileUrl, "_blank", "noopener,noreferrer")}
        >
          {t("openFile")}
        </AppButton>
      )}
    </div>
  );
};

interface CurrentUserResult {
  fullName?: string;
  nickName?: string;
  roles?: { name?: string }[];
  error?: string;
}

const CurrentUserStatusCard = ({
  status,
  result,
}: {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");

  if (status !== "complete") {
    return (
      <div className="border-border/80 bg-muted/40 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <Loader2 className="text-primary size-3.5 animate-spin" aria-hidden />
        <span className="text-muted-foreground">{t("readingUser")}</span>
      </div>
    );
  }

  const parsed = safeParseJson<CurrentUserResult>(result);
  if (parsed?.error) {
    return (
      <div className="border-destructive/30 bg-destructive/5 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <AlertCircle className="text-destructive size-3.5 shrink-0" aria-hidden />
        <span className="text-destructive">{parsed.error}</span>
      </div>
    );
  }

  const name = parsed?.fullName || parsed?.nickName;
  const roles = (parsed?.roles ?? [])
    .map((role) => role.name)
    .filter(Boolean)
    .join(", ");

  return (
    <div className="border-border/80 bg-muted/35 my-1.5 inline-flex flex-wrap items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
      <UserCheck className="text-primary size-3.5 shrink-0" aria-hidden />
      <span className="text-foreground font-medium">
        {name ? t("identifiedUser", { name }) : t("identifiedUserAnonymous")}
      </span>
      {roles && (
        <StatusBadge tone="neutral" className="px-2 py-0 text-[11px]">
          {roles}
        </StatusBadge>
      )}
    </div>
  );
};

/**
 * Đăng ký read-only renderers (`useRenderTool`) cho 3 backend tools do `bod-api` tự thực thi:
 * `get_current_user`, `list_documents` và `get_document_file`. Không gửi các tool này trong `RunAgentInput.tools[]`.
 */
export const useBackendDocumentToolRenderers = (agentId?: string) => {
  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.GET_CURRENT_USER,
      agentId,
      parameters: z.object({}),
      render: ({ status, result }) => <CurrentUserStatusCard status={status} result={result} />,
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.LIST_DOCUMENTS,
      agentId,
      parameters: listDocumentsArgsSchema,
      render: ({ status, parameters, result }) => (
        <ListDocumentsStatusCard status={status} parameters={parameters} result={result} />
      ),
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.GET_DOCUMENT_FILE,
      agentId,
      parameters: getDocumentFileArgsSchema,
      render: ({ status, parameters, result }) => (
        <GetDocumentFileStatusCard status={status} parameters={parameters} result={result} />
      ),
    },
    [agentId],
  );
};
