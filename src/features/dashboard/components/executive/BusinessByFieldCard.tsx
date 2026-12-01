"use client";

import Link from "next/link";
import { Briefcase, ChevronRight, FolderKanban, MonitorSmartphone, UsersRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { SectionCard } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { cn } from "@/shared/utils/cn";
import { formatBillionVnd, formatNumber, formatVndCurrency } from "@/shared/utils/format.utils";
import type { ExecutiveOverviewData, ExecutivePortfolioData } from "../../types/dashboard.type";
import type { ExecutiveExtraData } from "../../types/executive.type";

interface BusinessByFieldCardProps {
  overview: ExecutiveOverviewData;
  portfolio: ExecutivePortfolioData;
  extra: ExecutiveExtraData;
  className?: string;
}

const ROW =
  "flex items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:brightness-[0.98] focus-visible:ring-ring/50 outline-none focus-visible:ring-[3px]";
/** Hàng trộn số THẬT + MẪU → đánh dấu mock (viền đứt vàng). */
const MOCK_ROW = "border-warning/90 border border-dashed";

/**
 * "Kinh doanh theo lĩnh vực": dự án triển khai (THẬT), SaaS & MebiOS (số sản phẩm + ARR THẬT, số khách hàng MẪU),
 * khách hàng (MẪU, BE chưa có bảng khách hàng). Mỗi hàng là link sang module tương ứng.
 */
export const BusinessByFieldCard = ({
  overview,
  portfolio,
  extra,
  className,
}: BusinessByFieldCardProps) => {
  const t = useTranslations("overview.executive.business");
  const arrTotal = portfolio.saasProducts.reduce((sum, p) => sum + p.arr, 0);
  const pipeline = portfolio.summary.totalPipelineRevenue;

  const rows = [
    {
      key: "projects",
      href: PATHS.PROJECTS.ROOT,
      icon: FolderKanban,
      tint: "border border-success/50 bg-success-soft",
      mock: false,
      title: t("projects"),
      hint: t("projectsHint", { count: formatNumber(overview.projectsKpi.activeCount) }),
      value: formatVndCurrency(pipeline),
      valueHint: `(${pipeline + arrTotal > 0 ? Math.round((pipeline / (pipeline + arrTotal)) * 100) : 0}%)`,
    },
    {
      key: "saas",
      href: PATHS.PRODUCTS.ROOT,
      icon: MonitorSmartphone,
      tint: "bg-chart-4/10",
      mock: true,
      title: t("saas"),
      hint: t("saasHint", {
        products: formatNumber(overview.saasProductsKpi.totalCount),
        customers: formatNumber(extra.business.saasCustomers),
      }),
      value: formatVndCurrency(arrTotal),
      valueHint: `(${pipeline + arrTotal > 0 ? Math.round((arrTotal / (pipeline + arrTotal)) * 100) : 0}%)`,
    },
    {
      key: "customers",
      href: PATHS.OVERVIEW.GENERAL,
      icon: UsersRound,
      tint: "bg-warning-soft/70",
      mock: true,
      title: t("customers"),
      hint: t("customersHint", { count: formatNumber(extra.business.customers) }),
      value: formatBillionVnd(extra.business.customerRevenueBillion),
      valueHint: t("customersTotal"),
    },
  ];

  return (
    <SectionCard mock titleIcon={Briefcase} title={t("title")} className={className}>
      <ul className="space-y-3">
        {rows.map((row) => {
          const Icon = row.icon;
          return (
            <li key={row.key}>
              <Link
                href={row.href}
                data-mock={row.mock || undefined}
                className={cn(ROW, row.tint, row.mock && MOCK_ROW)}
              >
                <span className="bg-card text-primary flex size-10 shrink-0 items-center justify-center rounded-xl">
                  <Icon className="size-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-foreground block text-sm font-bold">{row.title}</span>
                  <span className="text-muted-foreground block text-xs">{row.hint}</span>
                </span>
                <span className="shrink-0 text-right">
                  <span className="text-foreground block text-sm font-bold tabular-nums">
                    {row.value}
                  </span>
                  <span className="text-muted-foreground block text-xs tabular-nums">
                    {row.valueHint}
                  </span>
                </span>
                <ChevronRight className="text-muted-foreground size-4 shrink-0" />
              </Link>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
};
