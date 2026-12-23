"use client";

import { SHOW_NOTIFICATION_BELL } from "@/shared/config/ui-flags";
import Link from "next/link";
import { Globe, Menu } from "lucide-react";
// Tạm ẩn (có thể bật lại): import { CircleHelp, QrCode, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { BrandMark, NotificationBell, ThemeToggle } from "@/shared/components";
import { PATHS } from "@/shared/config/paths";
import { useSidebarStore } from "@/shared/stores/use-sidebar-store";
import { UserMenu, useSwitchLocale } from "./UserMenu";

/**
 * Thanh header desktop (theo ảnh sếp): ô tìm kiếm bên trái; bên phải gom chuông thông báo, ngôn ngữ,
 * sáng/tối và menu người dùng (trước đây nằm ở chân sidebar). Mobile dùng `MobileTopbar`.
 * shortcut: ô tìm kiếm mới là giao diện, chưa có API tìm kiếm toàn cục — nối khi BE có endpoint.
 */
export const AppTopbar = () => {
  const locale = useLocale();
  const tNav = useTranslations("nav");
  const tCommon = useTranslations("common");
  const switchLocale = useSwitchLocale();

  const hidden = useSidebarStore((s) => s.hidden);
  const collapsed = useSidebarStore((s) => s.collapsed);
  const showSidebar = useSidebarStore((s) => s.showSidebar);
  const hideSidebar = useSidebarStore((s) => s.hideSidebar);

  return (
    <div className="border-border bg-card/95 sticky top-0 z-40 hidden h-16 items-center gap-4 border-b px-5 backdrop-blur-md lg:flex">
      {/* Cụm trái rộng đúng bằng cột sidebar (+ lề nội dung) để ô tìm kiếm bắt đầu thẳng hàng với vùng nội dung. */}
      <div
        className="flex shrink-0 items-center gap-3"
        style={{
          width: hidden ? "11.5rem" : collapsed ? "5rem" : "17.5rem",
          transition: "width 500ms var(--ease-macos)",
        }}
      >
        <button
          type="button"
          onClick={hidden ? showSidebar : hideSidebar}
          aria-label={hidden ? tNav("showSidebar") : tNav("hideSidebar")}
          title={hidden ? tNav("showSidebar") : tNav("hideSidebar")}
          className="text-primary hover:bg-brand-soft focus-visible:ring-ring/50 flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full outline-none focus-visible:ring-2"
        >
          <Menu className="size-5" />
        </button>
        <Link
          href={PATHS.HOME}
          className="focus-visible:ring-ring/50 shrink-0 rounded-lg outline-none focus-visible:ring-2"
        >
          <BrandMark width={collapsed && !hidden ? 96 : 132} />
        </Link>
      </div>

      {/* Tạm ẩn ô tìm kiếm toàn cục — bỏ comment để bật lại (nhớ bật lại import Search ở trên).
      <label className="border-border bg-background/60 focus-within:border-primary/50 flex h-10 w-full max-w-xl items-center gap-2.5 rounded-full border px-4 text-sm transition-colors">
        <Search aria-hidden className="text-muted-foreground size-4 shrink-0" />
        <input
          type="search"
          placeholder={tCommon("searchPlaceholder")}
          aria-label={tCommon("searchPlaceholder")}
          className="text-foreground placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent outline-none"
        />
      </label>
      */}

      <div className="ml-auto flex shrink-0 items-center gap-3">
        {SHOW_NOTIFICATION_BELL && <NotificationBell />}
        {/* Tạm ẩn nút Trợ giúp & QR — bỏ comment để bật lại (nhớ bật lại import CircleHelp, QrCode ở trên).
        {[
          { icon: CircleHelp, label: tCommon("help"), message: tCommon("helpSoon") },
          { icon: QrCode, label: tCommon("qrCode"), message: tCommon("qrSoon") },
        ].map(({ icon: Icon, label, message }) => (
          <button
            key={label}
            type="button"
            onClick={() => toast.info(message)}
            title={label}
            aria-label={label}
            className="border-border bg-card text-foreground hover:border-primary/35 hover:text-primary focus-visible:ring-ring/50 inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border shadow-2xs transition-all duration-150 outline-none focus-visible:ring-2 active:scale-95"
          >
            <Icon className="size-4" />
          </button>
        ))}
        */}
        <button
          type="button"
          onClick={() => void switchLocale()}
          title={tCommon("language")}
          aria-label={tCommon("language")}
          className="border-border bg-muted/80 text-foreground hover:border-primary/30 hover:text-primary inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-2.5 text-xs font-semibold transition-colors"
        >
          <Globe className="size-3.5" />
          <span className="font-mono uppercase">{locale}</span>
        </button>
        <ThemeToggle />

        <UserMenu />
      </div>
    </div>
  );
};
