"use client";

import { useState } from "react";
import { useRenderTool } from "@copilotkit/react-core/v2";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  FileSearch,
  Loader2,
  UserCheck,
} from "lucide-react";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { AppButton, StatusBadge } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatFileSize } from "@/shared/utils/download.utils";
import { collectAiDocuments } from "../../utils/ai-document-rows.utils";
import {
  AI_BACKEND_TOOL_NAMES,
  documentOpenUrl,
  getDocumentFileArgsSchema,
  listDocumentsArgsSchema,
  resolveBackendDocUrl,
  type GetDocumentFileArgs,
  type ListDocumentsArgs,
} from "./ai-tools.schema";

const PREVIEW_DOCUMENT_COUNT = 4;

interface ListDocumentsResult {
  totalReturned?: number;
  error?: string;
}

interface GetDocumentFileResult {
  source?: string;
  documentId?: number;
  fileName?: string;
  sizeBytes?: number;
  deliveryMode?: string;
  truncated?: boolean;
  error?: string;
  errorCode?: string;
}

/** `errorCode` của `get_document_file` → lý do hiển thị; mã lạ hoặc câu trả lời cũ chỉ hiện tiêu đề. */
const READ_ERROR_REASONS: Partial<
  Record<string, "fileMissing" | "fileReadFailed" | "documentNotFound">
> = {
  file_missing: "fileMissing",
  read_failed: "fileReadFailed",
  not_found: "documentNotFound",
};

