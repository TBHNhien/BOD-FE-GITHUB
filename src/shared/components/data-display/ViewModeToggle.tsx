"use client";

import { useEffect, useRef, useState } from "react";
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
  const groupRef = useRef<HTMLDivElement | null>(null);
  const [pill, setPill] = useState<{
    left: number;
    width: number;
    ready: boolean;
    animate: boolean;
  }>({
    left: 0,
    width: 0,
    ready: false,
    animate: false,
  });

  useEffect(() => {
    const groupEl = groupRef.current;
    if (!groupEl) return;

    const measure = () => {
      const activeEl = groupEl.querySelector<HTMLButtonElement>(`[data-mode="${value}"]`);
      if (!activeEl) return;
      const groupRect = groupEl.getBoundingClientRect();
      const btnRect = activeEl.getBoundingClientRect();
      const nextLeft = Math.round((btnRect.left - groupRect.left - groupEl.clientLeft) * 10) / 10;
      const nextWidth = Math.round(btnRect.width * 10) / 10;
      if (nextWidth <= 0) return;

      setPill((prev) => {
        if (prev.ready && prev.left === nextLeft && prev.width === nextWidth) return prev;
        return { left: nextLeft, width: nextWidth, ready: true, animate: prev.ready };
      });
    };

    const raf = requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    ro.observe(groupEl);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [value]);

  return (
    <div
      ref={groupRef}
      className="border-border bg-muted/50 relative inline-flex h-9 items-center rounded-full border p-1"
    >
      {pill.ready && (
        <span
          aria-hidden
          className="bg-card pointer-events-none absolute top-1 bottom-1 left-0 z-0 rounded-full shadow-xs"
          style={{
            transform: `translate3d(${pill.left}px, 0, 0)`,
            width: pill.width,
            transition: pill.animate
              ? "transform 400ms var(--ease-macos), width 400ms var(--ease-macos)"
              : "none",
          }}
        />
      )}
      <button
        type="button"
        data-mode="table"
        aria-pressed={value === "table"}
        onClick={() => onChange("table")}
        className={cn(
          "relative z-10 inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-xs leading-none font-semibold transition-[color,transform] duration-200 ease-[var(--ease-macos)] active:scale-[0.985]",
          value === "table"
            ? cn("text-foreground", !pill.ready && "bg-card shadow-xs")
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Table2 className="size-3.5" />
        {t("viewTable")}
      </button>
      <button
        type="button"
        data-mode="kanban"
        aria-pressed={value === "kanban"}
        onClick={() => onChange("kanban")}
        className={cn(
          "relative z-10 inline-flex h-7 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3.5 text-xs leading-none font-semibold transition-[color,transform] duration-200 ease-[var(--ease-macos)] active:scale-[0.985]",
          value === "kanban"
            ? cn("text-foreground", !pill.ready && "bg-card shadow-xs")
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <Kanban className="size-3.5" />
        {t("viewKanban")}
      </button>
    </div>
  );
};
