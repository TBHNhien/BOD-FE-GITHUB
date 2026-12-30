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
import { cn } from "@/shared/utils/cn";

const SIZE_CLASSES = {
  default: "sm:max-w-[578px]",
  half: "sm:w-1/2 sm:max-w-[50vw] sm:min-w-[578px]",
  wide: "sm:w-[calc(50%+160px)] sm:max-w-[calc(50vw+160px)] sm:min-w-[578px]",
};

export interface DetailSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  footer?: ReactNode;
  /** `"default"` = `sm:max-w-[578px]`; `"half"` = nửa màn hình (`50vw`);
   * `"wide"` = nửa màn hình + 160px cho xem trước PDF / hồ sơ. */
  size?: keyof typeof SIZE_CLASSES;
  children: ReactNode;
}

export const DetailSheet = ({
  open,
  onOpenChange,
  title,
  description,
  footer,
  size = "default",
  children,
}: DetailSheetProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent side="right" className={cn("flex w-full flex-col gap-0 p-0", SIZE_CLASSES[size])}>
      <SheetHeader className="border-border border-b px-6 py-4 pr-14">
        <SheetTitle className="text-base leading-snug font-bold tracking-tight wrap-anywhere">
          {title}
        </SheetTitle>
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
