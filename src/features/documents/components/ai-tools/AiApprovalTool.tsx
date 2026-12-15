"use client";

import { useState } from "react";
import { ToolCallStatus, useHumanInTheLoop } from "@copilotkit/react-core/v2";
import { Check, Link2, ShieldAlert, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, Skeleton, StatusBadge, type StatusTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import {
  AI_FRONTEND_TOOL_NAMES,
  requestApprovalSchema,
  type AiApprovalRiskLevel,
  type ApprovalToolDecision,
  type RequestApprovalArgs,
} from "./ai-tools.schema";

const RISK_META: Record<AiApprovalRiskLevel, { tone: StatusTone; border: string; iconBg: string }> =
  {
    low: {
      tone: "info",
      border: "border-blue-200/80 dark:border-blue-800/60",
      iconBg: "bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-300",
    },
    medium: {
      tone: "warning",
      border: "border-amber-200/90 dark:border-amber-800/60",
      iconBg: "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300",
    },
    high: {
      tone: "danger",
      border: "border-rose-200/90 dark:border-rose-800/60",
      iconBg: "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-300",
    },
  };

const parseApprovalDecision = (rawResult: string | undefined): ApprovalToolDecision | null => {
  if (!rawResult) return null;
  try {
    const parsed = JSON.parse(rawResult) as Partial<ApprovalToolDecision>;
    if (typeof parsed.approved === "boolean") {
      return {
        approved: parsed.approved,
        note:
          typeof parsed.note === "string" && parsed.note.trim() ? parsed.note.trim() : undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
};

type AiApprovalCardProps =
  | {
      args: Partial<RequestApprovalArgs>;
      status: ToolCallStatus.InProgress;
      result: undefined;
      respond: undefined;
    }
  | {
      args: RequestApprovalArgs;
      status: ToolCallStatus.Executing;
      result: undefined;
      respond: (result: unknown) => Promise<void>;
    }
  | {
      args: RequestApprovalArgs;
      status: ToolCallStatus.Complete;
      result: string;
      respond: undefined;
    };

export const AiApprovalCard = ({ args, status, result, respond }: AiApprovalCardProps) => {
  const t = useTranslations("documents.ai.tools.approval");
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState<"approve" | "reject" | null>(null);
  const [localDecision, setLocalDecision] = useState<ApprovalToolDecision | null>(null);

  if (status === ToolCallStatus.InProgress && !args.title) {
    return (
      <div className="border-border bg-card my-2 space-y-2.5 rounded-2xl border p-4 shadow-2xs">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-9 rounded-xl" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-4 w-44" />
            <Skeleton className="h-3 w-64" />
          </div>
        </div>
        <div className="flex justify-end gap-2">
          <Skeleton className="h-8 w-20 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
      </div>
    );
  }

  const riskLevel: AiApprovalRiskLevel = args.riskLevel ?? "medium";
  const meta = RISK_META[riskLevel];
  const decision =
    status === ToolCallStatus.Complete ? (parseApprovalDecision(result) ?? localDecision) : null;

  const handleDecision = async (approved: boolean) => {
    if (status !== ToolCallStatus.Executing || !respond || submitting) return;
    const payload: ApprovalToolDecision = {
      approved,
      note: note.trim() || undefined,
    };
    setSubmitting(approved ? "approve" : "reject");
    try {
      await respond(payload);
      setLocalDecision(payload);
    } finally {
      setSubmitting(null);
    }
  };

  return (
    <div
      className={cn(
        "bg-card my-2 space-y-3 rounded-2xl border p-4 shadow-2xs transition-colors",
        decision ? "border-border" : meta.border,
      )}
    >
      <div className="flex items-start gap-3">
        <div
          className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl", meta.iconBg)}
        >
          <ShieldAlert className="size-4.5" aria-hidden />
        </div>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-foreground text-sm font-semibold">
              {args.title ?? t("defaultTitle")}
            </p>
            <StatusBadge tone={meta.tone} className="px-2 py-0 text-[11px]">
              {t(`risk.${riskLevel}`)}
            </StatusBadge>
          </div>
          {args.actionDescription && (
            <p className="text-muted-foreground text-xs leading-relaxed">
              {args.actionDescription}
            </p>
          )}
          {args.targetUrl && (
            <div className="bg-muted/60 text-muted-foreground mt-1.5 inline-flex max-w-full items-center gap-1.5 rounded-lg px-2.5 py-1 font-mono text-[11px]">
              <Link2 className="size-3 shrink-0" aria-hidden />
              <span className="truncate">{args.targetUrl}</span>
            </div>
          )}
        </div>
      </div>

      {status === ToolCallStatus.Executing && (
        <div className="space-y-2.5 pt-0.5">
          <input
            type="text"
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder={t("notePlaceholder")}
            aria-label={t("notePlaceholder")}
            disabled={submitting !== null}
            className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-primary/15 h-9 w-full rounded-xl border px-3 text-xs transition-all outline-none focus:ring-2"
          />
          <div className="flex flex-wrap items-center justify-end gap-2">
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              disabled={submitting !== null}
              loading={submitting === "reject"}
              leftIcon={<X className="size-3.5" />}
              onClick={() => void handleDecision(false)}
            >
              {t("reject")}
            </AppButton>
            <AppButton
              type="button"
              variant="default"
              size="sm"
              disabled={submitting !== null}
              loading={submitting === "approve"}
              leftIcon={<Check className="size-3.5" />}
              onClick={() => void handleDecision(true)}
            >
              {t("approve")}
            </AppButton>
          </div>
        </div>
      )}

      {status === ToolCallStatus.Complete && (
        <div className="border-border/70 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5">
          <StatusBadge tone={decision?.approved ? "success" : "danger"} dot>
            {decision?.approved ? t("approvedStatus") : t("rejectedStatus")}
          </StatusBadge>
          {decision?.note && (
            <span className="text-muted-foreground text-xs">
              {t("notePrefix")}: {decision.note}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

/**
 * Đăng ký Human-in-the-Loop Tool `request_approval` với CopilotKit.
 * Agent tạm dừng chờ user bấm Đồng ý / Từ chối (VD trước khi gọi `http__request` hoặc thao tác nhạy cảm),
 * sau đó CopilotKit tự gửi quyết định về để agent chạy tiếp trên cùng luồng SSE.
 */
export const useRequestApprovalTool = (agentId?: string) => {
  useHumanInTheLoop(
    {
      name: AI_FRONTEND_TOOL_NAMES.REQUEST_APPROVAL,
      agentId,
      description:
        "Pause and ask the user for explicit approval before performing an external HTTP request, sending data, modifying records, or running any sensitive action. Returns { approved: boolean, note?: string }.",
      parameters: requestApprovalSchema,
      render: (props) => <AiApprovalCard {...props} />,
    },
    [agentId],
  );
};
