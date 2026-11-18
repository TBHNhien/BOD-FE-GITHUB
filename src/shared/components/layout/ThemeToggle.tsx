"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "next-themes";
import { cn } from "@/shared/utils/cn";

const emptySubscribe = () => () => {};

interface ThemeToggleProps {
  className?: string;
}

export const ThemeToggle = ({ className }: ThemeToggleProps) => {
  const t = useTranslations("common");
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? t("lightMode") : t("darkMode");

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={label}
      title={label}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className={cn(
        "border-border bg-muted/90 focus-visible:ring-ring/50 group relative inline-flex h-8 w-15 shrink-0 cursor-pointer items-center rounded-full border p-1 shadow-[inset_0_1px_3px_rgba(28,25,23,0.1)] transition-colors duration-200 outline-none focus-visible:ring-2 dark:shadow-[inset_0_2px_5px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <Sun
        aria-hidden="true"
        className={cn(
          "absolute left-2 size-3.5 text-amber-500 transition-opacity duration-200",
          isDark ? "opacity-85" : "opacity-0",
        )}
      />
      <Moon
        aria-hidden="true"
        className={cn(
          "text-muted-foreground absolute right-2 size-3.5 transition-opacity duration-200",
          isDark ? "opacity-0" : "opacity-75",
        )}
      />

      <span
        aria-hidden="true"
        className={cn(
          "bg-card border-border/80 dark:bg-secondary flex size-6 items-center justify-center rounded-full border shadow-[0_1px_3px_rgba(23,37,30,0.16)] transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]",
          isDark ? "translate-x-7" : "translate-x-0",
        )}
      >
        {isDark ? (
          <Moon className="size-3.5 text-amber-300" strokeWidth={2.2} />
        ) : (
          <Sun className="text-primary size-3.5" strokeWidth={2.2} />
        )}
      </span>
    </button>
  );
};
