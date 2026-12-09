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

export interface FormDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  icon?: ReactNode;
  /** Nội dung form — đặt `<form id>` bên trong và trỏ nút submit ở `footer` tới `form` id đó. */
  children: ReactNode;
  footer?: ReactNode;
}

/** Drawer bên phải cho form ngắn (danh mục), cùng bố cục với `FilterDrawer`. */
export const FormDrawer = ({
  open,
  onOpenChange,
  title,
  description,
  icon,
  children,
  footer,
}: FormDrawerProps) => (
  <Sheet open={open} onOpenChange={onOpenChange}>
    <SheetContent side="right" className="flex w-full flex-col gap-0 p-0 sm:max-w-[578px]">
      <SheetHeader className="border-border flex-row items-center gap-3 border-b px-6 py-4 pr-14">
        {Boolean(icon) && (
          <span className="bg-brand-soft text-primary flex size-9 shrink-0 items-center justify-center rounded-full">
            {icon}
          </span>
        )}
        <div className="min-w-0 space-y-0.5">
          <SheetTitle>{title}</SheetTitle>
          {Boolean(description) && <SheetDescription>{description}</SheetDescription>}
        </div>
      </SheetHeader>

      <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

      {Boolean(footer) && (
        <SheetFooter className="border-border bg-muted/35 flex flex-row flex-wrap items-center justify-end gap-2.5 border-t px-6 py-4">
          {footer}
        </SheetFooter>
      )}
    </SheetContent>
  </Sheet>
);
