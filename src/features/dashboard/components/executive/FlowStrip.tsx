"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { PATHS } from "@/shared/config/paths";

/** Dải điều hướng giữa các phân hệ (chỉ link điều hướng, không phải hành động). */
export const FlowStrip = () => {
  const t = useTranslations("overview.executive.flow");

  const steps = [
    { key: "crm", href: PATHS.PARTNERS.ROOT },
    { key: "contract", href: PATHS.OVERVIEW.OPERATIONS },
    { key: "project", href: PATHS.PROJECTS.ROOT },
    { key: "hr", href: PATHS.OVERVIEW.HR },
    { key: "finance", href: PATHS.OVERVIEW.OPERATIONS },
    { key: "strategy", href: PATHS.OVERVIEW.STRATEGY },
  ] as const;

  return (
    <nav
      aria-label={t("title")}
      className="border-border bg-card rounded-2xl border p-6 shadow-2xs"
    >
      <h2 className="text-foreground text-base font-bold tracking-tight">{t("title")}</h2>
      <ol className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        {steps.map((step, index) => (
          <li key={step.key} className="inline-flex items-center gap-3">
            <Link
              href={step.href}
              className="text-foreground hover:text-primary text-sm font-semibold transition-colors"
            >
              {t(`steps.${step.key}`)}
            </Link>
            {index < steps.length - 1 && <ArrowRight className="text-muted-foreground size-4" />}
          </li>
        ))}
      </ol>
    </nav>
  );
};
