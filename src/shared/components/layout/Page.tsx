import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface PageProps {
  title: string;
  subtitle?: string;
  breadcrumb?: readonly BreadcrumbItem[];
  actions?: ReactNode;
  children: ReactNode;
}

export const Page = ({ title, subtitle, breadcrumb, actions, children }: PageProps) => (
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

    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="space-y-1">
        <h1 className="text-foreground text-2xl font-bold tracking-tight">{title}</h1>
        {Boolean(subtitle) && <p className="text-muted-foreground text-sm">{subtitle}</p>}
      </div>
      {Boolean(actions) && <div className="flex flex-wrap items-center gap-2.5">{actions}</div>}
    </header>

    <div>{children}</div>
  </div>
);
