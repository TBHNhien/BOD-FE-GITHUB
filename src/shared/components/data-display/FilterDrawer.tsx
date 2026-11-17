"use client";

import type { ReactNode } from "react";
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
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader className="border-border border-b pb-4">
          <SheetTitle>{title ?? t("filter")}</SheetTitle>
          {Boolean(description) && <SheetDescription>{description}</SheetDescription>}
        </SheetHeader>

        <div className="flex-1 space-y-4 overflow-y-auto py-4">{children}</div>

        <SheetFooter className="border-border flex flex-row items-center justify-end gap-2.5 border-t pt-4">
          <AppButton type="button" variant="outline" disabled={!hasActiveDraft} onClick={onClear}>
            {t("clearFilter")}
          </AppButton>
          <AppButton
            type="button"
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
