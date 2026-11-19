"use client";

import { Kanban, Table2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/shared/utils/cn";

export type ListViewMode = "table" | "kanban";

interface ViewModeToggleProps {
  value: ListViewMode;
  onChange: (nextMode: ListViewMode) => void;
}

export const ViewModeToggle = ({ value, onChange }: ViewModeToggleProps) => {
  const t = useTranslations("common");

  return (
    <div className="border-border bg-muted/50 inline-flex h-9 items-center rounded-full border p-1">
      <button
        type="button"
        onClick={() => onChange("table")}
        className={cn(
          "inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-xs leading-none font-semibold transition-all",
          value === "table"
            ? "bg-card text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Table2 className="size-3.5" />
        {t("viewTable")}
      </button>
      <button
        type="button"
        onClick={() => onChange("kanban")}
        className={cn(
          "inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-xs leading-none font-semibold transition-all",
          value === "kanban"
            ? "bg-card text-foreground shadow-xs"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Kanban className="size-3.5" />
        {t("viewKanban")}
      </button>
    </div>
  );
};
