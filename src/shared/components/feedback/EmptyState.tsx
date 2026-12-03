"use client";

import type { ReactNode } from "react";
import { Inbox, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";

interface EmptyStateProps {
  icon?: LucideIcon;
  title?: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = ({ icon: Icon = Inbox, title, description, action }: EmptyStateProps) => {
  const t = useTranslations("common");

  return (
    <div className="border-border bg-card/60 flex flex-col items-center justify-center rounded-2xl border border-dashed px-6 py-14 text-center">
      <div className="bg-muted text-muted-foreground mb-3 flex size-12 items-center justify-center rounded-xl">
        <Icon className="size-6" />
      </div>
      <h3 className="text-foreground text-base font-semibold">{title ?? t("emptyTitle")}</h3>
      <p className="text-muted-foreground mt-1 max-w-md text-sm">
        {description ?? t("emptyDescription")}
      </p>
      {Boolean(action) && <div className="mt-4">{action}</div>}
    </div>
  );
};
