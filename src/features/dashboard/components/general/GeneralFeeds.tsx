"use client";

import { useState } from "react";
import dayjs from "dayjs";
import {
  AlertCircle,
  AlertTriangle,
  ArrowRight,
  CircleCheck,
  FileText,
  RefreshCw,
  Rocket,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  DetailSheet,
  SectionCard,
  StatusBadge,
  TruncatedText,
  type StatusTone,
} from "@/shared/components";
import type {
  GeneralActivityKind,
  GeneralMockData,
  GeneralSeverity,
} from "../../types/general.type";

const SEVERITY_TONE: Record<GeneralSeverity, StatusTone> = {
  high: "danger",
  medium: "warning",
  info: "warning",
};

const ACTIVITY_ICON: Record<GeneralActivityKind, LucideIcon> = {
  contract: CircleCheck,
  release: FileText,
  customer: Users,
  renewal: RefreshCw,
  project: Rocket,
};

/** Link "Xem chi tiết →" ở góc phải tiêu đề, mở khung xem đầy đủ (chưa có trang riêng). */
const ViewDetailButton = ({ onClick }: { onClick: () => void }) => {
  const tCommon = useTranslations("common");
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
    >
      {tCommon("view")}
      <ArrowRight className="size-3.5" />
    </button>
  );
};

export const GeneralActivitiesCard = ({
  activities,
}: {
  activities: GeneralMockData["activities"];
}) => {
  const t = useTranslations("overview.general.activities");
  const [open, setOpen] = useState(false);

  const dayLabel = (iso: string): string => {
    const date = dayjs(iso);
    if (date.isSame(dayjs(), "day")) return t("today");
    if (date.isSame(dayjs().subtract(1, "day"), "day")) return t("yesterday");
    return date.format("DD/MM");
  };

  return (
    <>
      <SectionCard
        mock
        title={t("title")}
        headerRight={<ViewDetailButton onClick={() => setOpen(true)} />}
      >
        <ul className="divide-border/70 divide-y">
          {activities.map((activity) => {
            const Icon = ACTIVITY_ICON[activity.kind];
            return (
              <li key={activity.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <Icon className="text-success mt-0.5 size-5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <TruncatedText
                    text={activity.title}
                    lines={1}
                    className="text-foreground text-sm font-semibold"
                  />
                  <TruncatedText
                    text={activity.detail}
                    lines={1}
                    className="text-muted-foreground text-xs"
                  />
                </div>
                <time
                  dateTime={activity.occurredAt}
                  className="text-muted-foreground shrink-0 text-right text-xs tabular-nums"
                >
                  <span className="block">{dayLabel(activity.occurredAt)}</span>
                  <span className="block">{dayjs(activity.occurredAt).format("HH:mm")}</span>
                </time>
              </li>
            );
          })}
        </ul>
      </SectionCard>

      <DetailSheet open={open} onOpenChange={setOpen} title={t("title")}>
        <ul className="divide-border divide-y px-6 py-2">
          {activities.map((activity) => {
            const Icon = ACTIVITY_ICON[activity.kind];
            return (
              <li key={activity.id} className="flex items-start gap-3 py-3">
                <Icon className="text-success mt-0.5 size-5 shrink-0" />
                <div className="min-w-0 flex-1">
                  <p className="text-foreground text-sm font-semibold">{activity.title}</p>
                  <p className="text-muted-foreground mt-0.5 text-xs">{activity.detail}</p>
                  <time
                    dateTime={activity.occurredAt}
                    className="text-muted-foreground mt-1 block text-xs tabular-nums"
                  >
                    {dayjs(activity.occurredAt).format("DD/MM/YYYY HH:mm")}
                  </time>
                </div>
              </li>
            );
          })}
        </ul>
      </DetailSheet>
    </>
  );
};

export const GeneralAlertsCard = ({ alerts }: { alerts: GeneralMockData["alerts"] }) => {
  const t = useTranslations("overview.general.alerts");
  const [open, setOpen] = useState(false);
  const title = `${t("title")} (${alerts.length})`;

  return (
    <>
      <SectionCard
        mock
        titlePill="warning"
        title={title}
        headerRight={<ViewDetailButton onClick={() => setOpen(true)} />}
      >
        <ul className="divide-border/70 divide-y">
          {alerts.map((alert) => {
            const Icon = alert.severity === "high" ? AlertTriangle : AlertCircle;
            const iconTone = alert.severity === "high" ? "text-destructive" : "text-warning";
            return (
              <li key={alert.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
                <Icon className={`${iconTone} mt-0.5 size-5 shrink-0`} />
                <div className="min-w-0 flex-1">
                  <TruncatedText
                    text={alert.title}
                    lines={2}
                    className="text-foreground text-sm font-semibold"
                  />
                  <TruncatedText
                    text={alert.detail}
                    lines={1}
                    className="text-muted-foreground text-xs"
                  />
                </div>
                <StatusBadge tone={SEVERITY_TONE[alert.severity]}>
                  {t(`tag.${alert.tag}`)}
                </StatusBadge>
              </li>
            );
          })}
        </ul>
      </SectionCard>

      <DetailSheet open={open} onOpenChange={setOpen} title={title}>
        <ul className="divide-border divide-y px-6 py-2">
          {alerts.map((alert) => {
            const Icon = alert.severity === "high" ? AlertTriangle : AlertCircle;
            const iconTone = alert.severity === "high" ? "text-destructive" : "text-warning";
            return (
              <li key={alert.id} className="flex items-start gap-3 py-3">
                <Icon className={`${iconTone} mt-0.5 size-5 shrink-0`} />
                <div className="min-w-0 flex-1">
                  <p className="text-foreground text-sm font-semibold">{alert.title}</p>
                  <p className="text-muted-foreground mt-0.5 text-xs">{alert.detail}</p>
                  <div className="mt-1.5">
                    <StatusBadge tone={SEVERITY_TONE[alert.severity]}>
                      {t(`tag.${alert.tag}`)}
                    </StatusBadge>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </DetailSheet>
    </>
  );
};
