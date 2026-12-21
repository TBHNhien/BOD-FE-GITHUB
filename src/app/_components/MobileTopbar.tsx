"use client";

import { SHOW_NOTIFICATION_BELL } from "@/shared/config/ui-flags";
import { useState } from "react";
import { Menu } from "lucide-react";
import { BrandMark, NotificationBell, ThemeToggle } from "@/shared/components";
import { Button } from "@/shared/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/shared/ui/sheet";
import { AppSidebarContent } from "./AppSidebar";

export const MobileTopbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-border bg-card/95 sticky top-0 z-30 flex h-14 items-center justify-between border-b px-4 backdrop-blur-md lg:hidden">
      <div className="flex items-center">
        <BrandMark width={116} />
      </div>
      <div className="flex items-center gap-2">
        {SHOW_NOTIFICATION_BELL && <NotificationBell />}
        <ThemeToggle />
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" aria-label="Open menu">
              <Menu className="size-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-60 max-w-[85vw] p-0 sm:max-w-none">
            <SheetTitle className="sr-only">Mebisoft Navigation</SheetTitle>
            <AppSidebarContent onNavigate={() => setOpen(false)} />
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );
};
