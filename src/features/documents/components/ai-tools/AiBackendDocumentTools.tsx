"use client";

import { formatUserDisplayName, type UserSalutation } from "@/shared/types/user-salutation";

import { useState, type ReactNode } from "react";
import { useRenderTool } from "@copilotkit/react-core/v2";
import { AlertCircle, CheckCircle2, FileCheck2, FileSearch, FileX2, UserCheck } from "lucide-react";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { formatFileSize } from "@/shared/utils/download.utils";
import { collectAiDocuments } from "../../utils/ai-document-rows.utils";
import { AiWorkDocumentLink, AiWorkStep } from "../AiWorkLine";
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

type LibraryFileKind = "document" | "template" | "image";

const LIST_LABELS = {
  document: { searching: "searchingDocuments", found: "foundDocuments" },
  template: { searching: "searchingTemplates", found: "foundTemplates" },
  image: { searching: "searchingImages", found: "foundImages" },
} as const satisfies Record<LibraryFileKind, unknown>;

const FILE_LABELS = {
  document: { reading: "readingDocument", read: "readDocument", readNamed: "readDocumentNamed" },
  template: { reading: "readingTemplate", read: "readTemplate", readNamed: "readTemplateNamed" },
  image: { reading: "readingImage", read: "readImage", readNamed: "readImageNamed" },
} as const satisfies Record<LibraryFileKind, unknown>;

/** `errorCode` của các công cụ đọc tệp → lý do hiển thị; mã lạ hoặc câu trả lời cũ chỉ hiện tiêu đề. */
const READ_ERROR_REASONS: Partial<
  Record<
    string,
    | "fileMissing"
    | "fileReadFailed"
    | "documentNotFound"
    | "documentWrongKind"
    | "documentOverLimit"
    | "filesOverStepLimit"
  >
> = {
  file_missing: "fileMissing",
  read_failed: "fileReadFailed",
  not_found: "documentNotFound",
  wrong_kind: "documentWrongKind",
  too_large: "documentOverLimit",
  step_full: "filesOverStepLimit",
};

/** `deliveryMode` của `get_document_file` khi AI mở được tệp nhưng chưa có nội dung. */
const UNREAD_MODE_LABELS: Partial<
  Record<string, "documentTooLarge" | "documentNoText" | "documentUnparsed">
> = {
  too_large: "documentTooLarge",
  no_text: "documentNoText",
  error: "documentUnparsed",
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
  kind = "document",
  status,
  parameters,
  result,
}: {
  kind?: LibraryFileKind;
  status: "inProgress" | "executing" | "complete";
  parameters: Partial<ListDocumentsArgs>;
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");
  const [expanded, setExpanded] = useState(false);

  if (status !== "complete") {
    return (
      <AiWorkStep>
        {parameters.search
          ? t("searchingWithQuery", { query: parameters.search })
          : t(LIST_LABELS[kind].searching)}
      </AiWorkStep>
    );
  }

  const parsed = safeParseJson<ListDocumentsResult>(result);
  if (parsed?.error) return <AiWorkStep icon={AlertCircle}>{parsed.error}</AiWorkStep>;

  const documents = collectAiDocuments(result ? [result] : []);
  const count = parsed?.totalReturned ?? documents.length;
  const shownDocuments = expanded ? documents : documents.slice(0, PREVIEW_DOCUMENT_COUNT);

  return (
    <AiWorkStep icon={FileSearch}>
      {t(LIST_LABELS[kind].found, { count })}
      {parameters.search && ` “${parameters.search}”`}
      {documents.length > 0 && (
        <div className="mt-0.5 flex flex-wrap gap-x-3.5 gap-y-0.5">
          {shownDocuments.map((doc) => (
            <AiWorkDocumentLink
              key={`${doc.source}-${doc.documentId}`}
              url={documentOpenUrl(doc)}
              title={t("openFile")}
            >
              {doc.title || doc.fileName || `#${doc.documentId}`}
            </AiWorkDocumentLink>
          ))}
          {documents.length > PREVIEW_DOCUMENT_COUNT && (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((current) => !current)}
              className="hover:text-foreground cursor-pointer font-medium"
            >
              {expanded
                ? t("collapseDocuments")
                : t("moreDocuments", { count: documents.length - PREVIEW_DOCUMENT_COUNT })}
            </button>
          )}
        </div>
      )}
    </AiWorkStep>
  );
};

