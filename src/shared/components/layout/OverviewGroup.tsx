"use client";

import { useId, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ChevronDown, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";
import { AppButton } from "../data-display/AppButton";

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
        className={cn("size-4 transition-transform duration-200", !expanded && "-rotate-90")}
      />
    </AppButton>
  );
};

export interface OverviewGroupProps {
  title: string;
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
 * Thanh tiêu đề dính dưới thanh tiêu đề trang khi cuộn (<640px: top-14, md:top-28, lg:top-30),
 * cho phép thu gọn/mở rộng từng section mà vẫn giữ biểu đồ trong DOM.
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
    <section
      aria-label={title}
      className={cn(
        "bg-card border-border rounded-2xl border px-3 shadow-2xs sm:px-4",
        expanded && "pb-4",
        isPrimary ? "space-y-5" : "space-y-4",
        className,
      )}
    >
      <div className="border-border bg-card/95 sticky top-14 z-10 -mx-3 flex flex-wrap items-center justify-between gap-2.5 rounded-t-2xl border-b px-3 py-2.5 backdrop-blur-sm sm:static sm:-mx-4 sm:px-4 md:sticky md:top-28 lg:top-30">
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
      <div id={contentId} hidden={!expanded} className={isPrimary ? "space-y-5" : "space-y-4"}>
        {children}
      </div>
    </section>
  );
};
