"use client";

import Link from "next/link";
import { CalendarClock, ChartColumnIncreasing, Layers, Users, Wallet } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePermissions } from "@/shared/auth/use-permissions";
import { StatusBadge, type StatusTone } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { formatDisplayDate } from "@/shared/utils/date.utils";
import { formatSaasFinancialAmount } from "../utils/saas-financials";
import type { SaasCustomerCardDto } from "../types/saas.type";
import type { SaasCustomerGroup } from "../saas.mock";

export const SaasCustomerCard = ({
  customer,
  group,
  tone,
}: {
  customer: SaasCustomerCardDto;
  group: SaasCustomerGroup;
  tone: StatusTone;
}) => {
  const t = useTranslations("saas");
  const tProject = useTranslations("projectBase.detail.customer");
  const { can } = usePermissions();
  const initials = customer.company
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
  const fields = [
    { icon: Layers, label: tProject("segment"), value: customer.segment || "—" },
    {
      icon: Users,
      label: t("detail.customerCard.contact"),
      value: customer.representativeName || "—",
    },
    { icon: Layers, label: t("detail.customerCard.plan"), value: customer.planName || "—" },
    {
      icon: CalendarClock,
      label: t("detail.customer360Fields.since"),
      value: `${formatDisplayDate(customer.since)} – ${formatDisplayDate(customer.expiryDate)}`,
    },
  ];
  const metrics = [
    { icon: Wallet, label: "MRR", value: customer.mrr },
    {
      icon: ChartColumnIncreasing,
      label: t("detail.customer360Fields.revenue"),
      value: customer.revenue,
    },
  ];
  const content = (
    <>
      <div className="flex items-start gap-4">
        <span
          aria-hidden
          className="border-border bg-muted/60 text-foreground flex size-14 shrink-0 items-center justify-center rounded-2xl border text-lg font-extrabold"
        >
          {initials}
        </span>
        <div className="min-w-0 flex-1 space-y-2">
          <h3 className="text-foreground text-sm font-bold wrap-break-word">{customer.company}</h3>
          <StatusBadge tone={tone} dot>
            {t(`customerStatus.${group}`)}
          </StatusBadge>
        </div>
      </div>
      <dl className="space-y-1.5 text-sm">
        {fields.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-2">
            <Icon aria-hidden className="text-primary mt-0.5 size-4 shrink-0" />
            <div className="min-w-0 leading-snug wrap-anywhere">
              <dt className="text-muted-foreground inline">
                {label}
                {": "}
              </dt>
              <dd className="text-foreground inline">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
      <dl className="border-border grid grid-cols-2 gap-4 border-t pt-4">
        {metrics.map(({ icon: Icon, label, value }) => (
          <div key={label} className="min-w-0">
            <dt className="text-muted-foreground flex items-start gap-2 text-xs">
              <Icon aria-hidden className="text-primary size-4 shrink-0" />
              {label}
            </dt>
            <dd className="text-foreground mt-1 text-base font-bold tabular-nums">
              {formatSaasFinancialAmount(value)}
            </dd>
          </div>
        ))}
      </dl>
    </>
  );
  const className =
    "border-border bg-card flex min-w-0 flex-col gap-4 rounded-2xl border p-5 shadow-2xs";
  return can("CrmCustomer.Read") && /^[1-9]\d*$/.test(customer.id) ? (
    <Link
      href={PATHS.CRM.CUSTOMER_DETAIL(customer.id)}
      className={`${className} focus-visible:ring-ring hover:border-primary/50 outline-none focus-visible:ring-2`}
    >
      {content}
    </Link>
  ) : (
    <article className={className}>{content}</article>
  );
};
