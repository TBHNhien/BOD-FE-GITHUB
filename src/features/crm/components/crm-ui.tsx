"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Can } from "@/shared/auth/Can";
import { AppButton, DataCardSkeleton, DetailSheet, EmptyState, Page } from "@/shared/components";
import type { PolicyCode } from "@/shared/config/policies";
import { cn } from "@/shared/utils/cn";

export const CRM_CARD_CLASS = "border-border bg-card rounded-2xl border p-6 shadow-2xs";
export const CRM_ITEM_CLASS = "border-border bg-card rounded-2xl border p-5 shadow-2xs";
export const CRM_ITEM_INTERACTIVE =
  "hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring block w-full text-left transition-colors focus-visible:ring-2 focus-visible:outline-none";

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
  metaTone?: "muted" | "success" | "danger";
  href?: string;
}) => {
  const body = (
    <div className="space-y-1.5">
      <p className="text-muted-foreground text-xs font-medium">{label}</p>
      <p className="text-foreground text-2xl font-extrabold tracking-tight tabular-nums">{value}</p>
      {Boolean(meta) && (
        <p
          className={cn(
            "text-xs font-medium tabular-nums",
            metaTone === "success" && "text-success",
            metaTone === "danger" && "text-destructive",
            metaTone === "muted" && "text-muted-foreground",
          )}
        >
          {meta}
        </p>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className={cn(CRM_ITEM_CLASS, CRM_ITEM_INTERACTIVE, "block")}>
        {body}
      </Link>
    );
  }

  return <div className={CRM_ITEM_CLASS}>{body}</div>;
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

export const CrmPreviewSheet = ({
  title,
  description,
  rows,
  detailHref,
  detailPolicy,
  onClose,
}: {
  title: string;
  description: string;
  rows: readonly { label: string; value: ReactNode }[];
  detailHref: string;
  detailPolicy: PolicyCode;
  onClose: () => void;
}) => {
  const t = useTranslations("crm.common");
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
        <Can policy={detailPolicy}>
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
  const t = useTranslations("crm");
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
  backHref?: string;
  backLabel?: string;
}) => {
  const t = useTranslations("crm.notFound");
  return (
    <EmptyState
      title={t("title")}
      description={t("description")}
      action={
        Boolean(backHref && backLabel) ? (
          <Link href={backHref!} className="text-primary text-sm font-semibold hover:underline">
            {backLabel}
          </Link>
        ) : undefined
      }
    />
  );
};

export const formatCrmDate = (value: string | null | undefined): string => {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("vi-VN");
};
