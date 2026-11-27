"use client";

import type { ReactNode } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";

export interface DetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  footer?: ReactNode;
  children: ReactNode;
}

export const DetailSheet = ({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
}: DetailSheetProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-[460px]">
      <SheetHeader className="border-border border-b px-6 py-4 pr-14">
        <SheetTitle className="text-base leading-snug font-bold tracking-tight">{title}</SheetTitle>
        {Boolean(description) && <SheetDescription>{description}</SheetDescription>}
      </SheetHeader>

      <div className="flex-1 space-y-6 overflow-y-auto px-6 py-5">{children}</div>

      {Boolean(footer) && (
        <SheetFooter className="border-border bg-muted/35 flex flex-row items-center justify-end gap-2.5 border-t px-6 py-4">
          {footer}
        </SheetFooter>
      )}
    </SheetContent>
  </Sheet>
);
