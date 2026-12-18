"use client";

import { useQuery } from "@tanstack/react-query";
import { Layers, Package } from "lucide-react";
import { useTranslations } from "next-intl";
import { saasCategoryQueries } from "@/features/saas-categories";
import { usePermissions } from "@/shared/auth/use-permissions";
import { AppTooltip, ErrorState, TitlePill } from "@/shared/components";
import { cn } from "@/shared/utils/cn";
import { formatCurrency, formatNumber } from "@/shared/utils/format.utils";
import { SaasProductPackagesSkeleton } from "./skeletons/SaasProductPackagesSkeleton";

const wideColumns = [
  "xl:@min-[25rem]:grid-cols-1",
  "xl:@min-[25rem]:grid-cols-2",
  "xl:@min-[25rem]:grid-cols-3",
  "xl:@min-[25rem]:grid-cols-4",
] as const;

export const SaasProductPackagesSection = ({ productId }: { productId: number }) => {
  const t = useTranslations("saas.detail.packages");
  const tCategory = useTranslations("saasCategories");
  const { can } = usePermissions();
  const canReadPackages = can("SaasCategory.ReadAll");
  const packagesQuery = useQuery({
    ...saasCategoryQueries.list({ productId }),
    enabled: canReadPackages && productId > 0,
  });

  if (!canReadPackages || productId <= 0) return null;
  if (packagesQuery.isLoading) return <SaasProductPackagesSkeleton />;
  if (packagesQuery.isError && !packagesQuery.data) {
    return (
      <ErrorState
        error={packagesQuery.error}
        title={t("loadError")}
        onRetry={() => void packagesQuery.refetch()}
      />
    );
  }

  const packages = packagesQuery.data ?? [];
  const allMonthly = packages.length > 0 && packages.every((pkg) => pkg.billingCycle === "MONTHLY");
  const title = t(allMonthly ? "monthlyTitle" : "title");

  return (
    <section className="@container space-y-4">
      <TitlePill as="h3">
        <Layers aria-hidden className="text-primary size-4 shrink-0" />
        {title}
      </TitlePill>
      {packages.length === 0 ? (
        <p className="text-muted-foreground text-sm">{tCategory("productEmptyTitle")}</p>
      ) : (
        <ul
          key={productId}
          aria-label={title}
          className={cn(
            "grid min-w-0 grid-cols-1 items-stretch gap-3",
            packages.length > 1 && "md:grid-cols-2",
            wideColumns[Math.min(packages.length, wideColumns.length) - 1],
          )}
        >
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              className={cn(
                "bg-muted/50 @container/plan flex min-w-0 flex-col gap-3 overflow-visible rounded-xl p-3",
                packages.length >= 4 && "xl:@min-[25rem]:@max-[32rem]:px-1",
              )}
            >
              <h4 className="text-foreground flex min-w-0 items-center gap-1 text-xs font-semibold @min-[8rem]/plan:text-sm">
                <Package aria-hidden className="text-primary size-4 shrink-0" />
                <span className="min-w-0 wrap-anywhere">{pkg.name}</span>
              </h4>
              <dl className="flex min-w-0 flex-1 flex-col gap-3">
                <div className="min-w-0">
                  <dt className="sr-only">{tCategory("fields.price")}</dt>
                  <dd className="space-y-1">
                    <span className="text-foreground block text-[length:clamp(12px,1.1vw,15px)] leading-snug font-bold tracking-tight whitespace-nowrap tabular-nums @max-[7rem]/plan:text-sm @max-[6rem]/plan:text-xs">
                      {pkg.price == null ? "—" : formatCurrency(pkg.price).replace("₫", "đ")}
                    </span>
                    {!allMonthly && pkg.price != null && pkg.price > 0 && (
                      <span className="text-muted-foreground block text-xs font-medium">
                        {" / "}
                        {tCategory(`billingCycle.${pkg.billingCycle}`).toLowerCase()}
                      </span>
                    )}
                  </dd>
                </div>
                <div className="border-border mt-auto flex min-w-0 items-center justify-between gap-1 border-t pt-3">
                  <dt className="text-muted-foreground min-w-0 text-xs whitespace-nowrap">
                    <AppTooltip content={t("activeAccounts")}>
                      <span tabIndex={0} aria-label={t("activeAccounts")}>
                        {t("activeAccountsShort")}
                      </span>
                    </AppTooltip>
                  </dt>
                  <dd
                    className={`min-w-0 text-right text-xs font-bold break-all tabular-nums ${(pkg.accountCount ?? 0) > 0 ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {pkg.accountCount == null ? "—" : formatNumber(pkg.accountCount)}
                  </dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
