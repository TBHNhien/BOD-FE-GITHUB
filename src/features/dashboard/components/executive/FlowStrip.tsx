"use client";

import Link from "next/link";
import {
  ArrowRight,
  FileText,
  FolderKanban,
  Handshake,
  Target,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { TitlePill } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";

const STEPS = [
  { key: "crm", href: PATHS.PARTNERS.ROOT, icon: Handshake },
  { key: "contract", href: PATHS.OVERVIEW.OPERATIONS, icon: FileText },
  { key: "project", href: PATHS.PROJECTS.ROOT, icon: FolderKanban },
  { key: "hr", href: PATHS.OVERVIEW.HR, icon: Users },
  { key: "finance", href: PATHS.OVERVIEW.OPERATIONS, icon: Wallet },
  { key: "strategy", href: PATHS.OVERVIEW.STRATEGY, icon: Target },
] as const satisfies readonly { key: string; href: string; icon: LucideIcon }[];

/** Dải điều hướng giữa các phân hệ theo ảnh 1.1: tiêu đề bên trái, 6 bước icon + nhãn nối bằng mũi tên (chỉ link điều hướng). */
export const FlowStrip = () => {
  const t = useTranslations("overview.executive.flow");

  return (
    <nav
      aria-label={t("title")}
      className="border-border bg-card flex flex-col gap-5 rounded-2xl border p-6 shadow-2xs xl:flex-row xl:items-center"
    >
      <TitlePill className="justify-center py-3 text-center xl:w-48 xl:shrink-0">
        {t("title")}
      </TitlePill>
      <ol className="grid flex-1 grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 xl:grid-cols-6">
        {STEPS.map((step, index) => {
          const Icon = step.icon;
          return (
            <li key={step.key} className="flex items-center gap-2">
              <Link
                href={step.href}
                className="group flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center"
              >
                <span className="bg-brand-soft text-primary group-hover:bg-primary group-hover:text-primary-foreground flex size-10 items-center justify-center rounded-full transition-colors">
                  <Icon className="size-5" />
                </span>
                <span className="text-foreground group-hover:text-primary text-xs leading-snug font-semibold transition-colors">
                  {t(`steps.${step.key}`)}
                </span>
              </Link>
              {index < STEPS.length - 1 && (
                <ArrowRight className="text-muted-foreground hidden size-4 shrink-0 xl:block" />
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
