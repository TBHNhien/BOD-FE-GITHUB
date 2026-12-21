import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";
import { cn } from "@/shared/utils/cn";
import { PageHeader } from "./PageHeader";
import { RevealTitle } from "./RevealTitle";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageProps {
  title: string;
  /** Icon xanh đứng trước tiêu đề trang (theo ảnh thiết kế). */
  titleIcon?: LucideIcon;
  /** Không còn hiển thị (mô tả phụ đã bỏ theo yêu cầu) — giữ prop để các màn hiện có không phải sửa. */
  subtitle?: string;
  breadcrumb?: readonly BreadcrumbItem[];
  wrapBreadcrumb?: boolean;
  actions?: ReactNode;
  children: ReactNode;
}

export const Page = ({
  title,
  titleIcon: TitleIcon,
  breadcrumb,
  wrapBreadcrumb = false,
  actions,
  children,
}: PageProps) => (
  <div className="group/page min-w-0 space-y-6">
    {Boolean(breadcrumb && breadcrumb.length > 0) && (
      <nav
        aria-label="Breadcrumb"
        className="text-muted-foreground flex flex-wrap items-center gap-x-1.5 gap-y-1 text-xs"
      >
        {breadcrumb?.map((item, idx) => (
          <span key={`${item.label}-${idx}`} className="inline-flex min-w-0 items-center gap-1.5">
            {idx > 0 && <ChevronRight className="text-muted-foreground/70 size-3.5 shrink-0" />}
            {item.href ? (
              <Link
                href={item.href}
                className="hover:text-foreground whitespace-nowrap transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "text-foreground min-w-0 font-medium",
                  wrapBreadcrumb && "wrap-anywhere",
                )}
              >
                {item.label}
              </span>
            )}
          </span>
        ))}
      </nav>
    )}

    {/* Sticky Page Action Bar: có actions thì tiêu đề + trạng thái + nút dính ngay dưới topbar khi cuộn (từ sm;
        dưới sm nút xếp dọc full-width nên không dính để khỏi che nửa màn hình). */}
    <PageHeader
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between",
        Boolean(actions) &&
          "bg-background/95 sm:sticky-fade z-20 [--sticky-fade-color:var(--background)] group-has-data-stuck/page:after:hidden sm:sticky sm:top-14 sm:-mx-4 sm:px-4 sm:py-2 sm:backdrop-blur-md lg:top-16",
      )}
    >
      <div className="flex min-w-60 flex-1 items-start gap-3">
        {TitleIcon && (
          <TitleIcon
            aria-hidden
            className="ds-title-icon-pop text-success mt-0.5 size-8 shrink-0"
          />
        )}
        <div className="min-w-0 space-y-1">
          <h1 className="text-foreground text-2xl font-bold tracking-tight">
            <RevealTitle key={title} text={title} />
          </h1>
        </div>
      </div>

      {Boolean(actions) && (
        <div className="flex w-full max-w-full min-w-0 flex-col gap-2.5 max-lg:has-data-actions-row:w-full sm:w-auto sm:flex-row sm:flex-wrap sm:items-center [&>a]:w-full sm:[&>a]:w-auto [&>button]:w-full sm:[&>button]:w-auto">
          {actions}
        </div>
      )}
    </PageHeader>

    <div className="ds-page-enter min-w-0">{children}</div>
  </div>
);
