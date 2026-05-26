"use client";

import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { appImages } from "@/constants/appInfo";
import { 
  Inbox,
} from "lucide-react";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { useIsMobile } from "@/hook/useIsMobile";
import Link from "next/link";
import { NotificationItems } from "@/views/Account/components/Notification/type";
import { useRouter } from "next/navigation";
import { markAsRead as markAsReadNotification } from "@/views/Account/components/Notification/service/notification.service";
import { Loader } from "../loading/loading";
import { AppDispatch, RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from 'react-redux';
import { markAsReadNoti } from "@/redux/store/slices/notification/notificationSlice.reducer";
import { formatTimeAgo } from "@/lib/helper";
import { fetchNotificationCountAsync } from "@/redux/store/slices/notification/notification.action";
import { getNotificationLink } from "@/views/Account/components/Notification/helper/notification";

export default function NotificationMenu() {
  const [open, setOpen] = useState(false);
  const isMobile = useIsMobile();
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const notificationList = useSelector((state: RootState) => state.notification.notificationList);
  const unreadCount = useSelector((state: RootState) => state.notification.unreadCount);
  const isLoading = useSelector((state: RootState) => state.notification.loading);
  const userId = useSelector((state: RootState) => state.auth.user?.id);

  useEffect(() => {
    if (!userId) return;
    dispatch(fetchNotificationCountAsync());
  }, [dispatch, userId]);

  const displayNotifications = useMemo(() => {
    return notificationList.slice(0, 10);
  }, [notificationList]);

  const trigger = (
    <button className="relative w-8 h-8 md:w-10 md:h-10 cursor-pointer outline-none select-none flex items-center justify-center shrink-0 rounded-[8px] border border-[#FDDDC9] bg-[#FFF8F5] transition-all duration-200 shadow-sm">
      <Image
        src={appImages.iconBell}
        alt="icon-bell"
        width={16}
        height={16}
        className="object-contain"
      />
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-600 rounded-full flex items-center justify-center text-white text-xs shadow-sm">
          {unreadCount}
        </span>
      )}
    </button>
  )
  const markAsRead = (id: number) => {
    markAsReadNotification(id)
      .then((res) => {
        if (res && res.success) {
          dispatch(markAsReadNoti({ id }));
          dispatch(fetchNotificationCountAsync());
        }
      })
      .catch((error) => {
        console.error("Failed to mark as read", error);
      });
  };
  const handleDetail = (item: NotificationItems) => {
    if (!item.read) {
      markAsRead(item.id);
    }
    setOpen(false);
    if (item.payload.detailedContent && item.payload.detailedContent != "") {
      router.push(`/account?tab=notification&id=${item.id}`);
    } else {
      if(item.payload.type === null || item.payload.type === "" || item.payload.type === undefined){
        router.push(`/account?tab=notification`);
      }
      else{
        const link = getNotificationLink(item.payload.type, item.payload.code);
        router.push(link);
      }
    }
  };

  if(isMobile){
    return(
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>

        <PopoverContent
          align="end"
          sideOffset={8}
          className="!left-3 w-[calc(100vw-24px)] xs:w-[350px] sm:w-[380px] md:w-[410px] rounded-[8px] p-0 shadow-lg border border-[#E5E5E5] bg-white overflow-hidden z-[9999] "
        >
          <div className="px-4 py-3 border-b border-[#E5E5E5] flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0A0A0A] font-nunito flex items-center gap-1.5">
              Thông báo gần đây
            </h3>
          </div>
          {isLoading ? (
            <div className="flex items-center justify-center py-12 px-6 text-center bg-white">
              <div className="w-14 h-14 rounded-full bg-[#FFF8F5] border border-[#FDDDC9] flex items-center justify-center text-[#EB5E25] mb-3 animate-bounce-subtle">
                <Loader  />
              </div>
            </div>
          ): (
          <div className="notification-scroll max-h-[450px] overflow-y-auto scrollbar-thin">
            {displayNotifications.length > 0 ? (
              displayNotifications.map(item => {
                return (
                  <div
                    key={item.id}
                    onClick={() => handleDetail(item)}
                    className="flex items-start gap-4 p-4 transition-all duration-200 hover:bg-[#F5F5F5] cursor-pointer relative">
                    {/* Center Content */}
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm text-[#0A0A0A] ${!item.read ? "font-bold" : "font-normal"}`}>
                        {item.title}
                      </p>
                      <p className={`text-sm text-[#737373] line-clamp-1 ${!item.read ? "font-medium" : "font-normal"}`}>
                        {item.body}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2 ">
                      <span className="text-xs leading-normal text-[#0A0A0A] block ">{item.sendTime ? formatTimeAgo(item.sendTime) : formatTimeAgo(item.createdTime)}</span>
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
          )}
          { displayNotifications.length > 0 && (
            <div className="px-4 py-3 border-t border-[#E5E5E5] text-center">
              <button
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-[#EB5E25] hover:text-[#d34e1c] transition-colors inline-flex items-center gap-1 font-nunito hover:underline"
              >
                Xem tất cả thông báo
              </button>
            </div>
          )}
        
        </PopoverContent>
      </Popover>
    )
  }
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
              displayNotifications.map(item => {
                return (
                  <div
                    key={item.id}
                    onClick={() => handleDetail(item)}
                    className="flex items-start gap-4 p-4 transition-all duration-200 hover:bg-[#F5F5F5] cursor-pointer relative">
                    {/* Center Content */}
                    <div className="flex-1 min-w-0 ">
                      <p className={`text-sm text-[#0A0A0A] ${!item.read ? "font-bold" : "font-normal"}`}>
                        {item.title}
                      </p>
                      <p className={`text-sm text-[#737373] ${!item.read ? "font-medium" : "font-normal"}`}>
                        {item.shortBody || item.body || '--'}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-2 ">
                      <span className="text-xs leading-normal text-[#0A0A0A] block ">{item.sendTime ? formatTimeAgo(item.sendTime) : formatTimeAgo(item.createdTime)}</span>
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
          { displayNotifications.length > 0 && (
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
