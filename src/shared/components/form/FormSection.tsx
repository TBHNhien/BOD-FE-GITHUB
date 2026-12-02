import type { ReactNode } from "react";
import { cn } from "@/shared/utils/cn";

export interface FormSectionProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

export const FormSection = ({
  title,
  description,
  icon,
  children,
  className,
}: FormSectionProps) => (
  <section
    className={cn("border-border bg-card min-w-0 rounded-2xl border p-6 shadow-2xs", className)}
  >
    <header className="mb-5 flex items-start gap-3">
      {Boolean(icon) && (
        <span className="bg-brand-soft text-primary flex size-10 shrink-0 items-center justify-center rounded-full">
          {icon}
        </span>
      )}
      <div className="min-w-0">
        <h3 className="text-foreground text-base leading-snug font-bold tracking-tight">{title}</h3>
        {Boolean(description) && (
          <p className="text-muted-foreground mt-0.5 text-xs leading-relaxed">{description}</p>
        )}
      </div>
    </header>
    <div className="min-w-0 space-y-4">{children}</div>
  </section>
);
