"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  IdCard,
  Rocket,
  Star,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { ProgressBar, StatusBadge, TitlePill, TruncatedText } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";
import type { HrDashboardData, HrOpeningRole } from "../../types/hr.type";

const MOCK_ITEM =
  "border-warning/60 bg-warning-soft/25 rounded-2xl border border-dashed p-5 shadow-2xs";

const ROLE_ICONS: Record<HrOpeningRole, LucideIcon> = {
  code: Code2,
  ai: Bot,
  product: IdCard,
  business: Briefcase,
  delivery: Rocket,
};

interface ItemSectionProps {
  title: string;
  /** Link điều hướng "Xem tất cả" (chỉ khi có trang đích thật). */
  viewAll?: { href: string; label: string };
  className?: string;
  children: ReactNode;
}

/** Khối danh sách item (Item-First): tiêu đề, lưới 1→2 cột, wrapper không viền. */
const ItemSection = ({ title, viewAll, className, children }: ItemSectionProps) => (
  <section className={cn("@container space-y-4", className)}>
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <TitlePill>{title}</TitlePill>
      {Boolean(viewAll) && (
        <Link
          href={viewAll!.href}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
        >
          {viewAll!.label}
          <ArrowRight className="size-3.5" />
        </Link>
      )}
    </div>
    <div className="grid grid-cols-1 gap-4 @min-[44rem]:grid-cols-2">{children}</div>
  </section>
);

interface ListProps<T> {
  items: T;
  className?: string;
}

export const HrProjectStaffingList = ({
  items,
  className,
}: ListProps<HrDashboardData["projectStaffing"]>) => {
  const t = useTranslations("overview.hr.projectStaffing");
  const tStatus = useTranslations("projects.status");

  return (
    <ItemSection
      title={t("title")}
      viewAll={{ href: PATHS.PROJECTS.ROOT, label: t("viewAll") }}
      className={cn("lg:pt-6", className)}
    >
      {items.map((item, index) => (
        <article key={item.id} className={cn(MOCK_ITEM, "p-4")}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-baseline gap-2">
              <span className="text-muted-foreground text-xs font-semibold tabular-nums">
                #{index + 1}
              </span>
              <TruncatedText
                text={item.name}
                lines={1}
                className="text-foreground text-base font-bold tracking-tight"
              />
            </div>
            <StatusBadge tone={item.status === "IN_PROGRESS" ? "success" : "warning"}>
              {item.status === "IN_PROGRESS" ? tStatus("IN_PROGRESS") : t("statusPlanned")}
            </StatusBadge>
          </div>
          <div className="mt-2 flex items-center gap-3">
            <p className="text-foreground w-36 shrink-0 text-xl font-bold tracking-tight tabular-nums">
              {formatNumber(item.headcount)}
              <span className="text-muted-foreground ml-1.5 text-xs font-medium">
                {t("share", { value: formatDecimal(item.sharePercent) })}
              </span>
            </p>
            <ProgressBar value={item.sharePercent * 4} ariaLabel={t("aria")} />
          </div>
        </article>
      ))}
    </ItemSection>
  );
};

export const HrOpeningsList = ({ items, className }: ListProps<HrDashboardData["openings"]>) => {
  const t = useTranslations("overview.hr.openings");
  const tDept = useTranslations("overview.hr.departments");

  return (
    <ItemSection title={t("title")} className={className}>
      {items.map((item) => {
        const Icon = ROLE_ICONS[item.role];
        return (
          <article key={item.id} className={MOCK_ITEM}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span className="bg-brand-soft text-primary flex size-9 shrink-0 items-center justify-center rounded-full">
                  <Icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <TruncatedText
                    text={item.title}
                    lines={1}
                    className="text-foreground text-base font-bold tracking-tight"
                  />
                  <p className="text-muted-foreground mt-0.5 text-xs">{tDept(item.deptCode)}</p>
                </div>
              </div>
              <StatusBadge tone={item.priority === "high" ? "danger" : "warning"}>
                {t(`priority.${item.priority}`)}
              </StatusBadge>
            </div>
            <p className="text-foreground mt-3 text-2xl font-bold tracking-tight tabular-nums">
              {t("quantity", { count: item.quantity })}
            </p>
          </article>
        );
      })}
    </ItemSection>
  );
};

export const HrKeyPeopleList = ({ items, className }: ListProps<HrDashboardData["keyPeople"]>) => {
  const t = useTranslations("overview.hr.keyPeople");

  return (
    <ItemSection title={t("title")} className={className}>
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