const GetDocumentFileStatusCard = ({
  kind = "document",
  status,
  parameters,
  result,
}: {
  kind?: LibraryFileKind;
  status: "inProgress" | "executing" | "complete";
  parameters: Partial<GetDocumentFileArgs>;
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");

  if (status !== "complete") return <AiWorkStep>{t(FILE_LABELS[kind].reading)}</AiWorkStep>;

  const parsed = safeParseJson<GetDocumentFileResult>(result);
  const source = parsed?.source ?? parameters.source;
  const documentId = parsed?.documentId ?? parameters.documentId;
  const name = parsed?.fileName || (documentId ? `#${documentId}` : "");

  if (parsed?.error) {
    const reason = READ_ERROR_REASONS[parsed.errorCode ?? ""];
    return (
      <AiWorkStep icon={FileX2}>
        {name ? t("unreadDocumentNamed", { name }) : t("unreadDocument")}
        {reason && <p>{t(reason)}</p>}
      </AiWorkStep>
    );
  }

  const unreadLabel = UNREAD_MODE_LABELS[parsed?.deliveryMode ?? ""];
  const doc = (chunks: ReactNode) => (
    <AiWorkDocumentLink url={resolveBackendDocUrl(source, documentId)} title={t("openFile")}>
      {chunks}
    </AiWorkDocumentLink>
  );
  const formattedSize =
    typeof parsed?.sizeBytes === "number" && parsed.sizeBytes > 0
      ? formatFileSize(parsed.sizeBytes)
      : null;

  return (
    <AiWorkStep icon={unreadLabel ? FileX2 : FileCheck2}>
      {name
        ? t.rich(unreadLabel ?? FILE_LABELS[kind].readNamed, { name, doc })
        : t(FILE_LABELS[kind].read)}
      {formattedSize && <span className="whitespace-nowrap tabular-nums"> · {formattedSize}</span>}
    </AiWorkStep>
  );
};

interface CurrentUserResult {
  fullName?: string;
  salutation?: UserSalutation | null;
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

  if (status !== "complete") return <AiWorkStep>{t("readingUser")}</AiWorkStep>;

  const parsed = safeParseJson<CurrentUserResult>(result);
  if (parsed?.error) return <AiWorkStep icon={AlertCircle}>{parsed.error}</AiWorkStep>;

  const name = parsed
    ? formatUserDisplayName({
        fullName: parsed.fullName,
        username: parsed.nickName,
        salutation: parsed.salutation,
      })
    : "";
  const roles = (parsed?.roles ?? [])
    .map((role) => role.name)
    .filter(Boolean)
    .join(", ");

  return (
    <AiWorkStep icon={UserCheck}>
      {name ? t("identifiedUser", { name }) : t("identifiedUserAnonymous")}
      {roles && ` · ${roles}`}
    </AiWorkStep>
  );
};

/** Status row for a backend tool whose result the agent turns into GenUI itself (revenue, users). */
const BackendStatusRow = ({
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
  if (error) return <AiWorkStep icon={AlertCircle}>{error}</AiWorkStep>;
  if (status !== "complete") return <AiWorkStep>{runningLabel}</AiWorkStep>;
  return <AiWorkStep icon={CheckCircle2}>{doneLabel}</AiWorkStep>;
};

const RevenueStatusCard = (props: {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");
  return (
    <BackendStatusRow {...props} runningLabel={t("readingRevenue")} doneLabel={t("readRevenue")} />
  );
};

const UsersStatusCard = (props: {
  status: "inProgress" | "executing" | "complete";
  result: string | undefined;
}) => {
  const t = useTranslations("documents.ai.tools.backend");
  const count = safeParseJson<{ totalReturned?: number }>(props.result)?.totalReturned ?? 0;
  return (
    <BackendStatusRow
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
    <BackendStatusRow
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
    <BackendStatusRow
      {...props}
      runningLabel={t("readingCustomer")}
      doneLabel={name ? t("readCustomer", { name }) : t("readCustomerAnonymous")}
    />
  );
};

const SolutionCatalogStatusCard = (props: BackendToolStatusProps) => {
  const t = useTranslations("documents.ai.tools.backend");
  const parsed = safeParseJson<{ totalDocuments?: number; documentsListed?: number }>(props.result);
  // Tin đã lưu trước đây chưa có `totalDocuments`.
  const count = parsed?.totalDocuments ?? parsed?.documentsListed ?? 0;
  return (
    <BackendStatusRow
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
    <BackendStatusRow
      {...props}
      runningLabel={t("searchingKnowledge")}
      doneLabel={t("foundKnowledge", { count })}
    />
  );
};

const CoverStatusCard = (props: BackendToolStatusProps) => {
  const t = useTranslations("documents.ai.tools.backend");
  return (
    <BackendStatusRow {...props} runningLabel={t("creatingCover")} doneLabel={t("createdCover")} />
  );
};

/** Mỗi loại tệp có một công cụ liệt kê và một công cụ lấy tệp, vẽ bằng cùng một dòng trạng thái. */
const useLibraryFileToolRenderers = (
  kind: LibraryFileKind,
  listTool: string,
  getTool: string,
  agentId: string | undefined,
) => {
  useRenderTool(
    {
      name: listTool,
      agentId,
      parameters: listDocumentsArgsSchema,
      render: ({ status, parameters, result }) => (
        <ListDocumentsStatusCard
          kind={kind}
          status={status}
          parameters={parameters}
          result={result}
        />
      ),
    },
    [agentId],
  );

  useRenderTool(
    {
      name: getTool,
      agentId,
      parameters: getDocumentFileArgsSchema,
      render: ({ status, parameters, result }) => (
        <GetDocumentFileStatusCard
          kind={kind}
          status={status}
          parameters={parameters}
          result={result}
        />
      ),
    },
    [agentId],
  );
};

/**
 * Đăng ký read-only renderers (`useRenderTool`) cho các backend tools do `bod-api` tự thực thi.
 * Không gửi các tool này trong `RunAgentInput.tools[]`.
 */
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
      name: AI_BACKEND_TOOL_NAMES.CREATE_COVER,
      agentId,
      parameters: z.object({}).passthrough(),
      render: ({ status, result }) => <CoverStatusCard status={status} result={result} />,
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

  useLibraryFileToolRenderers(
    "document",
    AI_BACKEND_TOOL_NAMES.LIST_DOCUMENTS,
    AI_BACKEND_TOOL_NAMES.GET_DOCUMENT_FILE,
    agentId,
  );
  useLibraryFileToolRenderers(
    "template",
    AI_BACKEND_TOOL_NAMES.LIST_TEMPLATES,
    AI_BACKEND_TOOL_NAMES.GET_TEMPLATE,
    agentId,
  );
  useLibraryFileToolRenderers(
    "image",
    AI_BACKEND_TOOL_NAMES.LIST_IMAGES,
    AI_BACKEND_TOOL_NAMES.GET_IMAGE,
    agentId,
  );
};
