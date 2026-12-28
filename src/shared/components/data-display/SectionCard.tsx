"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import type { TitlePillTone } from "./TitlePill";

interface SectionCardProps {
  title: string;
  subtitle?: string;
  /** Khối dữ liệu BE chưa trả — đánh dấu viền đứt vàng local-only. */
  mock?: boolean;
  /** Dùng bề mặt chuẩn, vẫn giữ data-mock khi cần trình bày dữ liệu mẫu trung tính. */
  highlightMock?: boolean;
  /** Giữ tương thích prop cũ; tiêu đề luôn là chữ thường không nền pill. `"warning"` đổi màu icon sang cảnh báo. */
  titlePill?: TitlePillTone | false;
  /** Icon đặt trước tiêu đề card. */
  titleIcon?: LucideIcon;
  /** Cho tiêu đề dài ngắt dòng với icon căn theo dòng đầu. */
  wrapTitle?: boolean;
  /** Slot phải của tiêu đề (tab chọn chế độ, bộ lọc năm, chú giải…). */
  headerRight?: ReactNode;
  /** Link điều hướng "Xem chi tiết" (chỉ để điều hướng, không phải hành động). */
  viewAllHref?: string;
  /** Nhãn link; mặc định `common.view` ("Xem chi tiết"). */
  viewAllLabel?: string;
  /** Card cao bằng ô lưới và nội dung dồn xuống đáy — để các biểu đồ cùng hàng thẳng một trục dưới. */
  stretch?: boolean;
  /** Card cao bằng ô lưới và căn giữa dọc phần thân — để hàng 3 biểu đồ tròn khác số dòng chú giải vẫn cân đối. */
  centerBody?: boolean;
  className?: string;
  children: ReactNode;
}

/** Card báo cáo chuẩn `p-4 rounded-2xl` nền trắng phẳng, tiêu đề chữ thường không nền pill. */
export const SectionCard = ({
  title,
  mock = false,
  highlightMock = true,
  titlePill = "primary",
  titleIcon: TitleIcon,
  wrapTitle = false,
  headerRight,
  viewAllHref,
  viewAllLabel,
  stretch = false,
  centerBody = false,
  className,
  children,
}: SectionCardProps) => {
  const tCommon = useTranslations("common");

  return (
    <section
      data-mock={mock || undefined}
      className={cn(
        "ds-reveal-card bg-card min-w-0 rounded-2xl border p-4 shadow-2xs transition-[border-color,box-shadow] duration-250 ease-[var(--ease-macos)] hover:shadow-[0_6px_20px_-8px_rgba(23,37,30,0.08)]",
        (stretch || centerBody) && "flex h-full flex-col",
        mock && highlightMock
          ? "border-warning/90 bg-warning-soft/25 border-dashed"
          : "border-border",
        className,
      )}
    >
      <div className="border-border -mx-4 flex flex-wrap items-center justify-between gap-3 border-b px-4 pb-3">
        <div className="min-w-0">
          <h2
            className={cn(
              "text-foreground inline-flex gap-2 text-sm leading-snug font-semibold tracking-tight",
              wrapTitle ? "items-start" : "items-center",
            )}
          >
            {TitleIcon && (
              <TitleIcon
                aria-hidden
                className={cn(
                  "size-4 shrink-0",
                  wrapTitle && "mt-0.5",
                  titlePill === "warning" ? "text-warning" : "text-primary",
                )}
              />
            )}
            {wrapTitle ? <span className="min-w-0 wrap-anywhere">{title}</span> : title}
          </h2>
        </div>
        {/* `max-w-full min-w-0`: nội dung phải (VD thanh tab dài) tự cuộn ngang trong thẻ, không đẩy tràn trang trên mobile. */}
        {(!wrapTitle || Boolean(headerRight) || Boolean(viewAllHref)) && (
          <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2.5">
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
        )}
      </div>
      <div
        className={cn(
          "mt-4 min-w-0",
          // `justify-start` + `flex-1` children: card cao theo ô lưới, nội dung tự giãn đều (không để khoảng trống đáy).
          stretch && "flex min-h-0 flex-1 flex-col justify-start",
          centerBody && "flex min-h-0 flex-1 flex-col justify-center",
        )}
      >
        {children}
      </div>
    </section>
  );
};
