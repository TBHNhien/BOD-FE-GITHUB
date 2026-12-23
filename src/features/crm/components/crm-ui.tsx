"use client";

import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { DataCardSkeleton, EmptyState, Page, type KpiTileTone } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { breakLabelNote } from "@/shared/utils/label.utils";

export const CRM_CARD_CLASS = "border-border bg-card rounded-2xl border p-4 shadow-2xs";
export const CRM_ITEM_CLASS = "border-border bg-card rounded-2xl border p-5 shadow-2xs";
const KPI_CARD_CLASS =
  "bg-card border-border flex flex-col items-start rounded-2xl border px-4 py-3.5 shadow-2xs";
export const CRM_ITEM_INTERACTIVE =
  "hover:border-primary/40 hover:bg-muted/30 focus-visible:ring-ring block w-full text-left transition-colors focus-visible:ring-2 focus-visible:outline-none";

const CRM_ICON_COLOR: Record<KpiTileTone, string> = {
  primary: "text-primary",
  success: "text-success",
  warning: "text-warning",
  info: "text-chart-4",
  danger: "text-destructive",
};

/** Thẻ KPI CRM — nền trắng phẳng `bg-card`, hàng trên icon nhỏ + nhãn, dưới là giá trị đậm và meta — canh top. */
export const CrmKpiCard = ({
  label,
  value,
  meta,
  metaTone = "muted",
  href,
  icon: Icon,
  iconTone = "primary",
  valueTone = "default",
  textValue = false,
}: {
  icon?: LucideIcon;
  label: string;
  value: string;
  meta?: string;
  metaTone?: "muted" | "success" | "danger";
  href?: string;
  iconTone?: KpiTileTone;
  valueTone?: "default" | "success";
  /** Giá trị là chữ (tên người, giai đoạn): cỡ nhỏ hơn số liệu để không tràn thẻ hẹp. */
  textValue?: boolean;
}) => {
  const body = (
    <>
      <div className="flex w-full items-start gap-2">
        {Boolean(Icon) && Icon && (
          <span
            className={cn(
              "mt-0.5 flex shrink-0 items-center justify-center",
              CRM_ICON_COLOR[iconTone],
            )}
          >
            <Icon aria-hidden className="size-4" />
          </span>
        )}
        <p className="text-muted-foreground min-w-0 flex-1 text-xs leading-snug font-medium whitespace-pre-line">
          {breakLabelNote(label)}
        </p>
      </div>
      <p
        className={cn(
          "mt-2 w-full leading-tight font-bold tracking-[-0.025em] wrap-break-word tabular-nums",
          textValue ? "text-sm @min-[7.5rem]:text-lg" : "text-2xl",
          valueTone === "success" ? "text-success" : "text-foreground",
        )}
      >
        {value}
      </p>
      {Boolean(meta) && (
        <p
          className={cn(
            "mt-1 text-xs tabular-nums",
            metaTone === "muted" && "text-muted-foreground",
            metaTone !== "muted" && "font-bold",
            metaTone === "success" && "text-success",
            metaTone === "danger" && "text-destructive",
          )}
        >
          {meta}
        </p>
      )}
    </>
  );

  // Chỉ ô giá trị chữ mới cần đo bề rộng thẻ để hạ cỡ chữ.
  const cardClass = cn(KPI_CARD_CLASS, textValue && "@container");

  if (href) {
    return (
      <Link
        href={href}
        className={cn(
          cardClass,
          "hover:border-primary/40 focus-visible:ring-ring transition-colors focus-visible:ring-2 focus-visible:outline-none",
        )}
      >
        {body}
      </Link>
    );
  }

  return <div className={cardClass}>{body}</div>;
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
        <dt className="text-muted-foreground min-w-0 flex-1 text-sm">{row.label}</dt>
        <dd className="text-foreground max-w-3/5 shrink-0 text-right text-sm font-semibold wrap-break-word tabular-nums">
          {row.value}
        </dd>
      </div>
    ))}
  </dl>
);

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

/** BE chỉ nhận ngày trong khoảng năm 2000..2100 (`DateOutOfRange`). */
export const CRM_DATE_MIN = "2000-01-01";
export const CRM_DATE_MAX = "2100-12-31";
