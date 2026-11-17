"use client";

import type { ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { AppButton } from "./AppButton";

export interface FilterDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  hasActiveDraft: boolean;
  onClear: () => void;
  onApply: () => void;
  children: ReactNode;
}

export const FilterDrawer = ({
  open,
  onOpenChange,
  title,
  description,
  hasActiveDraft,
  onClear,
  onApply,
  children,
}: FilterDrawerProps) => {
  const t = useTranslations("common");

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-[420px]">
        <SheetHeader className="border-border flex-row items-center gap-3 border-b px-6 py-4 pr-14">
          <span className="bg-brand-soft text-primary flex size-9 shrink-0 items-center justify-center rounded-full">
            <SlidersHorizontal className="size-4" />
          </span>
          <div className="min-w-0 space-y-0.5">
            <SheetTitle>{title ?? t("filter")}</SheetTitle>
            {Boolean(description) && <SheetDescription>{description}</SheetDescription>}
          </div>
        </SheetHeader>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">{children}</div>

        <SheetFooter className="border-border bg-muted/35 flex flex-row items-center justify-end gap-2.5 border-t px-6 py-4">
          <AppButton
            type="button"
            variant="outline"
            size="lg"
            className="flex-1 px-4 sm:min-w-28 sm:flex-none"
            disabled={!hasActiveDraft}
            onClick={onClear}
          >
            {t("clearFilter")}
          </AppButton>
          <AppButton
            type="button"
            size="lg"
            className="flex-1 px-5 sm:min-w-32 sm:flex-none"
            onClick={() => {
              onApply();
              onOpenChange(false);
            }}
          >
            {t("applyFilter")}
          </AppButton>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
