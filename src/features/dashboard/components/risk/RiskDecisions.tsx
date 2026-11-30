"use client";

import { ArrowRight, CheckCircle2, ClipboardCheck, FileText, Users } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, SectionCard, TruncatedText } from "@/shared/components";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import type { RiskOverviewData } from "../../types/risk.type";

/** Danh sách quyết định chờ BOD. Nút "Phê duyệt" tắt vì BE chưa có endpoint phê duyệt. */
export const RiskDecisionList = ({
  decisions,
}: {
  decisions: RiskOverviewData["pendingDecisions"];
}) => {
  const t = useTranslations("overview.risk");

  return (
    <section className="space-y-4 lg:col-span-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-foreground text-base font-bold tracking-tight">
            {t("decisionsTitle", { count: decisions.length })}
          </h2>
          <p className="text-muted-foreground mt-0.5 text-xs">{t("decisionsSubtitle")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {decisions.map((decision) => (
          <article
            key={decision.id}
            className="border-warning/60 bg-warning-soft/25 rounded-2xl border border-dashed p-5 shadow-2xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0 space-y-1">
                <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">
                  {decision.title}
                </h3>
                <TruncatedText
                  text={decision.detail}
                  lines={1}
                  className="text-muted-foreground text-xs"
                />
              </div>
              {decision.amountBillion !== null && (
                <span className="text-foreground text-xl font-bold tracking-tight tabular-nums">
                  {t("amountBillion", { value: formatDecimal(decision.amountBillion) })}
                </span>
              )}
            </div>

            <div className="border-border mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3">
              <p className="text-xs">
                <span className="text-muted-foreground">{t("proposer")}: </span>
                <span className="text-foreground font-medium">
                  {decision.proposerName} · {decision.proposerRole}
                </span>
                <span className="text-muted-foreground tabular-nums">
                  {" "}
                  · {formatDisplayDate(decision.dueDate)}
                </span>
              </p>
              <AppButton
                variant="outline"
                size="sm"
                disabled
                title={t("approveUnavailable")}
                aria-label={`${t("approve")} — ${t("approveUnavailable")}`}
              >
                {t("approve")}
              </AppButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

const FLOW_STEPS = [
  { key: "propose", icon: FileText },
  { key: "appraise", icon: ClipboardCheck },
  { key: "boardReview", icon: Users },
  { key: "approve", icon: CheckCircle2 },
  { key: "implement", icon: ArrowRight },
] as const;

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
    <SectionCard mock title={t("flowTitle")} subtitle={t("flowSubtitle")} className="lg:col-span-5">
      <ol className="grid grid-cols-5 gap-2">
        {FLOW_STEPS.map(({ key, icon: Icon }) => (
          <li key={key} className="flex flex-col items-center gap-1.5 text-center">
            <span className="bg-brand-soft text-primary flex size-10 items-center justify-center rounded-full">
              <Icon className="size-4" />
            </span>
            <span className="text-foreground text-xs leading-snug font-semibold">
              {t(`flowSteps.${key}`)}
            </span>
            <span className="text-muted-foreground text-xs leading-snug">
              {t(`flowOwners.${key}`)}
            </span>
          </li>
        ))}
      </ol>

      <h3 className="text-foreground border-border mt-5 border-t pt-4 text-sm font-semibold">
        {t("slaTitle")}
      </h3>
      <dl className="divide-border mt-2 divide-y">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 py-2 text-sm">
            <dt className="text-muted-foreground">{row.label}</dt>
            <dd className="text-foreground font-semibold tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
};
