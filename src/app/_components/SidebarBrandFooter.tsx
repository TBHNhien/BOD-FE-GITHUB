import Image from "next/image";
import { cn } from "@/shared/utils/cn";

const APP_VERSION = "v1.0.0";

/**
 * Thẻ chân sidebar BOD Workspace: nền sáng nổi trên nền sóng 5 lớp, bóng xanh ngọc nhẹ.
 * Thu gọn thì chỉ còn ô logo.
 */
export const SidebarBrandFooter = ({ collapsed }: { collapsed: boolean }) => (
  <div
    title={collapsed ? `BOD Workspace ${APP_VERSION}` : undefined}
    className={cn(
      "border-primary/20 bg-card/92 dark:bg-card/85 flex items-center rounded-2xl border shadow-[0_4px_14px_0_rgba(5,150,105,0.08)] backdrop-blur-sm",
      collapsed ? "size-11 justify-center p-0" : "justify-between gap-2.5 px-3.5 py-2.5",
    )}
  >
    <div className="flex min-w-0 items-center gap-2.5">
      <span className="bg-card flex size-8 shrink-0 items-center justify-center rounded-lg shadow-2xs">
        <Image
          src="/mebisoft-icon.svg"
          alt="Mebisoft"
          width={22}
          height={22}
          className="size-5.5"
        />
      </span>
      {!collapsed && (
        <div className="min-w-0">
          <p className="text-foreground text-sm leading-tight font-semibold">BOD Workspace</p>
          <p className="text-muted-foreground text-xs leading-snug tabular-nums">{APP_VERSION}</p>
        </div>
      )}
    </div>
  </div>
);
