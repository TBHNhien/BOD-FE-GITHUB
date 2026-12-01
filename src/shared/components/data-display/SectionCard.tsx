"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { TitlePill, type TitlePillTone } from "./TitlePill";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  /** Khối dữ liệu BE chưa trả — đánh dấu viền đứt + nhãn "Dữ liệu mẫu". */
  mock?: boolean;
  /** Tiêu đề dạng viên thuốc gradient (mặc định xanh `primary`; cam `warning` cho khối cảnh báo; `false` = chữ thường). */
  titlePill?: TitlePillTone | false;
  /** Icon đặt trước chữ trong viên thuốc tiêu đề (chỉ khi `titlePill` bật). */
  titleIcon?: LucideIcon;
  /**
   * Kiểu "parent-child-card": tách phần tiêu đề thành thanh riêng ở đầu thẻ, nền nhạt đổ từ trái sang phải,
   * thân thẻ (các item dạng hàng) nằm liền bên dưới. `true`/`"success"` = xanh lá nhạt, `"danger"` = đỏ nhạt.
   */
  headerTint?: boolean | "success" | "danger";
  /** Slot phải của tiêu đề (tab chọn chế độ, chú giải…). */
  headerRight?: ReactNode;
  /** Link điều hướng "Xem chi tiết" (chỉ để điều hướng, không phải hành động). */
  viewAllHref?: string;
  /** Nhãn link; mặc định `common.view` ("Xem chi tiết"). */
  viewAllLabel?: string;
  /** Card cao bằng ô lưới và nội dung dồn xuống đáy — để các biểu đồ cùng hàng thẳng một trục dưới. */
  stretch?: boolean;
  className?: string;
  children: ReactNode;
}

/** Card báo cáo chuẩn `p-4 rounded-2xl` (16px); thân card chỉ dùng hairline, không lồng card con. */
export const SectionCard = ({
  title,
  mock = false,
  titlePill = "primary",
  titleIcon: TitleIcon,
  headerTint = false,
  headerRight,
  viewAllHref,
  viewAllLabel,
  stretch = false,
  className,
  children,
}: SectionCardProps) => {
  const tCommon = useTranslations("common");

  return (
    <section
      data-mock={mock || undefined}
      className={cn(
        "bg-card rounded-2xl border shadow-2xs",
        headerTint ? "overflow-hidden" : "p-4",
        stretch && "flex flex-col",
        mock ? "border-warning/90 bg-warning-soft/25 border-dashed" : "border-border",
        className,
      )}
    >
      <div
        className={cn(
          "flex flex-wrap items-start justify-between gap-3",
          headerTint &&
            cn(
              "items-center bg-linear-to-r to-transparent px-4 py-3",
              headerTint === "danger"
                ? "from-destructive/15 via-destructive/6"
                : "from-success/20 via-success/8",
            ),
        )}
      >
        <div className="min-w-0">
          {titlePill ? (
            <TitlePill tone={titlePill} className={TitleIcon ? "gap-2" : undefined}>
              {TitleIcon && <TitleIcon aria-hidden className="size-4 shrink-0" />}
              {title}
            </TitlePill>
          ) : (
            <h2 className="text-foreground text-base font-bold tracking-tight">{title}</h2>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          {headerRight}
          {Boolean(viewAllHref) && (
            <Link
              href={viewAllHref!}
              className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-xs font-semibold underline-offset-4 hover:underline"
            >
              {viewAllLabel ?? tCommon("view")}
              <ArrowRight className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
      <div
        className={
          headerTint ? "px-4 pt-4 pb-4" : cn("mt-4", stretch && "flex flex-1 flex-col justify-end")
        }
      >
        {children}
      </div>
    </section>
  );
};
