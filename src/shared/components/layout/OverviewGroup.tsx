"use client";

import { useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { AppButton } from "../data-display/AppButton";
import { CollapsibleContent } from "./CollapsibleContent";
import { watchStuck } from "./watch-stuck";

interface ToggleButtonProps {
  expanded: boolean;
  controlsId: string;
  title: string;
  onToggle: () => void;
}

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
        className={cn(
          "size-4 transition-transform duration-500 ease-[var(--ease-macos)]",
          !expanded && "-rotate-90",
        )}
      />
    </AppButton>
  );
};

export interface OverviewGroupProps {
  title: string;
  /** Ghi chú sau tiêu đề, chữ thường không đậm (VD "(đơn vị: tỷ VNĐ)" — BOD 17/12). */
  titleNote?: string;
  icon: LucideIcon;
  tier?: "primary" | "secondary";
  actionHref?: string;
  actionLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Section chuẩn cho các màn BOD Dashboard: một khung card lớn bọc trọn các biểu đồ con
 * (Section Wrapper Rule — họp BOD 04/12/2026, để vuốt trên điện thoại không lẫn chart giữa các phân khu).
 * Thanh tiêu đề dính dưới thanh tiêu đề trang khi cuộn (<640px: top-14; từ sm: topbar + `--page-bar-h`),
 * cho phép thu gọn/mở rộng mượt (`grid-template-rows`) mà vẫn giữ biểu đồ trong DOM.
 */
export const OverviewGroup = ({
  title,
  titleNote,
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
    <section
      aria-label={title}
      className={cn(
        "ds-reveal-card bg-card border-border rounded-2xl border px-3 shadow-2xs sm:px-4",
        className,
      )}
    >
      <div
        ref={watchStuck}
        className={cn(
          "bg-card data-stuck:bg-background/85 ds-stuck-head data-stuck:data-end:bg-card sticky top-14 z-10 -mx-3 flex flex-wrap items-center justify-between gap-2.5 rounded-t-2xl px-3 py-2.5 transition-[border-color,box-shadow] duration-300 data-stuck:-mx-[13px] data-stuck:border-x data-stuck:border-t data-stuck:border-b-transparent data-stuck:shadow-[0_8px_16px_-10px_rgba(23,37,30,0.14)] data-stuck:backdrop-blur-md data-stuck:data-end:shadow-none data-stuck:data-end:after:hidden sm:top-[calc(3.5rem+var(--page-bar-h,0px))] sm:-mx-4 sm:px-4 sm:data-stuck:-mx-[17px] lg:top-[calc(4rem+var(--page-bar-h,0px))]",
          expanded
            ? "sticky-fade border-border border-b"
            : "rounded-b-2xl border-b border-transparent",
        )}
      >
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
          <span>
            {title}
            {Boolean(titleNote) && <span className="font-normal"> {titleNote}</span>}
          </span>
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
      <CollapsibleContent
        open={expanded}
        id={contentId}
        innerClassName={cn(isPrimary ? "space-y-5 pt-5 pb-4" : "space-y-4 pt-4 pb-4")}
      >
        {children}
      </CollapsibleContent>
    </section>
  );
};
