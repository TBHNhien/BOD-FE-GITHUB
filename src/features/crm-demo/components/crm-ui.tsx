"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { AppButton, DataCardSkeleton, DetailSheet, EmptyState, Page } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";

/** Dữ liệu mock (BE chưa trả): viền đứt vàng + nền vàng nhạt, theo quy tắc Mock Data Marking. */
const CRM_MOCK_SURFACE =
  "border-warning/60 bg-warning-soft/25 rounded-2xl border border-dashed shadow-2xs";

export const CRM_CARD_CLASS = cn(CRM_MOCK_SURFACE, "p-6");
export const CRM_ITEM_CLASS = cn(CRM_MOCK_SURFACE, "p-5");
export const CRM_ITEM_INTERACTIVE =
  "hover:bg-warning-soft/40 focus-visible:ring-ring block w-full text-left transition-colors focus-visible:ring-2 focus-visible:outline-none";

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
      <Link href={href} data-mock className={cn(CRM_ITEM_CLASS, CRM_ITEM_INTERACTIVE, "block")}>
        {body}
      </Link>
    );
  }

  return (
    <div data-mock className={CRM_ITEM_CLASS}>
      {body}
    </div>
  );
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

/** Xem nhanh một item (Lead / Khách hàng) — bấm item mở sheet, có nút "Xem chi tiết" gate quyền. */
export const CrmPreviewSheet = ({
  title,
  description,
  rows,
  detailHref,
  onClose,
}: {
  title: string;
  description: string;
  rows: readonly { label: string; value: ReactNode }[];
  detailHref: string;
  onClose: () => void;
}) => {
  const t = useTranslations("crmDemo.overview.leadPreview");
  const router = useRouter();

  return (
    <DetailSheet
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={title}
      description={description}
      footer={
        <Can policy="Partner.Read">
          <AppButton variant="default" onClick={() => router.push(detailHref)}>
            {t("openDetail")}
          </AppButton>
        </Can>
      }
    >
      <CrmKeyValueList rows={rows} />
    </DetailSheet>
  );
};

export const CrmPageSkeleton = () => {
  const t = useTranslations("crmDemo");
  return (
    <Page title={t("breadcrumbRoot")}>
      <div className="space-y-6">
        <DataCardSkeleton count={4} columns={2} />
      </div>
    </Page>
  );
};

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
