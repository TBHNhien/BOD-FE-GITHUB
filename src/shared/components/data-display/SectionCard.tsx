"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  /** Khối dữ liệu BE chưa trả — đánh dấu viền đứt + nhãn "Dữ liệu mẫu". */
  mock?: boolean;
  /** Slot phải của tiêu đề (tab chọn chế độ, chú giải…). */
  headerRight?: ReactNode;
  /** Link điều hướng "Xem chi tiết" (chỉ để điều hướng, không phải hành động). */
  viewAllHref?: string;
  className?: string;
  children: ReactNode;
}

/** Card báo cáo chuẩn `p-6 rounded-2xl`; thân card chỉ dùng hairline, không lồng card con. */
export const SectionCard = ({
  title,
  subtitle,
  mock = false,
  headerRight,
  viewAllHref,
  className,
  children,
}: SectionCardProps) => {
  const tCommon = useTranslations("common");

  return (
    <section
      data-mock={mock || undefined}
      className={cn(
        "bg-card rounded-2xl border p-6 shadow-2xs",
        mock ? "border-warning/60 bg-warning-soft/25 border-dashed" : "border-border",
        className,
      )}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-foreground text-base font-bold tracking-tight">{title}</h2>
          {Boolean(subtitle) && <p className="text-muted-foreground mt-0.5 text-xs">{subtitle}</p>}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {headerRight}
          {Boolean(viewAllHref) && (
            <Link
              href={viewAllHref!}
              className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
            >
              {tCommon("view")}
              <ArrowRight className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
};
