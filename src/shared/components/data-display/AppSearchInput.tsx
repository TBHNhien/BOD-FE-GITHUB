"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useDebounce } from "@/shared/hooks/use-debounce";
import { Input } from "@/shared/ui/input";
import { cn } from "@/shared/utils/cn";

export interface AppSearchInputProps {
  value: string;
  onDebouncedValueChange: (nextValue: string) => void;
  placeholder?: string;
  delayMs?: number;
  className?: string;
}

export const AppSearchInput = ({
  value,
  onDebouncedValueChange,
  placeholder,
  delayMs = 350,
  className,
}: AppSearchInputProps) => {
  const t = useTranslations("common");
  const [prevValue, setPrevValue] = useState(value);
  const [draft, setDraft] = useState(value);

  if (value !== prevValue) {
    setPrevValue(value);
    setDraft(value);
  }

  const debouncedDraft = useDebounce(draft, delayMs);
  const callbackRef = useRef(onDebouncedValueChange);

  useEffect(() => {
    callbackRef.current = onDebouncedValueChange;
  }, [onDebouncedValueChange]);

  useEffect(() => {
    if (debouncedDraft !== draft) return;
    if (debouncedDraft === value) return;
    callbackRef.current(debouncedDraft);
  }, [debouncedDraft, draft, value]);

  const clear = () => {
    setDraft("");
    callbackRef.current("");
  };

  return (
    <div className={cn("relative w-full sm:w-72", className)}>
      <Search className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder={placeholder ?? t("searchPlaceholder")}
        className="bg-background h-9 pr-8 pl-9 text-sm"
      />
      {Boolean(draft) && (
        <button
          type="button"
          aria-label={t("clearSearch")}
          onClick={clear}
          className="text-muted-foreground hover:bg-muted hover:text-foreground absolute top-1/2 right-2 inline-flex size-5 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full transition-colors"
        >
          <X className="size-3.5" />
        </button>
      )}
    </div>
  );
};
