"use client";

import type { ReactNode } from "react";
import { AlertCircle, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { Skeleton } from "@/shared/components";
import { cn } from "@/shared/utils/cn";

/** One flat card per GenUI component, same grammar as the other AI tool cards (rounded-2xl, p-4, bare title icon). */
export const GenUiFrame = ({
  icon: Icon,
  title,
  aside,
  children,
  footer,
  className,
}: {
  icon: LucideIcon;
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) => (
  <section
    className={cn(
      "border-border bg-card my-2 space-y-3 rounded-2xl border p-4 shadow-2xs",
      className,
    )}
  >
    {Boolean(title || aside) && (
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <Icon className="text-primary size-4 shrink-0" aria-hidden />
          {title && <h4 className="text-foreground text-sm font-semibold">{title}</h4>}
        </div>
        {aside}
      </div>
    )}
    {children}
    {footer}
  </section>
);

export const GenUiSkeleton = () => (
  <div className="border-border bg-card my-2 space-y-3 rounded-2xl border p-4 shadow-2xs">
    <Skeleton className="h-4 w-44" />
    <Skeleton className="h-24 w-full rounded-xl" />
  </div>
);

/** Shown when the agent's arguments do not match the component contract. */
export const GenUiInvalid = ({ name }: { name: string }) => {
  const t = useTranslations("documents.ai.genui");
  return (
    <div className="border-destructive/40 bg-destructive/5 my-1.5 inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs">
      <AlertCircle className="text-destructive size-3.5 shrink-0" aria-hidden />
      <span className="text-destructive">{t("invalid", { name })}</span>
    </div>
  );
};

/** Final answer line under an interactive component once the user has responded. */
export const GenUiAnswered = ({ children }: { children: ReactNode }) => (
  <div className="border-border/70 text-muted-foreground flex flex-wrap items-center gap-2 border-t pt-2.5 text-xs">
    {children}
  </div>
);
