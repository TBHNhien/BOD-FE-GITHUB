"use client";

import { Fragment, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  CheckCircle2,
  ClipboardList,
  Hourglass,
  Layers,
  type LucideIcon,
  Megaphone,
  Users,
  UsersRound,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, DetailSheet, SectionCard, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { DecisionKind, RiskOverviewData } from "../../types/risk.type";

const DECISION_ICON: Record<DecisionKind, LucideIcon> = {
  infrastructure: Layers,
  hiring: UsersRound,
  scope: Briefcase,
  budget: Megaphone,
};

/** "Trần Vũ" → "TV" (chữ cái đầu của từ đầu và từ cuối). */
const initialsOf = (name: string): string => {
  const words = name.trim().split(/\s+/);
  return `${words[0]?.[0] ?? ""}${words.length > 1 ? (words.at(-1)?.[0] ?? "") : ""}`.toUpperCase();
};

interface RiskDecisionListProps {
  decisions: RiskOverviewData["pendingDecisions"];
  /** Tổng số vấn đề chờ BOD (KPI) — có thể lớn hơn số item đang hiển thị. */
  totalCount: number;
}

/** Danh sách quyết định chờ BOD. Nút "Phê duyệt" tắt vì BE chưa có endpoint phê duyệt. */
export const RiskDecisionList = ({ decisions, totalCount }: RiskDecisionListProps) => {
  const t = useTranslations("overview.risk");
  const tCommon = useTranslations("common");
  const [detailOpen, setDetailOpen] = useState(false);

  return (
    // Một thẻ liền mạch: thanh tiêu đề xanh lá nhạt ở trên + các quyết định xếp thành hàng bên trong (ngăn bằng hairline).
    <SectionCard
      mock
      headerTint
      title={t("decisionsTitle", { count: totalCount })}
      subtitle={t("decisionsSubtitle")}
      className="lg:col-span-7"
      headerRight={
        <button
          type="button"
          onClick={() => setDetailOpen(true)}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
        >
          {tCommon("view")}
          <ArrowRight className="size-3.5" />
        </button>
      }
    >
      <DetailSheet
        open={detailOpen}
        onOpenChange={setDetailOpen}
        title={t("decisionsTitle", { count: totalCount })}
        description={t("decisionsSubtitle")}
      >
        <ul className="divide-border divide-y">
          {decisions.map((decision) => {
            const Icon = DECISION_ICON[decision.kind];
            return (
              <li key={decision.id} className="flex items-start gap-3 py-3 first:pt-0">
                <span className="bg-warning-soft text-warning flex size-9 shrink-0 items-center justify-center rounded-xl">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-foreground text-sm leading-snug font-bold">
                      {decision.title}
                    </p>
                    {decision.amountBillion !== null && (
                      <span className="text-foreground shrink-0 text-sm font-bold tabular-nums">
                        {t("amountBillion", { value: formatDecimal(decision.amountBillion) })}
                      </span>
                    )}
                  </div>
                  <p className="text-muted-foreground text-xs">{decision.detail}</p>
                  <p className="text-muted-foreground text-xs tabular-nums">
                    {decision.proposerName} · {decision.proposerRole} ·{" "}
                    {formatDisplayDate(decision.dueDate)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </DetailSheet>

      <ul className="divide-border divide-y">
        {decisions.map((decision) => {
          const Icon = DECISION_ICON[decision.kind];
          return (
            <li
              key={decision.id}
              className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4 first:pt-0 last:pb-0"
            >
              <span className="bg-warning-soft text-warning flex size-10 shrink-0 items-center justify-center rounded-xl">
                <Icon className="size-5" />
              </span>
              <div className="min-w-0 flex-1 basis-56 space-y-0.5">
                <h3 className="text-foreground text-sm leading-snug font-bold tracking-tight">
                  {decision.title}
                </h3>
                <TruncatedText
                  text={decision.detail}
                  lines={1}
                  className="text-muted-foreground text-xs"
                />
              </div>
              {decision.amountBillion !== null && (
                <span className="text-foreground shrink-0 text-base font-bold tracking-tight tabular-nums">
                  {t("amountBillion", { value: formatDecimal(decision.amountBillion) })}
                </span>
              )}
              <span className="inline-flex min-w-0 shrink-0 items-center gap-2 text-xs">
                <span className="bg-brand-soft text-primary flex size-7 shrink-0 items-center justify-center rounded-full font-bold">
                  {initialsOf(decision.proposerName)}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="text-foreground block font-semibold">
                    {decision.proposerName}
                  </span>
                  <span className="text-muted-foreground block">{decision.proposerRole}</span>
                </span>
              </span>
              <span className="text-muted-foreground shrink-0 text-xs font-medium tabular-nums">
                {formatDisplayDate(decision.dueDate)}
              </span>
              <AppButton
                variant="outline"
                size="sm"
                disabled
                title={t("approveUnavailable")}
                aria-label={`${t("approve")} — ${t("approveUnavailable")}`}
              >
                {t("approve")}
              </AppButton>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};

type FlowState = "done" | "current" | "pending";
type FlowKey = "propose" | "appraise" | "boardReview" | "approve" | "implement";

const FLOW_STEPS: readonly { key: FlowKey; icon: LucideIcon; state: FlowState }[] = [
  { key: "propose", icon: Check, state: "done" },
  { key: "appraise", icon: Hourglass, state: "current" },
  { key: "boardReview", icon: Users, state: "pending" },
  { key: "approve", icon: BadgeCheck, state: "pending" },
  { key: "implement", icon: ClipboardList, state: "pending" },
];

const FLOW_STATE_CLASS: Record<FlowState, string> = {
  done: "bg-success text-white",
  current: "bg-warning text-white",
  pending: "bg-muted text-muted-foreground",
};

export const RiskApprovalFlowCard = ({ sla }: { sla: RiskOverviewData["approvalSla"] }) => {
  const t = useTranslations("overview.risk");
  const rows = [
    { label: t("sla.maxDays"), value: t("sla.maxDaysValue", { days: sla.maxWorkingDays }) },
    {
      label: t("sla.inAppraisal"),
      value: t("sla.decisionCount", { count: formatNumber(sla.inAppraisal) }),
    },
    {
      label: t("sla.awaitingBod"),
      value: t("sla.decisionCount", { count: formatNumber(sla.awaitingBod) }),
    },
    {
      label: t("sla.approved"),
      value: t("sla.decisionCount", { count: formatNumber(sla.approvedThisQuarter) }),
    },
    { label: t("sla.onTime"), value: `${formatNumber(sla.onTimeRate)}%` },
  ];

  return (
    <SectionCard
      mock
      headerTint
      title={t("flowTitle")}
      subtitle={t("flowSubtitle")}
      className="lg:col-span-5"
    >
      <ol className="flex items-start">
        {FLOW_STEPS.map(({ key, icon: Icon, state }, idx) => (
          <Fragment key={key}>
            <li className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center">
              <span
                className={cn(
                  "flex size-10 items-center justify-center rounded-full",
                  FLOW_STATE_CLASS[state],
                )}
              >
                <Icon className="size-5" />
              </span>
              <span className="text-foreground text-xs leading-snug font-semibold">
                {t(`flowSteps.${key}`)}
              </span>
              <span className="text-muted-foreground text-xs leading-snug">
                {t(`flowOwners.${key}`)}
              </span>
            </li>
            {idx < FLOW_STEPS.length - 1 && (
              <ArrowRight aria-hidden className="text-muted-foreground mt-3 size-4 shrink-0" />
            )}
          </Fragment>
        ))}
      </ol>

      <h3 className="text-foreground border-border mt-5 border-t pt-4 text-sm font-semibold">
        {t("slaTitle")}
      </h3>
      <dl className="divide-border mt-2 divide-y">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-2 text-sm">
            <dt className="text-muted-foreground inline-flex items-center gap-2">
              <CheckCircle2 className="text-success size-4 shrink-0" />
              {row.label}
            </dt>
            <dd className="text-foreground font-semibold tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
};