const safeParseJson = <T,>(raw: string | undefined): T | null => {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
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
  const [expanded, setExpanded] = useState(false);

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

  const documents = collectAiDocuments(result ? [result] : []);
  const count = parsed?.totalReturned ?? documents.length;
  const shownDocuments = expanded ? documents : documents.slice(0, PREVIEW_DOCUMENT_COUNT);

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

      {documents.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {shownDocuments.map((doc) => {
            const url = documentOpenUrl(doc);
            const label = doc.title || doc.fileName || `#${doc.documentId}`;
            return url ? (
              <a
                key={`${doc.source}-${doc.documentId}`}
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
                key={`${doc.source}-${doc.documentId}`}
                className="border-border bg-card text-muted-foreground inline-flex max-w-64 items-center rounded-full border px-2.5 py-0.5 text-[11px]"
              >
                <span className="truncate">{label}</span>
              </span>
            );
          })}
          {documents.length > PREVIEW_DOCUMENT_COUNT && (
            <AppButton
              type="button"
              variant="outline"
              size="xs"
              aria-expanded={expanded}
              onClick={() => setExpanded((current) => !current)}
            >
              {expanded
                ? t("collapseDocuments")
                : t("moreDocuments", { count: documents.length - PREVIEW_DOCUMENT_COUNT })}
            </AppButton>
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
  const source = parsed?.source ?? parameters.source;
  const documentId = parsed?.documentId ?? parameters.documentId;
  const name = parsed?.fileName || (documentId ? `#${documentId}` : "");

  if (parsed?.error) {
    const reason = READ_ERROR_REASONS[parsed.errorCode ?? ""];
    return (
      <div className="border-destructive/50 bg-destructive/5 my-1.5 flex w-fit max-w-full items-start gap-2 rounded-xl border px-3 py-2 text-xs">
        <AlertCircle className="text-destructive mt-0.5 size-3.5 shrink-0" aria-hidden />
        <div className="min-w-0 space-y-1">
          <p className="text-destructive font-medium wrap-break-word">
            {name ? t("unreadDocumentNamed", { name }) : t("unreadDocument")}
          </p>
          {reason && <p className="text-foreground">{t(reason)}</p>}
        </div>
      </div>
    );
  }

  const tooLarge = parsed?.deliveryMode === "too_large";
  const readLabel = parsed?.fileName
    ? t("readDocumentNamed", { name: parsed.fileName })
    : t("readDocument");
  const fileUrl = resolveBackendDocUrl(source, documentId);
  const formattedSize =
    typeof parsed?.sizeBytes === "number" && parsed.sizeBytes > 0
      ? formatFileSize(parsed.sizeBytes)
      : null;

  return (
    <div
      className={cn(
        "my-1.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 text-xs",
        tooLarge ? "border-warning/50 bg-warning-soft" : "border-border/80 bg-muted/35",
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        {tooLarge ? (
          <AlertTriangle className="text-warning size-3.5 shrink-0" aria-hidden />
        ) : (
          <FileCheck2 className="text-primary size-3.5 shrink-0" aria-hidden />
        )}
        <span className="text-foreground min-w-0 font-medium wrap-break-word">
          {tooLarge ? t("documentTooLarge", { name }) : readLabel}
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
/** Status chip for a backend tool whose result the agent turns into GenUI itself (revenue, users). */
const BackendStatusChip = ({
  status,
  result,
  runningLabel,
  doneLabel,
}: {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
  runningLabel: string;
  doneLabel: string;
}) => {
  const error =
    status === "complete" ? safeParseJson<{ error?: string }>(result)?.error : undefined;
  if (error) {
    return (
      <div className="border-destructive/40 bg-destructive/5 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
        <AlertCircle className="text-destructive size-3.5 shrink-0" aria-hidden />
        <span className="text-destructive">{error}</span>
      </div>
    );
  }
  return (
    <div className="border-border/80 bg-muted/40 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
      {status === "complete" ? (
        <CheckCircle2 className="text-success size-3.5" aria-hidden />
      ) : (
        <Loader2 className="text-primary size-3.5 animate-spin" aria-hidden />
      )}
      <span className="text-muted-foreground">
        {status === "complete" ? doneLabel : runningLabel}
      </span>
    </div>
  );
};

const RevenueStatusCard = (props: {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");
  return (
    <BackendStatusChip {...props} runningLabel={t("readingRevenue")} doneLabel={t("readRevenue")} />
  );
};

const UsersStatusCard = (props: {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");
  const count = safeParseJson<{ totalReturned?: number }>(props.result)?.totalReturned ?? 0;
  return (
    <BackendStatusChip
      {...props}
      runningLabel={t("searchingUsers")}
      doneLabel={t("foundUsers", { count })}
    />
  );
};

type BackendToolStatusProps = {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
};

const CustomersStatusCard = (props: BackendToolStatusProps) => {
  const t = useTranslations("documents.ai.tools.backend");
  const parsed = safeParseJson<{ customers?: unknown[] | null; leads?: unknown[] | null }>(
    props.result,
  );
  const count = (parsed?.customers?.length ?? 0) + (parsed?.leads?.length ?? 0);
  return (
    <BackendStatusChip
      {...props}
      runningLabel={t("searchingCustomers")}
      doneLabel={t("foundCustomers", { count })}
    />
  );
};

const CustomerProfileStatusCard = (props: BackendToolStatusProps) => {
  const t = useTranslations("documents.ai.tools.backend");
  const parsed = safeParseJson<{ companyName?: string; name?: string }>(props.result);
  const name = parsed?.companyName || parsed?.name;
  return (
    <BackendStatusChip
      {...props}
      runningLabel={t("readingCustomer")}
      doneLabel={name ? t("readCustomer", { name }) : t("readCustomerAnonymous")}
    />
  );
};

const SolutionCatalogStatusCard = (props: BackendToolStatusProps) => {
  const t = useTranslations("documents.ai.tools.backend");
  const count = safeParseJson<{ documentsListed?: number }>(props.result)?.documentsListed ?? 0;
  return (
    <BackendStatusChip
      {...props}
      runningLabel={t("readingCatalog")}
      doneLabel={t("readCatalog", { count })}
    />
  );
};

const KnowledgeStatusCard = (props: BackendToolStatusProps) => {
  const t = useTranslations("documents.ai.tools.backend");
  const count = safeParseJson<{ totalReturned?: number }>(props.result)?.totalReturned ?? 0;
  return (
    <BackendStatusChip
      {...props}
      runningLabel={t("searchingKnowledge")}
      doneLabel={t("foundKnowledge", { count })}
    />
  );
};

export const useBackendDocumentToolRenderers = (agentId?: string) => {
  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.SEARCH_CUSTOMERS,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <CustomersStatusCard status={status} result={result} />,
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.GET_CUSTOMER_PROFILE,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <CustomerProfileStatusCard status={status} result={result} />,
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.GET_SOLUTION_CATALOG,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <SolutionCatalogStatusCard status={status} result={result} />,
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.SEARCH_KNOWLEDGE,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <KnowledgeStatusCard status={status} result={result} />,
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.GET_REVENUE,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <RevenueStatusCard status={status} result={result} />,
    },
    [agentId],
  );

  useRenderTool(
    {
      name: AI_BACKEND_TOOL_NAMES.SEARCH_USERS,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <UsersStatusCard status={status} result={result} />,
    },
    [agentId],
  );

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
