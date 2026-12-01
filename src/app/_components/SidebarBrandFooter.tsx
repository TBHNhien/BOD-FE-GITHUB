import Image from "next/image";
import { cn } from "@/shared/utils/cn";

const APP_VERSION = "v1.0.0";

/** Đồi/núi xanh nhiều lớp làm nền chân sidebar (theo ảnh sếp). Thuần trang trí, chỉ dùng token + độ trong suốt. */
const Hills = () => (
  <svg
    viewBox="0 0 240 140"
    preserveAspectRatio="none"
    aria-hidden
    className="pointer-events-none absolute inset-0 size-full"
  >
    <path
      d="M0 70 C40 40 70 90 120 60 S200 30 240 55 V140 H0 Z"
      className="fill-primary-foreground/10"
    />
    <path d="M0 95 C50 70 90 115 140 90 S210 75 240 88 V140 H0 Z" className="fill-foreground/10" />
    <path
      d="M0 118 C60 100 120 130 180 112 S225 108 240 114 V140 H0 Z"
      className="fill-foreground/15"
    />
    <circle cx="205" cy="26" r="5" className="fill-primary-foreground/30" />
  </svg>
);

/**
 * Chân sidebar có thương hiệu: nền xanh đồi núi, logo "R" nhỏ + tên Mebisoft, dòng 2 "BOD Workspace", dòng 3 phiên bản.
 * Thu gọn thì chỉ còn ô logo.
 */
export const SidebarBrandFooter = ({ collapsed }: { collapsed: boolean }) => (
  <div
    className={cn(
      "bg-primary text-primary-foreground relative overflow-hidden rounded-2xl shadow-2xs",
      collapsed ? "flex size-12 items-center justify-center" : "px-4 pt-4 pb-5",
    )}
  >
    <Hills />
    <div className={cn("relative", !collapsed && "flex flex-col items-start gap-1")}>
      <div className="flex items-center gap-2">
        <span className="bg-card flex size-8 shrink-0 items-center justify-center rounded-lg shadow-2xs">
          <Image
            src="/mebisoft-icon.svg"
            alt="Mebisoft"
            width={22}
            height={22}
            className="size-5.5"
          />
        </span>
        {!collapsed && <span className="text-lg font-extrabold tracking-tight">Mebisoft</span>}
      </div>
      {!collapsed && (
        <>
          <p className="text-sm font-semibold">BOD Workspace</p>
          <p className="text-primary-foreground/75 text-xs tabular-nums">{APP_VERSION}</p>
        </>
      )}
    </div>
  </div>
);
