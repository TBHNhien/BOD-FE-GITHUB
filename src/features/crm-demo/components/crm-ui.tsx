"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { EmptyState } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";

export const CRM_CARD_CLASS = "border-border bg-card rounded-2xl border p-6 shadow-2xs";

export const CRM_LINK_CARD_CLASS =
  "border-border bg-card hover:bg-muted/40 focus-visible:ring-ring block rounded-2xl border p-5 shadow-2xs transition-colors focus-visible:ring-2 focus-visible:outline-none";

export type CrmNavKey = "overview" | "leads" | "opportunities" | "customers";

const SUB_NAV_ITEMS: readonly {
  key: CrmNavKey;
  href: string;
  labelKey: CrmNavKey;
}[] = [
  { key: "overview", href: PATHS.CRM.ROOT, labelKey: "overview" },
  { key: "leads", href: PATHS.CRM.LEADS, labelKey: "leads" },
  { key: "opportunities", href: PATHS.CRM.OPPORTUNITIES, labelKey: "opportunities" },
  { key: "customers", href: PATHS.CRM.CUSTOMERS, labelKey: "customers" },
];

export const CrmSubNav = ({ active }: { active: CrmNavKey }) => {
  const t = useTranslations("crmDemo.subNav");
  return (
    <nav aria-label={t("label")} className="flex flex-wrap items-center gap-2">
      {SUB_NAV_ITEMS.map((item) => {
        const isActive = item.key === active;
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors",
              isActive
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:bg-muted/50 hover:text-foreground",
            )}
          >
            {t(item.labelKey)}
          </Link>
        );
      })}
    </nav>
  );
};

export const CrmKpiCard = ({
  label,
  value,
  meta,
  metaTone = "muted",
  href,
}: {
  label: string;
  value: string;
  meta?: string;
  metaTone?: "muted" | "success";
  href?: string;
}) => {
  const body = (
    <div className="space-y-1.5">
      <p className="text-muted-foreground text-xs font-medium">{label}</p>
      <p className="text-foreground text-2xl font-bold tracking-tight tabular-nums">{value}</p>
      {Boolean(meta) && (
        <p
          className={cn(
            "text-xs font-medium tabular-nums",
            metaTone === "success" ? "text-success" : "text-muted-foreground",
          )}
        >
          {meta}
        </p>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={CRM_LINK_CARD_CLASS}>
        {body}
      </Link>
    );
  }

  return <div className="border-border bg-card rounded-2xl border p-5 shadow-2xs">{body}</div>;
};

export const CrmKeyValueList = ({
  rows,
}: {
  rows: readonly { label: string; value: ReactNode }[];
}) => (
  <dl className="divide-border divide-y">
    {rows.map((row) => (
      <div
        key={row.label}
        className="flex items-baseline justify-between gap-4 py-3 first:pt-0 last:pb-0"
      >
        <dt className="text-muted-foreground shrink-0 text-sm">{row.label}</dt>
        <dd className="text-foreground text-right text-sm font-semibold tabular-nums">
          {row.value}
        </dd>
      </div>
    ))}
  </dl>
);

export const CrmMissingRecord = ({
  backHref,
  backLabel,
}: {
  backHref: string;
  backLabel: string;
}) => {
  const t = useTranslations("crmDemo.notFound");
  return (
    <EmptyState
      title={t("title")}
      description={t("description")}
      action={
        <Link href={backHref} className="text-primary text-sm font-semibold hover:underline">
          {backLabel}
        </Link>
      }
    />
  );
};
