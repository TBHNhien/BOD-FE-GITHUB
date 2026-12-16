"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { AnimatedNumber } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatDecimal, formatNumber } from "@/shared/utils/format.utils";

export interface CrmConversionFunnelProps {
  leadCount: number;
  opportunityCount: number;
  wonCount: number;
  /** Tỷ lệ Lead → Cơ hội do BE tính (Lead đã chuyển / tổng Lead). */
  leadToOpportunityRate: number;
  /** Tỷ lệ Cơ hội → Chốt thắng do BE tính. */
  opportunityToWonRate: number;
  leadsHref?: string;
  opportunitiesHref?: string;
  wonHref?: string;
}

/**
 * Hình phễu cố định (hẹp dần) — con số nằm trên nhãn, không trên độ rộng, để phễu không
 * bị "loe" khi Cơ hội cross-sell/upsell (không qua Lead) làm tầng dưới lớn hơn tầng trên.
 * Mỗi tầng: [lề trên %, lề dưới %] cắt bằng clip-path thành hình thang.
 */
const TIER_INSETS = [
  [0, 6],
  [7, 13],
  [14, 20],
] as const;

const TIER_TONE = [
  "bg-chart-2 text-primary-foreground",
  "bg-brand text-brand-foreground",
  "bg-chart-1 text-primary-foreground",
] as const;

const toPercentOfTop = (count: number, top: number): number | null =>
  top > 0 ? (count / top) * 100 : null;

const formatRate = (rate: number | null): string =>
  rate == null ? "—" : `${formatDecimal(rate)}%`;

export const CrmConversionFunnel = ({
  leadCount,
  opportunityCount,
  wonCount,
  leadToOpportunityRate,
  opportunityToWonRate,
  leadsHref,
  opportunitiesHref,
  wonHref,
}: CrmConversionFunnelProps) => {
  const t = useTranslations("crm.overview.funnel");

  const tiers = [
    { key: "leads", label: t("leads"), count: leadCount, href: leadsHref },
    {
      key: "opportunities",
      label: t("opportunities"),
      count: opportunityCount,
      href: opportunitiesHref,
    },
    { key: "won", label: t("won"), count: wonCount, href: wonHref },
  ];

  const leadToWonRate = toPercentOfTop(wonCount, leadCount);
  const steps = [
    { key: "leadToOpty", label: t("steps.leadToOpty"), rate: leadToOpportunityRate },
    { key: "optyToWon", label: t("steps.optyToWon"), rate: opportunityToWonRate },
    { key: "leadToWon", label: t("steps.leadToWon"), rate: leadToWonRate },
  ];

  return (
    <div className="@container flex h-full min-w-0 flex-col justify-between gap-5">
      <ol className="mx-auto w-full max-w-xl min-w-0 space-y-2 overflow-hidden">
        {tiers.map((tier, index) => {
          const [top, bottom] = TIER_INSETS[index]!;
          const share = toPercentOfTop(tier.count, leadCount);
          const content = (
            <>
              <span className="text-xs font-semibold sm:text-sm">
                {tier.label}:{" "}
                <span className="text-base font-extrabold tabular-nums sm:text-lg">
                  <AnimatedNumber value={tier.count} format={(n) => formatNumber(Math.round(n))} />
                </span>
              </span>
              <span className="text-xs font-semibold tabular-nums opacity-90">
                {formatRate(share)}
              </span>
            </>
          );
          const shapeClass = cn(
            "flex h-16 flex-col items-center justify-center gap-0.5 px-3 text-center whitespace-nowrap sm:px-6",
            TIER_TONE[index],
          );
          const clipPath = `polygon(${top}% 0, ${100 - top}% 0, ${100 - bottom}% 100%, ${bottom}% 100%)`;

          return (
            <li key={tier.key}>
              {tier.href ? (
                <Link
                  href={tier.href}
                  style={{ clipPath }}
                  className={cn(
                    shapeClass,
                    "focus-visible:ring-ring transition-[transform,filter,opacity] duration-200 ease-[var(--ease-macos)] hover:scale-[1.015] hover:brightness-105 focus-visible:ring-2 focus-visible:outline-none active:scale-[0.985]",
                  )}
                >
                  {content}
                </Link>
              ) : (
                <div style={{ clipPath }} className={shapeClass}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      <dl className="border-border grid grid-cols-1 gap-3 border-t pt-4 text-center @min-[18rem]:grid-cols-3 @min-[18rem]:gap-0">
        {steps.map((step, idx) => (
          <div
            key={step.key}
            className={cn(
              "flex min-w-0 flex-col items-center justify-between gap-1 px-2",
              idx > 0 &&
                "border-border/75 border-t border-dashed pt-2.5 @min-[18rem]:border-t-0 @min-[18rem]:border-l @min-[18rem]:pt-0",
            )}
          >
            <dt className="text-muted-foreground text-xs leading-snug font-medium">{step.label}</dt>
            <dd className="text-foreground text-lg font-extrabold tracking-tight tabular-nums">
              {formatRate(step.rate)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
};
