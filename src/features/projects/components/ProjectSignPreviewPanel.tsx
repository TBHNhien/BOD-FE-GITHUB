"use client";

import type { ReactNode } from "react";
import { AlertTriangle, ArrowRight, CheckCircle2, OctagonX } from "lucide-react";
import { useTranslations } from "next-intl";
import { ErrorState, Skeleton } from "@/shared/components";
import type { SignPreviewResult } from "../types/project-dossier.type";
import { moneyOrZero } from "../utils/project-dossier.utils";

interface BeforeAfterRow {
  key: string;
  label: string;
  before: string | null | undefined;
  after: string | null | undefined;
}

const MessageList = ({
  icon,
  title,
  messages,
  className,
}: {
  icon: ReactNode;
  title: string;
  messages: readonly string[];
  className: string;
}) => (
  <div className={`space-y-1.5 rounded-xl p-3 ${className}`}>
    <p className="flex items-center gap-2 text-xs font-bold">
      {icon}
      {title}
    </p>
    <ul className="list-disc space-y-1 pl-5 text-xs">
      {messages.map((message) => (
        <li key={message}>{message}</li>
      ))}
    </ul>
  </div>
);

/** Kết quả xem trước tác động trước khi ký phụ lục / biên bản nghiệm thu (chặn, cảnh báo, trước → sau). */
export const ProjectSignPreviewPanel = ({
  isPending,
  error,
  data,
  currency,
  phaseLabels,
  onRetry,
}: {
  isPending: boolean;
  error: unknown;
  data: SignPreviewResult | undefined;
  currency: string;
  phaseLabels?: ReadonlyMap<number, string>;
  onRetry: () => void;
}) => {
  const t = useTranslations("projects.dossier.signPreview");

  if (isPending) return <Skeleton className="h-24 w-full rounded-xl" aria-label={t("loading")} />;
  if (Boolean(error)) return <ErrorState error={error} onRetry={onRetry} />;
  if (!data) return null;

  const contractBefore = data.before?.contractValue ?? data.contractValueBefore;
  const contractAfter = data.after?.contractValue ?? data.contractValueAfter;
  const rows: BeforeAfterRow[] = [
    {
      key: "contract",
      label: t("contractValue"),
      before: contractBefore == null ? contractBefore : String(contractBefore),
      after: contractAfter == null ? contractAfter : String(contractAfter),
    },
    {
      key: "accepted",
      label: t("acceptedAmount"),
      before:
        data.acceptedAmountBefore == null
          ? data.acceptedAmountBefore
          : String(data.acceptedAmountBefore),
      after:
        data.acceptedAmountAfter == null
          ? data.acceptedAmountAfter
          : String(data.acceptedAmountAfter),
    },
  ].filter((row) => row.before !== undefined || row.after !== undefined);

  const affected = (data.affectedPhaseIds ?? []).map(
    (phaseId) => phaseLabels?.get(phaseId) ?? `#${phaseId}`,
  );
  const financeCount = data.financeChanges?.length ?? 0;
  const blockers = data.blockers ?? [];
  const warnings = data.warnings ?? [];
  /** BE §7.2: chặn theo `canConfirm` + `blockers` — không dùng `canSign`. */
  const blocked = data.canConfirm === false || blockers.length > 0;

  return (
    <div className="space-y-3" aria-live="polite">
      {blockers.length > 0 && (
        <MessageList
          icon={<OctagonX className="size-4" />}
          title={t("blockersTitle")}
          messages={blockers}
          className="bg-destructive/8 text-destructive"
        />
      )}
      {warnings.length > 0 && (
        <MessageList
          icon={<AlertTriangle className="size-4" />}
          title={t("warningsTitle")}
          messages={warnings}
          className="bg-warning-soft/70 text-warning"
        />
      )}
      {blocked && blockers.length === 0 && (
        <MessageList
          icon={<OctagonX className="size-4" />}
          title={t("blockedTitle")}
          messages={[t("blockedNoReason")]}
          className="bg-destructive/8 text-destructive"
        />
      )}

      {rows.length > 0 && (
        <dl className="bg-muted/40 space-y-2 rounded-xl p-3">
          <dt className="text-foreground text-xs font-bold">{t("impactTitle")}</dt>
          {rows.map((row) => (
            <div
              key={row.key}
              className="flex flex-wrap items-center justify-between gap-2 text-xs"
            >
              <dd className="text-muted-foreground font-medium">{row.label}</dd>
              <dd className="text-foreground flex items-center gap-2 font-semibold tabular-nums">
                <span>{moneyOrZero(row.before, currency)}</span>
                <ArrowRight className="text-muted-foreground size-3.5" aria-label={t("arrow")} />
                <span>{moneyOrZero(row.after, currency)}</span>
              </dd>
            </div>
          ))}
        </dl>
      )}

      {affected.length > 0 && (
        <p className="text-muted-foreground text-xs">
          <span className="font-medium">{t("affectedPhases")}: </span>
          <span className="text-foreground font-semibold">{affected.join(", ")}</span>
        </p>
      )}
      {financeCount > 0 && (
        <p className="text-muted-foreground text-xs">
          {t("financeChanges", { count: financeCount })}
        </p>
      )}

      {!blocked && (
        <p className="text-success flex items-center gap-2 text-xs font-semibold">
          <CheckCircle2 className="size-4" />
          {t("ready")}
        </p>
      )}
    </div>
  );
};
