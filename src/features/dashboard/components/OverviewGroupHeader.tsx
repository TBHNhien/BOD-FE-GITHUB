"use client";

import { useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

interface ToggleButtonProps {
  expanded: boolean;
  controlsId: string;
  title: string;
  onToggle: () => void;
}

/** Nút icon đóng/mở (ghost chỉ-icon, có aria-label — đúng Action = Visible Button Rule). */
const ToggleButton = ({ expanded, controlsId, title, onToggle }: ToggleButtonProps) => {
  const t = useTranslations("overview.executive.groups");
  return (
    <AppButton
      type="button"
      variant="ghost"
      size="icon-sm"
      aria-expanded={expanded}
      aria-controls={controlsId}
      aria-label={`${expanded ? t("collapse") : t("expand")}: ${title}`}
      onClick={onToggle}
    >
      <ChevronDown
        aria-hidden
        className={cn("size-4 transition-transform duration-200", !expanded && "-rotate-90")}
      />
    </AppButton>
  );
};

interface OverviewGroupProps {
  title: string;
  icon: LucideIcon;
  /** Nhóm chính (`primary`) nổi bật hơn nhóm phụ (`secondary`). */
  tier?: "primary" | "secondary";
  actionHref?: string;
  actionLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Nhóm lớn trên màn Tổng quan điều hành (1.1; màn 1.2 và 1.3 không dùng thanh tiêu đề nhóm): tiêu đề (icon + tên, không số thứ tự, không mô tả phụ)
 * kèm nút đóng/mở và nút "Xem chi tiết" nếu có. Nội dung luôn giữ trong DOM khi đóng (`hidden`) để mở lại không vẽ lại biểu đồ.
 */
export const OverviewGroup = ({
  title,
  icon: Icon,
  tier = "primary",
  actionHref,
  actionLabel,
  className,
  children,
}: OverviewGroupProps) => {
  const router = useRouter();
  const [expanded, setExpanded] = useState(true);
  const contentId = useId();
  const isPrimary = tier === "primary";

  return (
    <section aria-label={title} className={cn(isPrimary ? "space-y-6" : "space-y-4", className)}>
      {/* Sticky Section Header: cuộn trong nhóm thì tiêu đề nhóm dính ngay dưới topbar + thanh tiêu đề trang
          (topbar 56/64px + thanh trang 56px) để luôn biết đang xem phần nào. Dưới `sm` thanh trang không dính nên chỉ cách topbar;
          dải `sm` (640–767px) thanh trang có thể xuống 2 dòng và che tiêu đề nhóm nên ở dải đó không dính. */}
      <div className="border-border bg-background/90 sticky top-14 z-10 flex flex-wrap items-center justify-between gap-2.5 border-b py-2 backdrop-blur-sm sm:static md:sticky md:top-28 lg:top-30">
        <h2
          className={cn(
            "text-foreground inline-flex items-center gap-2 tracking-tight",
            isPrimary ? "text-base font-bold" : "text-sm font-bold",
          )}
        >
          <Icon
            aria-hidden
            className={cn("text-primary shrink-0", isPrimary ? "size-5" : "size-4")}
          />
          <span>{title}</span>
        </h2>
        <div className="flex items-center gap-1.5">
          {Boolean(actionHref && actionLabel) && (
            <AppButton
              type="button"
              variant="outline"
              size="sm"
              onClick={() => router.push(actionHref!)}
            >
              <span>{actionLabel}</span>
              <ArrowRight className="size-3.5" aria-hidden />
            </AppButton>
          )}
          <ToggleButton
            expanded={expanded}
            controlsId={contentId}
            title={title}
            onToggle={() => setExpanded((prev) => !prev)}
          />
        </div>
      </div>
      <div id={contentId} hidden={!expanded} className={isPrimary ? "space-y-6" : "space-y-4"}>
        {children}
      </div>
    </section>
  );
};
