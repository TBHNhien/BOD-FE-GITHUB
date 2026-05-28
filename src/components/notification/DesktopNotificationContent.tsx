"use client";

import { Inbox } from "lucide-react";
import Link from "next/link";
import { formatTimeAgo } from "@/lib/helper";
import { NotificationItems } from "@/views/Account/components/Notification/type";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";

interface DesktopNotificationContentProps {
  trigger: React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  displayNotifications: NotificationItems[];
  handleDetail: (item: NotificationItems) => void;
}

export default function DesktopNotificationContent({
  trigger,
  open,
  setOpen,
  displayNotifications,
  handleDetail,
}: DesktopNotificationContentProps) {
  return (
    <HoverCard openDelay={100} closeDelay={200} open={open} onOpenChange={setOpen}>
      <HoverCardTrigger asChild>{trigger}</HoverCardTrigger>

      <HoverCardContent
        align="end"
        sideOffset={8}
        className="relative w-[450px] rounded-[8px] p-0 shadow-lg -bottom-[10px] -right-[2.4px] md:-right-5 before:absolute before:-top-2 before:right-[30px] before:h-4 before:w-4 before:rotate-45 before:border-l before:border-t before:bg-white z-[9999]"
      >
        <div className="px-4 py-3 border-b border-[#E5E5E5] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0A0A0A] font-nunito flex items-center gap-1.5">
            Thông báo gần đây
          </h3>
        </div>
        <div className="notification-scroll max-h-[452px] overflow-y-auto divide-y divide-gray-50 scroll">
          {displayNotifications.length > 0 ? (
            displayNotifications.map((item) => {
              return (
                <div
                  key={item.id}
                  onClick={() => handleDetail(item)}
                  className="flex items-start gap-4 p-4 transition-all duration-200 hover:bg-[#F5F5F5] cursor-pointer relative"
                >
                  <div className="flex-1 min-w-0 ">
                    <p
                      className={`text-sm text-[#0A0A0A] ${
                        !item.read ? "font-bold" : "font-normal"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p
                      className={`text-sm text-[#737373] ${
                        !item.read ? "font-medium" : "font-normal"
                      }`}
                    >
                      {item.shortBody || item.body || "--"}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2 ">
                    <span className="text-xs leading-normal text-[#0A0A0A] block ">
                      {item.sendTime
                        ? formatTimeAgo(item.sendTime)
                        : formatTimeAgo(item.createdTime)}
                    </span>
                    {!item.read && (
                      <div className="w-2 h-2 rounded-full bg-[#DC2626] shrink-0" />
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="flex flex-col items-center justify-center py-12 px-6 text-center bg-white">
              <div className="w-14 h-14 rounded-full bg-[#FFF8F5] border border-[#FDDDC9] flex items-center justify-center text-[#EB5E25] mb-3 animate-bounce-subtle">
                <Inbox className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-bold text-gray-900 font-nunito mb-1">
                Không có thông báo
              </h4>
            </div>
          )}
        </div>
        {displayNotifications.length > 0 && (
          <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50 text-center">
            <Link
              href={"/account?tab=notification"}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-[#EB5E25] hover:text-[#d34e1c] transition-colors inline-flex items-center gap-1 font-nunito hover:underline"
            >
              Xem tất cả thông báo
            </Link>
          </div>
        )}
      </HoverCardContent>
    </HoverCard>
  );
}
