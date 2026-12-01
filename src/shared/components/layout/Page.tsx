import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, type LucideIcon } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageProps {
  title: string;
  /** Icon xanh đứng trước tiêu đề trang (theo ảnh thiết kế). */
  titleIcon?: LucideIcon;
  subtitle?: string;
  breadcrumb?: readonly BreadcrumbItem[];
  actions?: ReactNode;
  children: ReactNode;
}

export const Page = ({
  title,
  titleIcon: TitleIcon,
  subtitle,
  breadcrumb,
  actions,
  children,
}: PageProps) => (
  <div className="space-y-6">
    {Boolean(breadcrumb && breadcrumb.length > 0) && (
      <nav
        aria-label="Breadcrumb"
        className="text-muted-foreground flex items-center gap-1.5 text-xs"
      >
        {breadcrumb?.map((item, idx) => (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="text-muted-foreground/70 size-3.5" />}
            {item.href ? (
              <Link href={item.href} className="hover:text-foreground transition-colors">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground font-medium">{item.label}</span>
            )}
          </span>
        ))}
      </nav>
    )}

    <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-start gap-3">
        {TitleIcon && <TitleIcon aria-hidden className="text-success mt-0.5 size-8 shrink-0" />}
        <div className="space-y-1">
          <h1 className="text-foreground text-2xl font-bold tracking-[-0.025em]">{title}</h1>
          {Boolean(subtitle) && (
            <p className="text-muted-foreground max-w-[68ch] text-sm">{subtitle}</p>
          )}
        </div>
      </div>

      <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center [&>a]:w-full sm:[&>a]:w-auto [&>button]:w-full sm:[&>button]:w-auto">
        {actions}
      </div>
    </header>

    <div>{children}</div>
  </div>
);
