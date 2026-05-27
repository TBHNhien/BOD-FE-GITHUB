"use client";

import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { appImages } from "@/constants/appInfo";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card";
import { useIsMobile } from "@/hook/useIsMobile";
import { NotificationItems } from "@/views/Account/components/Notification/type";
import { useRouter } from "next/navigation";
import { markAsRead as markAsReadNotification } from "@/views/Account/components/Notification/service/notification.service";
import { AppDispatch, RootState } from "@/redux/store/store";
import { useDispatch, useSelector } from 'react-redux';
import { markAsReadNoti } from "@/redux/store/slices/notification/notificationSlice.reducer";
import { fetchNotificationCountAsync } from "@/redux/store/slices/notification/notification.action";
import { getNotificationLink } from "@/views/Account/components/Notification/helper/notification";
import MobileNotificationContent from "../notification/MobileNotificationContent";
import DesktopNotificationContent from "../notification/DesktopNotificationContent";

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
  );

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

  if (isMobile) {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>{trigger}</PopoverTrigger>

        <PopoverContent
          align="end"
          sideOffset={8}
          className="!left-3 w-[calc(100vw-24px)] xs:w-[350px] sm:w-[380px] md:w-[410px] rounded-[8px] p-0 shadow-lg border border-[#E5E5E5] bg-white overflow-hidden z-[9999] "
        >
          <MobileNotificationContent
            displayNotifications={displayNotifications}
            isLoading={isLoading}
            handleDetail={handleDetail}
            setOpen={setOpen}
          />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <HoverCard openDelay={100} closeDelay={200} open={open} onOpenChange={setOpen}>
      <HoverCardTrigger asChild>{trigger}</HoverCardTrigger>

      <HoverCardContent
        align="end"
        sideOffset={8}
        className="relative w-[450px] rounded-[8px] p-0 shadow-lg -bottom-[10px] -right-[2.4px] md:-right-5 before:absolute before:-top-2 before:right-[30px] before:h-4 before:w-4 before:rotate-45 before:border-l before:border-t before:bg-white z-[9999]"
      >
        <DesktopNotificationContent
          displayNotifications={displayNotifications}
          handleDetail={handleDetail}
          setOpen={setOpen}
        />
      </HoverCardContent>
    </HoverCard>
  );
}
