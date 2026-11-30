"use client";

import type { ReactNode } from "react";
import { Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, StatusBadge, TruncatedText } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData } from "../../types/hr.type";

const MOCK_ITEM =
  "border-warning/60 bg-warning-soft/25 rounded-2xl border border-dashed p-5 shadow-2xs";

/** Khối danh sách item (Item-First): tiêu đề + nhãn mẫu, lưới 1→2 cột, wrapper không viền. */
const ItemSection = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-4">
    <div className="flex flex-wrap items-center gap-2.5">
      <h2 className="text-foreground text-base font-bold tracking-tight">{title}</h2>
    </div>
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">{children}</div>
  </section>
);

export const HrProjectStaffingList = ({ items }: { items: HrDashboardData["projectStaffing"] }) => {
  const t = useTranslations("overview.hr.projectStaffing");
  const tStatus = useTranslations("projects.status");

  return (
    <ItemSection title={t("title")}>
      {items.map((item, index) => (
        <article key={item.id} className={MOCK_ITEM}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-muted-foreground text-xs font-semibold tabular-nums">
                #{index + 1}
              </p>
              <TruncatedText
                text={item.name}
                lines={1}
                className="text-foreground text-base font-bold tracking-tight"
              />
            </div>
            <StatusBadge tone={item.status === "IN_PROGRESS" ? "success" : "warning"}>
              {item.status === "IN_PROGRESS" ? tStatus("IN_PROGRESS") : tStatus("PLANNED")}
            </StatusBadge>
          </div>
          <p className="text-foreground mt-3 text-2xl font-bold tracking-[-0.025em] tabular-nums">
            {formatNumber(item.headcount)}
            <span className="text-muted-foreground ml-1.5 text-sm font-medium">
              {t("share", { value: formatDecimal(item.sharePercent) })}
            </span>
          </p>
          <ProgressBar value={item.sharePercent * 4} className="mt-2" ariaLabel={t("aria")} />
        </article>
      ))}
    </ItemSection>
  );
};

export const HrOpeningsList = ({ items }: { items: HrDashboardData["openings"] }) => {
  const t = useTranslations("overview.hr.openings");
  const tDept = useTranslations("overview.hr.departments");

  return (
    <ItemSection title={t("title")}>
      {items.map((item) => (
        <article key={item.id} className={MOCK_ITEM}>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <TruncatedText
                text={item.title}
                lines={1}
                className="text-foreground text-base font-bold tracking-tight"
              />
              <p className="text-muted-foreground mt-0.5 text-xs">{tDept(item.deptCode)}</p>
            </div>
            <StatusBadge tone={item.priority === "high" ? "danger" : "warning"}>
              {t(`priority.${item.priority}`)}
            </StatusBadge>
          </div>
          <p className="text-foreground mt-3 text-2xl font-bold tracking-[-0.025em] tabular-nums">
            {t("quantity", { count: item.quantity })}
          </p>
        </article>
      ))}
    </ItemSection>
  );
};

export const HrKeyPeopleList = ({ items }: { items: HrDashboardData["keyPeople"] }) => {
  const t = useTranslations("overview.hr.keyPeople");

  return (
    <ItemSection title={t("title")}>
      {items.map((person) => (
        <article key={person.id} className={cn(MOCK_ITEM, "flex items-center gap-4")}>
          <span className="bg-brand-soft text-primary flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold">
            {person.initials}
          </span>
          <div className="min-w-0 flex-1">
            <TruncatedText
              text={person.fullName}
              lines={1}
              className="text-foreground text-base font-bold tracking-tight"
            />
            <TruncatedText
              text={person.roleText}
              lines={1}
              className="text-muted-foreground text-xs"
            />
            <p className="text-muted-foreground mt-0.5 text-xs tabular-nums">
              {t("tenure", { years: person.tenureYears })}
            </p>
          </div>
          <span
            className="text-foreground inline-flex shrink-0 items-center gap-1 text-lg font-semibold tabular-nums"
            aria-label={t("rating", { value: formatDecimal(person.rating) })}
          >
            <Star className="text-warning fill-warning size-4" />
            {formatDecimal(person.rating)}
          </span>
        </article>
      ))}
    </ItemSection>
  );
};
