"use client";

import { SHOW_NOTIFICATION_BELL } from "@/shared/config/ui-flags";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppButton, BrandMark, NotificationBell, ThemeToggle } from "@/shared/components";
import { Button } from "@/shared/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { AppSidebarContent } from "./AppSidebar";
import { UserMenu } from "./UserMenu";
import { tm } from "@/shared/utils/message.utils";

export const MobileTopbar = () => {
  const [open, setOpen] = useState(false);
  const tCommon = useTranslations("common");

  return (
    <div className="border-border glass-surface sticky top-0 z-30 flex h-14 items-center justify-between border-b px-4 lg:hidden">
      <div className="flex items-center">
        <BrandMark width={116} />
      </div>
      <div className="flex items-center gap-2">
        {SHOW_NOTIFICATION_BELL && <NotificationBell />}
        <ThemeToggle />
        <UserMenu />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <AppButton
              variant="outline"
              size="icon"
              aria-label={tm("labels.common.openMenu")}
              className="text-brand hover:text-brand"
            >
              <Menu className="size-4" />
            </AppButton>
          </SheetTrigger>
          <SheetContent
            side="left"
            showCloseButton={false}
            className="w-64 max-w-[85vw] p-0 sm:max-w-none"
          >
            <SheetTitle className="sr-only">Mebisoft Navigation</SheetTitle>
            {/* Hàng đầu riêng cho nút đóng, để nút không đè lên mục menu. */}
            <div className="border-border bg-sidebar flex h-14 shrink-0 items-center justify-between border-b px-4">
              <BrandMark width={116} />
              <SheetClose asChild>
                <Button variant="ghost" size="icon" aria-label={tCommon("close")}>
                  <X className="size-4" />
                </Button>
              </SheetClose>
            </div>
            <AppSidebarContent pinFooter onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};
